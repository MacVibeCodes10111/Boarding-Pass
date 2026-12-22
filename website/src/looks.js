// Made by tools/build-website-data.mjs from the game's own data: don't edit by hand.
/** The looks a new airline can start with, and the one the game starts with by itself. */
export const LIVERIES = [
  {
    "id": "daylight",
    "name": "Daylight",
    "bg": "#eef2f7",
    "hl": "#3f72e8"
  },
  {
    "id": "dusk",
    "name": "Dusk",
    "bg": "#232a3b",
    "hl": "#a5b4fc"
  },
  {
    "id": "night",
    "name": "Night shift",
    "bg": "#0c1320",
    "hl": "#f5a524"
  },
  {
    "id": "studio-black",
    "name": "Studio black",
    "bg": "#000000",
    "hl": "#ff4f1f"
  },
  {
    "id": "studio-white",
    "name": "Studio white",
    "bg": "#ffffff",
    "hl": "#2f54ff"
  },
  {
    "id": "tarmac",
    "name": "Tarmac",
    "bg": "#16171a",
    "hl": "#ffd21f"
  },
  {
    "id": "cockpit",
    "name": "Cockpit",
    "bg": "#0b1210",
    "hl": "#3ee08f"
  }
];
export const DEFAULT_LIVERY = "dusk";
/** The aircraft lined up on the page: real length in metres, its picture's size in pixels. */
export const LINE_UP = [
  {
    "id": "c208b-ex",
    "name": "Cessna 208B Grand Caravan EX",
    "picture": [
      1280,
      486
    ],
    "length": 12.7,
    "holds": "12 seats"
  },
  {
    "id": "atr-72-600",
    "name": "ATR 72-600",
    "picture": [
      1280,
      340
    ],
    "length": 27.2,
    "holds": "72 seats"
  },
  {
    "id": "a320neo",
    "name": "Airbus A320neo",
    "picture": [
      1280,
      381
    ],
    "length": 37.6,
    "holds": "165 seats"
  },
  {
    "id": "b757-200pcf",
    "name": "Boeing 757-200PCF (Cargo)",
    "picture": [
      1280,
      341
    ],
    "length": 47.3,
    "holds": "36 t of cargo"
  },
  {
    "id": "b787-9",
    "name": "Boeing 787-9",
    "picture": [
      1280,
      321
    ],
    "length": 62.8,
    "holds": "290 seats"
  },
  {
    "id": "a380-800",
    "name": "Airbus A380-800",
    "picture": [
      1280,
      402
    ],
    "length": 72.7,
    "holds": "555 seats"
  }
];
export const COUNTS = {"airports":4023,"aircraft":164};
