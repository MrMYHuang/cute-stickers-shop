export type Sticker = {
  id: string;
  name: string;
  price: number;
  image: string;
  emoji: string;
};

const stickerImages = {
  unicorn: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" rx="30" fill="#fff4fb"/>
      <circle cx="100" cy="104" r="63" fill="#fff8ff"/>
      <path d="M71 55 54 27 94 45Z" fill="#ffd9ef"/>
      <path d="M129 55 146 27 106 45Z" fill="#ffd9ef"/>
      <path d="M94 42 105 12 116 47Z" fill="#ffe57d"/>
      <path d="M98 26 112 36" stroke="#ff8ed2" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 123c19 31 64 39 94 3" fill="none" stroke="#b889ff" stroke-width="14" stroke-linecap="round"/>
      <circle cx="78" cy="95" r="8" fill="#4b3668"/>
      <circle cx="122" cy="95" r="8" fill="#4b3668"/>
      <path d="M88 119c8 8 19 8 27 0" fill="none" stroke="#ff78c7" stroke-width="6" stroke-linecap="round"/>
      <path d="M39 86c25-48 99-58 129-6" fill="none" stroke="#8cf0d2" stroke-width="11" stroke-linecap="round"/>
      <path d="M44 72c29-39 88-45 117-2" fill="none" stroke="#ff78c7" stroke-width="9" stroke-linecap="round"/>
      <text x="164" y="48" fill="#ff78c7" font-size="24">✦</text>
    </svg>
  `),
  cat: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" rx="30" fill="#fff6ef"/>
      <circle cx="100" cy="105" r="66" fill="#fff7ef"/>
      <path d="M61 66 47 30 86 51Z" fill="#ffc8dd"/>
      <path d="M139 66 153 30 114 51Z" fill="#ffc8dd"/>
      <path d="M70 103c10 9 22 9 31 0" fill="none" stroke="#4b3668" stroke-width="7" stroke-linecap="round"/>
      <path d="M109 103c10 9 22 9 31 0" fill="none" stroke="#4b3668" stroke-width="7" stroke-linecap="round"/>
      <path d="M95 116h10l-5 8Z" fill="#ff78c7"/>
      <path d="M100 128c-10 12-25 11-32 0" fill="none" stroke="#ff9ccf" stroke-width="5" stroke-linecap="round"/>
      <path d="M100 128c10 12 25 11 32 0" fill="none" stroke="#ff9ccf" stroke-width="5" stroke-linecap="round"/>
      <path d="M38 100h31M35 120h35M130 100h31M128 120h35" stroke="#c9a4dc" stroke-width="5" stroke-linecap="round"/>
      <text x="28" y="50" fill="#a882ff" font-size="22">✦</text>
    </svg>
  `),
  tea: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" rx="30" fill="#f5efff"/>
      <path d="M59 65h82l-10 99H69Z" fill="#ffd3a8"/>
      <path d="M65 65h70l-7 30H72Z" fill="#d6a0ff"/>
      <path d="M54 55h92" stroke="#4b3668" stroke-width="10" stroke-linecap="round"/>
      <path d="M120 51c6-22 18-31 36-33" fill="none" stroke="#8cf0d2" stroke-width="8" stroke-linecap="round"/>
      <circle cx="84" cy="126" r="9" fill="#8b5b44"/>
      <circle cx="114" cy="138" r="9" fill="#8b5b44"/>
      <circle cx="91" cy="150" r="8" fill="#8b5b44"/>
      <circle cx="81" cy="84" r="6" fill="#4b3668"/>
      <circle cx="119" cy="84" r="6" fill="#4b3668"/>
      <path d="M91 99c6 6 13 6 19 0" fill="none" stroke="#4b3668" stroke-width="5" stroke-linecap="round"/>
      <text x="151" y="62" fill="#ff78c7" font-size="23">✦</text>
    </svg>
  `),
  strawberry: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" rx="30" fill="#fff2f7"/>
      <path d="M100 56c39-27 81 22 52 66-14 23-39 41-52 53-14-12-39-30-52-53-29-44 13-93 52-66Z" fill="#ff5f92"/>
      <path d="M100 56c-8-18 8-31 29-28-2 22-14 31-29 28Z" fill="#8cf0a8"/>
      <path d="M100 56c-7-18-25-25-44-14 10 19 25 23 44 14Z" fill="#7fe0b4"/>
      <circle cx="78" cy="106" r="5" fill="#ffe985"/>
      <circle cx="114" cy="97" r="5" fill="#ffe985"/>
      <circle cx="101" cy="139" r="5" fill="#ffe985"/>
      <circle cx="79" cy="84" r="6" fill="#4b3668"/>
      <circle cx="121" cy="84" r="6" fill="#4b3668"/>
      <path d="M91 108c7 8 16 8 24 0" fill="none" stroke="#4b3668" stroke-width="5" stroke-linecap="round"/>
      <text x="36" y="54" fill="#a882ff" font-size="22">✦</text>
    </svg>
  `),
  star: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" rx="30" fill="#fffbea"/>
      <path d="M100 19 123 73l57 5-43 37 13 56-50-30-50 30 13-56-43-37 57-5Z" fill="#ffe66d"/>
      <path d="M100 36 117 78l45 4-35 30 11 43-38-23-38 23 11-43-35-30 45-4Z" fill="#fff38f"/>
      <circle cx="84" cy="94" r="8" fill="#4b3668"/>
      <circle cx="118" cy="94" r="8" fill="#4b3668"/>
      <path d="M91 115c8 8 16 8 24 0" fill="none" stroke="#ff78c7" stroke-width="6" stroke-linecap="round"/>
      <text x="42" y="48" fill="#8cf0d2" font-size="24">✦</text>
    </svg>
  `),
};

function svgToDataUri(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, " ").trim())}`;
}

export const stickers: Sticker[] = [
  {
    id: "1",
    name: "Rainbow Unicorn",
    price: 3.99,
    image: stickerImages.unicorn,
    emoji: "🦄",
  },
  {
    id: "2",
    name: "Sleepy Cat",
    price: 2.49,
    image: stickerImages.cat,
    emoji: "😺",
  },
  {
    id: "3",
    name: "Happy Bubble Tea",
    price: 3.49,
    image: stickerImages.tea,
    emoji: "🧋",
  },
  {
    id: "4",
    name: "Kawaii Strawberry",
    price: 1.99,
    image: stickerImages.strawberry,
    emoji: "🍓",
  },
  {
    id: "5",
    name: "Dancing Star",
    price: 2.99,
    image: stickerImages.star,
    emoji: "⭐",
  },
];
