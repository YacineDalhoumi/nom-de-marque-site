/**
 * Génère des images provisoires (dessins « à plat » des vêtements)
 * dans /public/images. À remplacer par vos vraies photos, en gardant
 * les mêmes noms de fichiers — ou en changeant les chemins dans
 * data/products.ts.
 *
 * Usage : npm run placeholders
 * (n'écrase pas une image existante, sauf avec --force)
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { products } from "../data/products.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_PRODUCTS = path.join(ROOT, "public/images/products");
const OUT_EDITO = path.join(ROOT, "public/images/editorial");
const FORCE = process.argv.includes("--force");

fs.mkdirSync(OUT_PRODUCTS, { recursive: true });
fs.mkdirSync(OUT_EDITO, { recursive: true });

/* ── Couleurs ─────────────────────────────────────────────── */
const hexToRgb = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgbToHex = (r, g, b) =>
  "#" +
  [r, g, b]
    .map((v) =>
      Math.round(Math.max(0, Math.min(255, v)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
const mix = (a, b, t) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(...A.map((v, i) => v + (B[i] - v) * t));
};
const luminance = (h) => {
  const [r, g, b] = hexToRgb(h);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};
const lineColor = (fill) => (luminance(fill) > 0.45 ? mix(fill, "#000000", 0.35) : mix(fill, "#ffffff", 0.16));

/* ── Formes de vêtements (repère 1200 × 1500) ──────────────── */
const LONG_SLEEVE =
  "M 520 330 Q 600 392 680 330 L 800 372 Q 852 392 872 452 L 968 1000 L 880 1030 L 796 610 L 802 1130 Q 600 1146 398 1130 L 404 610 L 320 1030 L 232 1000 L 328 452 Q 348 392 400 372 Z";
const SHIRT_BODY =
  "M 520 330 Q 600 380 680 330 L 800 372 Q 852 392 872 452 L 968 1000 L 880 1030 L 796 610 L 802 1120 Q 700 1190 600 1150 Q 500 1190 398 1120 L 404 610 L 320 1030 L 232 1000 L 328 452 Q 348 392 400 372 Z";
const SHORT_SLEEVE =
  "M 520 330 Q 600 392 680 330 L 800 372 Q 852 392 878 452 L 940 640 L 836 676 L 798 590 L 802 1130 Q 600 1146 398 1130 L 402 590 L 364 676 L 260 640 L 322 452 Q 348 392 400 372 Z";
const JACKET =
  "M 515 320 Q 600 360 685 320 L 815 365 Q 868 388 888 450 L 985 1010 L 892 1042 L 806 620 L 815 1160 L 385 1160 L 394 620 L 308 1042 L 215 1010 L 312 450 Q 332 388 385 365 Z";
const TROUSERS = "M 428 240 L 772 240 L 812 1310 L 640 1310 L 600 600 L 560 1310 L 388 1310 Z";

const d = (attrs) =>
  Object.entries(attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");

function garmentDetails(kind, stroke) {
  const s = d({ fill: "none", stroke, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const thin = d({ fill: "none", stroke, "stroke-width": 2, "stroke-linecap": "round", opacity: 0.7 });
  const btn = (x, y, r = 9) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="2.5"/>`;
  const rib = (y) => `<path ${thin} d="M 400 ${y} Q 600 ${y + 14} 800 ${y}"/>`;
  switch (kind) {
    case "sweater":
      return `<path ${s} d="M 505 336 Q 600 432 695 336"/>${rib(1088)}<path ${thin} d="M 248 958 L 336 990 M 952 958 L 864 990"/>`;
    case "sweat":
      return `<path ${s} d="M 505 336 Q 600 432 695 336"/><path ${thin} d="M 575 400 L 600 452 L 625 400"/>${rib(1080)}<path ${thin} d="M 248 958 L 336 990 M 952 958 L 864 990"/>`;
    case "tshirt":
      return `<path ${s} d="M 508 336 Q 600 420 692 336"/><path ${thin} d="M 270 610 L 372 646 M 930 610 L 828 646"/>`;
    case "polo":
      return `<path ${s} d="M 520 330 L 560 430 L 600 395 L 640 430 L 680 330"/><path ${s} d="M 588 400 L 588 560 L 612 560 L 612 400"/>${btn(600, 450, 7)}${btn(600, 505, 7)}${rib(1088)}<path ${thin} d="M 270 610 L 372 646 M 930 610 L 828 646"/>`;
    case "shirt":
      return `<path ${s} d="M 520 330 L 558 448 L 600 375 L 642 448 L 680 330"/><path ${thin} d="M 586 380 L 586 1152 M 614 380 L 614 1152"/>${[480, 590, 700, 810, 920, 1030].map((y) => btn(600, y)).join("")}<path ${thin} d="M 246 962 L 336 994 M 954 962 L 864 994"/>`;
    case "overshirt":
      return `<path ${s} d="M 520 330 L 558 448 L 600 375 L 642 448 L 680 330"/><path ${thin} d="M 586 380 L 586 1152 M 614 380 L 614 1152"/>${[480, 610, 740, 870, 1000].map((y) => btn(600, y, 8)).join("")}<path ${s} d="M 440 520 L 545 520 L 545 660 L 440 660 Z M 440 520 L 440 570 L 492 590 L 545 570 L 545 520 M 655 520 L 760 520 L 760 660 L 655 660 Z M 655 520 L 655 570 L 707 590 L 760 570 L 760 520"/><path ${thin} d="M 246 962 L 336 994 M 954 962 L 864 994"/>`;
    case "cardigan":
      return `<path ${s} d="M 520 330 L 600 640 L 680 330"/><path ${thin} d="M 586 640 L 586 1136 M 614 640 L 614 1136"/>${[690, 790, 890, 990, 1090].map((y) => btn(600, y, 8)).join("")}<path ${s} d="M 440 870 L 545 870 L 545 990 L 440 990 Z M 655 870 L 760 870 L 760 990 L 655 990 Z"/>${rib(1090)}<path ${thin} d="M 248 958 L 336 990 M 952 958 L 864 990"/>`;
    case "jacket":
      return `<path ${s} d="M 515 320 L 560 470 L 600 560 L 640 470 L 685 320 M 515 320 L 470 360 L 560 470 M 685 320 L 730 360 L 640 470"/><path ${s} d="M 600 560 L 600 1160"/>${[640, 780, 920, 1060].map((y) => btn(630, y, 10)).join("")}<path ${s} d="M 430 560 L 530 560 L 530 670 L 430 670 Z M 420 840 L 560 840 L 560 1000 L 420 1000 Z M 640 840 L 780 840 L 780 1000 L 640 1000 Z"/><path ${thin} d="M 236 972 L 330 1004 M 964 972 L 870 1004"/>`;
    case "trousers":
      return `<path ${s} d="M 428 300 L 772 300"/><path ${s} d="M 600 300 L 600 470 Q 600 520 640 540"/><path ${s} d="M 452 300 Q 470 380 432 420 M 748 300 Q 730 380 768 420"/><path ${thin} d="M 495 380 L 482 1300 M 705 380 L 718 1300"/>${[470, 540, 660, 730].map((x) => `<rect x="${x - 6}" y="240" width="12" height="62" fill="none" stroke="${stroke}" stroke-width="2"/>`).join("")}${btn(600, 270, 8)}`;
    default:
      return "";
  }
}

function garmentShape(kind) {
  switch (kind) {
    case "tshirt":
    case "polo":
      return SHORT_SLEEVE;
    case "shirt":
    case "overshirt":
      return SHIRT_BODY;
    case "jacket":
      return JACKET;
    case "trousers":
      return TROUSERS;
    default:
      return LONG_SLEEVE;
  }
}

function scarfSvg(fill, stroke) {
  const fr = (x0, y, dir) =>
    Array.from(
      { length: 12 },
      (_, i) =>
        `<path d="M ${x0 + 10 + i * 20} ${y} l ${(i % 2) * 3} ${dir * 56}" stroke="${fill}" stroke-width="7" stroke-linecap="round"/>`,
    ).join("");
  return `
  <g filter="url(#shadow)">
    <path d="M 430 220 L 680 200 L 720 1220 L 470 1240 Z" fill="${mix(fill, "#000", 0.12)}"/>
    <path d="M 480 250 L 730 260 L 700 1290 L 450 1280 Z" fill="${fill}"/>
  </g>
  <g filter="url(#texture)"><path d="M 480 250 L 730 260 L 700 1290 L 450 1280 Z" fill="${fill}" opacity="0.5"/></g>
  ${fr(450, 1282, 1)}
  <path d="M 450 1280 L 700 1290" stroke="${stroke}" stroke-width="3" fill="none"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M ${505 + i * 25} 256 L ${475 + i * 25} 1282" stroke="${stroke}" stroke-width="1.5" opacity="0.25"/>`).join("")}`;
}

function defs() {
  return `<defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="22"/>
      <feOffset dx="0" dy="26" result="b"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.22"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="texture" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="9"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.07 0"/>
    </filter>
  </defs>`;
}

function background(w, h, base) {
  return `
    <rect width="${w}" height="${h}" fill="${base}"/>
    <radialGradient id="light" cx="30%" cy="20%" r="90%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.06"/>
    </radialGradient>
    <rect width="${w}" height="${h}" fill="url(#light)"/>
    <rect width="${w}" height="${h}" filter="url(#grain)"/>`;
}

function garmentGroup(kind, fill) {
  const stroke = lineColor(fill);
  if (kind === "scarf") return scarfSvg(fill, stroke);
  const shape = garmentShape(kind);
  return `
    <g filter="url(#shadow)"><path d="${shape}" fill="${fill}"/></g>
    <clipPath id="clip-${kind}"><path d="${shape}"/></clipPath>
    <g clip-path="url(#clip-${kind})">
      <rect width="1200" height="1500" fill="${fill}" filter="url(#texture)" opacity="0.18"/>
      <rect width="1200" height="1500" fill="url(#fold)"/>
    </g>
    <path d="${shape}" fill="none" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
    ${garmentDetails(kind, stroke)}`;
}

const foldGradient = `<linearGradient id="fold" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#fff" stop-opacity="0.10"/>
  <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
  <stop offset="1" stop-color="#000" stop-opacity="0.12"/>
</linearGradient>`;

function productSvg({ kind, fill, bg, variant }) {
  // variant 1 : vue entière · 2 : détail (zoom) · 3 : autre coloris, légère rotation
  const focus = {
    trousers: [600, 330],
    scarf: [580, 1200],
    jacket: [600, 480],
    cardigan: [600, 560],
  }[kind] ?? [600, 430];
  let transform = "translate(0 30)";
  if (variant === 2) transform = `translate(600 750) scale(2.3) translate(${-focus[0]} ${-focus[1]})`;
  if (variant === 3) transform = "translate(0 30) rotate(-3 600 750)";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
    ${defs()}${foldGradient}
    ${background(1200, 1500, bg)}
    <g transform="${transform}">${garmentGroup(kind, fill)}</g>
  </svg>`;
}

/** Forme du dessin provisoire par produit (sinon déduite de la catégorie), ex. { "chemise-rayee": "shirt" } */
const KIND = {};

async function write(file, svg, quality = 82) {
  if (!FORCE && fs.existsSync(file)) return false;
  await sharp(Buffer.from(svg)).jpeg({ quality, mozjpeg: true }).toFile(file);
  return true;
}

/* ── Images produits ──────────────────────────────────────── */
const BGS = ["#ECE6DB", "#E2D9CA", "#E8E2D8"];
let count = 0;
for (const p of products) {
  const kind = KIND[p.slug] ?? (p.category === "pantalons" ? "trousers" : "sweater");
  const c1 = p.colors[0]?.hex ?? "#cccccc";
  const c2 = p.colors[1]?.hex ?? c1;
  const variants = [
    { variant: 1, fill: c1, bg: BGS[0] },
    { variant: 2, fill: c1, bg: BGS[1] },
    { variant: 3, fill: c2, bg: BGS[2] },
  ];
  for (const v of variants) {
    // On ne crée une image provisoire que pour les photos déclarées dans data/products.ts
    const src = p.images[v.variant - 1];
    if (!src) continue;
    const file = path.join(ROOT, "public", src);
    if (fs.existsSync(file)) continue; // ne jamais écraser une vraie photo, même avec --force
    if (await write(file, productSvg({ kind, ...v }))) count++;
  }
}

/* ── Images éditoriales ───────────────────────────────────── */
function scene(w, h, bg, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${defs()}${foldGradient}${background(w, h, bg)}${inner}</svg>`;
}
const place = (kind, fill, x, y, s, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-600 -750)">${garmentGroup(kind, fill)}</g>`;

function foldedStack(x, y, colors, width = 760) {
  return colors
    .map((c, i) => {
      const yy = y - i * 118;
      const off = (i % 2 ? 1 : -1) * 10;
      const st = lineColor(c);
      return `<g filter="url(#shadow)"><rect x="${x - width / 2 + off}" y="${yy}" width="${width}" height="112" rx="18" fill="${c}"/></g>
        <rect x="${x - width / 2 + off}" y="${yy}" width="${width}" height="112" rx="18" fill="url(#fold)"/>
        <path d="M ${x - width / 2 + off + 40} ${yy + 22} L ${x + width / 2 + off - 40} ${yy + 22}" stroke="${st}" stroke-width="2" opacity="0.5"/>`;
    })
    .join("");
}

function hanger(x, y, kind, fill, s = 0.62) {
  return `<path d="M ${x} ${y - 160} q 0 -40 30 -40 q 30 0 30 30 q 0 25 -30 40 L ${x} ${y - 120} L ${x - 190} ${y - 20} L ${x + 190} ${y - 20} Z" fill="none" stroke="#6b5a46" stroke-width="7" stroke-linejoin="round"/>
    ${place(kind, fill, x, y + 190, s)}`;
}

const editorial = [
  {
    file: "hero.jpg",
    w: 2400,
    h: 1600,
    svg: scene(
      2400,
      1600,
      "#33433A",
      `${place("sweater", "#1F2838", 1480, 540, 0.6, -8)}${place("jacket", "#E4DCC8", 1900, 500, 0.7, 4)}`,
    ),
  },
  {
    file: "collection.jpg",
    w: 1600,
    h: 2000,
    svg: scene(
      1600,
      2000,
      "#E2D9CA",
      foldedStack(800, 1500, ["#1F2838", "#EAE3D2", "#2C4236", "#B58C5E", "#8E8B86", "#F2EFE8", "#6B2B32"]),
    ),
  },
  {
    file: "histoire.jpg",
    w: 1600,
    h: 2000,
    svg: scene(
      1600,
      2000,
      "#D9CDB9",
      `<path d="M 80 520 L 1520 520" stroke="#5a4a3a" stroke-width="10"/>
       ${hanger(330, 640, "shirt", "#F2EFE8", 0.5)}${hanger(640, 640, "jacket", "#2D3E57", 0.5)}${hanger(950, 640, "overshirt", "#6D4C35", 0.5)}${hanger(1260, 640, "sweater", "#2C4236", 0.5)}`,
    ),
  },
  {
    file: "atelier.jpg",
    w: 2400,
    h: 1500,
    svg: scene(
      2400,
      1500,
      "#E6DDCE",
      [
        ["#1F2838", 700, 820],
        ["#B58C5E", 1080, 900],
        ["#EAE3D2", 1440, 800],
        ["#2C4236", 1800, 900],
      ]
        .map(
          ([c, x, y]) => `<g filter="url(#shadow)"><circle cx="${x}" cy="${y}" r="210" fill="${c}"/></g>
          ${[170, 130, 90, 50].map((r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${lineColor(c)}" stroke-width="2" opacity="0.6"/>`).join("")}
          <circle cx="${x}" cy="${y}" r="26" fill="#8a7458"/>`,
        )
        .join(""),
    ),
  },
  {
    file: "valeurs.jpg",
    w: 1600,
    h: 2000,
    svg: scene(
      1600,
      2000,
      "#E8E2D8",
      `${place("trousers", "#CDBB9A", 820, 1080, 0.95, 3)}${place("shirt", "#B9CCDD", 760, 760, 0.7, -6)}`,
    ),
  },
];

const tones = ["#D8CCBA", "#CFC4B2", "#DDD3C3", "#D3C7B4"];
tones.forEach((t, i) => {
  editorial.push({
    file: `cousin-${i + 1}.jpg`,
    w: 1000,
    h: 1250,
    svg: scene(
      1000,
      1250,
      t,
      `<circle cx="500" cy="520" r="150" fill="${mix(t, "#000", 0.1)}"/><path d="M 200 1250 Q 210 790 500 760 Q 790 790 800 1250 Z" fill="${mix(t, "#000", 0.1)}"/>`,
    ),
  });
});

for (const e of editorial) {
  if (await write(path.join(OUT_EDITO, e.file), e.svg, 80)) count++;
}

console.log(
  `✓ ${count} image(s) générée(s)${count === 0 ? " (toutes existaient déjà — utilisez --force pour régénérer)" : ""}`,
);
