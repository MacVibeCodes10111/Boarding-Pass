// The Boarding Pass website: plain HTML pages, built by Vite into dist/.
// The airport map (src/worldmap.svg) is put straight into the page at build
// time, so it shows before any script runs. So are the game's numbers
// ({{airports}}, {{aircraft}}) and the aircraft line-up, from src/looks.js,
// which tools/build-website-data.mjs makes from the game.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { COUNTS, LINE_UP } from './src/looks.js';

const root = import.meta.dirname;
const worldmap = readFileSync(resolve(root, 'src/worldmap.svg'), 'utf8');
/** Each aircraft as wide as it's long: the longest fills the row. */
const longest = Math.max(...LINE_UP.map((a) => a.length));
const lineup = LINE_UP.map(
  (a) => `<div class="craft"><img data-paint="${a.id}" src="/aircraft/${a.id}.webp" width="${a.picture[0]}" height="${a.picture[1]}" style="width:${((a.length / longest) * 100).toFixed(1)}%" alt="" loading="lazy" /><p><b>${a.name.replace(' (Cargo)', '')}</b> ${a.holds}</p></div>`
).join('\n            ');

export default defineConfig({
  plugins: [
    {
      name: 'inline-worldmap',
      transformIndexHtml: (html) => 
        html
          .replace('<!--worldmap-->', worldmap)
          .replace('<!--lineup-->', lineup)
          .replaceAll('{{airports}}', COUNTS.airports.toLocaleString('en'))
          .replaceAll('{{aircraft}}', String(COUNTS.aircraft)),
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        credits: resolve(root, 'credits.html'),
        privacy: resolve(root, 'privacy.html'),
        terms: resolve(root, 'terms.html'),
        cookies: resolve(root, 'cookies.html'),
        accessibility: resolve(root, 'accessibility.html'),
      },
    },
  },
});
