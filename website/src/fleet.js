// Aircraft on the page, painted in the colours picked for the boarding pass. Each is an
// <img data-paint="type"> with the white picture; with scripts on, a canvas takes its place:
// the picture times the paint, so its shading, doors and windows stay (as the game does it).
// The mask's top half says where: red the tail, green the fuselage, blue the engines.
import { currentPass, onPass } from './pass.js';
import { normHex } from './shared.js';

const load = (src) =>
  new Promise((ok, no) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = no;
    im.src = src;
  });
const rgb = (hex) => {
  const h = normHex(hex) ?? '#ffffff';
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};

/** Reads the picture and its mask once, at the size it's shown. */
async function prepare(img) {
  const id = img.dataset.paint;
  const [photo, mask] = await Promise.all([load(img.currentSrc || img.src), load(`/aircraft/${id}.mask.png`)]);
  const w = Math.min(photo.naturalWidth, Math.max(120, Math.ceil(img.clientWidth * Math.min(2, devicePixelRatio || 1))));
  const h = Math.round((w * photo.naturalHeight) / photo.naturalWidth);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  g.drawImage(mask, 0, 0, mask.naturalWidth, mask.naturalHeight / 2, 0, 0, w, h);
  const m = g.getImageData(0, 0, w, h).data;
  g.clearRect(0, 0, w, h);
  g.drawImage(photo, 0, 0, w, h);
  const base = g.getImageData(0, 0, w, h);
  // Where the tail starts, and how tall the body is there: the rear of the body takes the second colour, up to a slanted line
  let tail = w, top = h, bottom = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (m[i] > 128 && x < tail) tail = x;
      if (m[i + 1] > 128) {
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  return { canvas, g, m, base, w, h, tail, top, body: Math.max(1, bottom - top) };
}

function paint(p, colours) {
  const { g, m, base, w, h, tail, top, body } = p;
  const hl = rgb(colours.hl), bg = rgb(colours.bg);
  const out = g.createImageData(w, h);
  const src = base.data, d = out.data;
  const stripe = body * 0.13;
  for (let y = 0; y < h; y++) {
    const edge = tail + body * 0.1 - (y - top) * 0.9;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const t = m[i] / 255, e = m[i + 2] / 255;
      const past = x - edge;
      const f = (m[i + 1] / 255) * Math.min(1, Math.max(0, past + 0.5));
      const rear = past < stripe ? hl : bg;
      for (let c = 0; c < 3; c++) d[i + c] = src[i + c] * (1 - t + t * hl[c]) * (1 - f + f * rear[c]) * (1 - e + e * bg[c]);
      d[i + 3] = src[i + 3];
    }
  }
  g.putImageData(out, 0, 0);
}

export function initFleet() {
  const ready = [];
  const repaint = () => ready.forEach((p) => paint(p, currentPass()));
  let due = 0;
  onPass(() => {
    // (one repaint a frame while a colour is dragged)
    if (!due) due = requestAnimationFrame(() => ((due = 0), repaint()));
  });
  const start = async (img) => {
    try {
      const p = await prepare(img);
      paint(p, currentPass());
      p.canvas.className = img.className;
      p.canvas.style.cssText = img.style.cssText;
      p.canvas.setAttribute('role', 'img');
      p.canvas.setAttribute('aria-label', img.alt);
      if (!img.alt) p.canvas.setAttribute('aria-hidden', 'true');
      img.replaceWith(p.canvas);
      ready.push(p);
    } catch {
      /* the white picture stays */
    }
  };
  const all = document.querySelectorAll('img[data-paint]');
  if (!('IntersectionObserver' in window)) return all.forEach(start);
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (io.unobserve(e.target), start(e.target))), { rootMargin: '400px' });
  all.forEach((img) => io.observe(img));
}
