// Enterable interiors for every shop and house.
// Nothing loads: when you walk up to a door, that building's ground floor opens in place. The outside
// walls of that floor are cut out of the building shader, a real shell (walls, windows that line up with
// the facade pattern, door, ceiling) and a furnished room are built inside, and the building's collision
// box is swapped for the shell's. Police, pedestrians, weather and time of day keep running around you.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { roadFace, SHOP_NAMES } from './cityplus.js';
import { mulberry, roadCoord, nearestRoadIndex, clamp, pick } from './config.js';
import { shared } from './world.js';
import { Character, PED_KINDS } from './characters.js';
import { setInstanceHidden } from './perf.js';
import { InteriorLife, warmMeshes } from './interior_life.js';

// ---------------------------------------------------------------- textures + materials
function ctex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
const noiseFill = (g, w, h, base, amt, n = 2400) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = Math.random() * amt; g.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${v})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } };
let M = null;
function mats() {
  if (M) return M;
  const wood = ctex(512, 512, (g, w, h) => { noiseFill(g, w, h, '#b07a4a', 0.05); for (let r = 0; r < 8; r++) { const y = r * 64; g.fillStyle = `hsl(28,${38 + Math.random() * 14}%,${38 + Math.random() * 14}%)`; let x = -Math.random() * 300; while (x < w) { const L = 180 + Math.random() * 220; g.fillRect(x + 1, y + 1, L - 2, 62); g.strokeStyle = 'rgba(40,20,5,.12)'; for (let k = 0; k < 6; k++) { g.beginPath(); const yy = y + 6 + Math.random() * 52; g.moveTo(x, yy); g.bezierCurveTo(x + L * 0.3, yy + 4, x + L * 0.7, yy - 4, x + L, yy); g.stroke(); } x += L; } } });
  const tile = ctex(512, 512, (g, w, h) => { g.fillStyle = '#d9d6cf'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `hsl(40,8%,${86 + Math.random() * 6}%)`; g.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); } });
  const checker = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#f2efe8' : '#1b1c20'; g.fillRect(i * 64, j * 64, 64, 64); } });
  const terrazzo = ctex(512, 512, (g, w, h) => { noiseFill(g, w, h, '#e9e4dc', 0.04); for (let i = 0; i < 1800; i++) { g.fillStyle = pick(['#c9b8a6', '#8f9aa5', '#d9a38a', '#6d7a6a', '#f6f2ec', '#b5c4c9']); const r = 1 + Math.random() * 4; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, r, 0, 7); g.fill(); } });
  const carpet = ctex(256, 256, (g, w, h) => noiseFill(g, w, h, '#9a9187', 0.12, 9000));
  const concrete = ctex(512, 512, (g, w, h) => noiseFill(g, w, h, '#9b9a96', 0.08, 6000));
  const plaster = ctex(512, 512, (g, w, h) => noiseFill(g, w, h, '#ffffff', 0.035, 5000));
  const fabric = ctex(128, 128, (g, w, h) => { noiseFill(g, w, h, '#ffffff', 0.08, 1500); g.strokeStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < w; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } });
  const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  M = {
    vc: std({ roughness: 0.72 }), gloss: std({ roughness: 0.22 }), metal: std({ roughness: 0.28, metalness: 0.85 }),
    fabric: std({ roughness: 1, map: fabric }), wall: std({ roughness: 0.92, map: plaster }),
    wood: std({ roughness: 0.55, map: wood }), tile: std({ roughness: 0.3, map: tile }), checker: std({ roughness: 0.25, map: checker }),
    terrazzo: std({ roughness: 0.2, map: terrazzo }), carpet: std({ roughness: 1, map: carpet }), concrete: std({ roughness: 0.85, map: concrete }),
    emit: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    glass: new THREE.MeshStandardMaterial({ color: 0xcfe9f2, roughness: 0.04, metalness: 0.3, transparent: true, opacity: 0.2, depthWrite: false }),
    mirror: new THREE.MeshStandardMaterial({ color: 0xe8eef2, roughness: 0.03, metalness: 1 }),
  };
  return M;
}

// ---------------------------------------------------------------- geometry kit
// Everything is authored in a local frame: the door wall is z = 0, the room runs to z = D, x spans -W/2..W/2.
const _c = new THREE.Color();
function paint(geo, hex) {
  _c.set(hex); const n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo;
}
function uvScale(geo, su, sv) { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; }
class Kit {
  constructor() { this.parts = {}; this.cols = []; this.extra = []; this.seats = []; }
  push(key, geo, hex) { paint(geo, hex); (this.parts[key] || (this.parts[key] = [])).push(geo); return geo; }
  box(key, x, y, z, w, h, d, hex, col = false, tile = 0) {
    const g = new THREE.BoxGeometry(w, h, d); if (tile) uvScale(g, Math.max(w, d) / tile, Math.max(h, Math.min(w, d)) / tile);
    g.translate(x, y + h / 2, z); this.push(key, g, hex);
    if (col && y < 0.6) this.cols.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2, y + h]); return g;
  }
  cyl(key, x, y, z, rt, rb, h, hex, seg = 12, col = false) {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg); g.translate(x, y + h / 2, z); this.push(key, g, hex);
    if (col) this.cols.push([x - rb, z - rb, x + rb, z + rb, y + h]); return g;
  }
  sph(key, x, y, z, r, hex, sx = 1, sy = 1, sz = 1) { const g = new THREE.SphereGeometry(r, 10, 7); g.scale(sx, sy, sz); g.translate(x, y, z); return this.push(key, g, hex); }
  cone(key, x, y, z, r, h, hex, seg = 8) { const g = new THREE.ConeGeometry(r, h, seg); g.translate(x, y + h / 2, z); return this.push(key, g, hex); }
  floor(key, x0, z0, x1, z1, y, hex, tile) { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); uvScale(g, (x1 - x0) / tile, (z1 - z0) / tile); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); return this.push(key, g, hex); }
  // a rotated sub-frame for one piece of furniture: rq 0..3 turns its +z front to +z, +x, -z, -x
  at(x, z, rq = 0) { return new Sub(this, x, z, rq & 3); }
  build(group) {
    const m = mats();
    for (const k in this.parts) {
      const list = this.parts[k]; if (!list.length) continue;
      const geo = mergeGeometries(list, false); list.forEach(g => g.dispose());
      const mesh = new THREE.Mesh(geo, m[k]); mesh.receiveShadow = true; mesh.castShadow = false; if (k === 'glass') mesh.renderOrder = 2;
      group.add(mesh);
    }
    for (const e of this.extra) group.add(e);
  }
}
class Sub {
  constructor(k, x, z, rq) { this.k = k; this.x = x; this.z = z; this.rq = rq; }
  p(px, pz) { const r = this.rq; return r === 0 ? [this.x + px, this.z + pz] : r === 1 ? [this.x + pz, this.z - px] : r === 2 ? [this.x - px, this.z - pz] : [this.x - pz, this.z + px]; }
  s(w, d) { return this.rq & 1 ? [d, w] : [w, d]; }
  box(key, px, y, pz, w, h, d, hex, col = false) { const [x, z] = this.p(px, pz), [ww, dd] = this.s(w, d); return this.k.box(key, x, y, z, ww, h, dd, hex, col); }
  cyl(key, px, y, pz, rt, rb, h, hex, seg = 12, col = false) { const [x, z] = this.p(px, pz); return this.k.cyl(key, x, y, z, rt, rb, h, hex, seg, col); }
  sph(key, px, y, pz, r, hex, sx = 1, sy = 1, sz = 1) { const [x, z] = this.p(px, pz); const [a, b] = this.s(sx, sz); return this.k.sph(key, x, y, z, r, hex, a, sy, b); }
  cone(key, px, y, pz, r, h, hex, seg = 8) { const [x, z] = this.p(px, pz); return this.k.cone(key, x, y, z, r, h, hex, seg); }
  // world-ish point in kit frame (for NPC spots and interaction points)
  pt(px, pz) { return this.p(px, pz); }
  // a place to sit: position, the direction the sitter faces, and optionally the table it belongs to (all in piece space)
  seat(px, pz, fx, fz, tx, tz) { const [x, z] = this.p(px, pz), [ox, oz] = this.p(0, 0), [dx, dz] = this.p(fx, fz); const s = { x, z, yaw: Math.atan2(dx - ox, dz - oz) }; if (tx !== undefined) { const [a, b] = this.p(tx, tz); s.tx = a; s.tz = b; } this.k.seats.push(s); return s; }
}

const MENU = {
  cafe: [['Cortadito', 3], ['Café con leche', 4], ['Iced latte', 5], ['Guava pastelito', 3], ['Croqueta', 2], ['Avocado toast', 9], ['Smoothie', 7], ['Cubano', 11]],
  diner: [['Pancake stack', 8], ['Two eggs any style', 7], ['Patty melt', 11], ['Key lime pie', 6], ['Milkshake', 6], ['Bottomless coffee', 3], ['Club sandwich', 10], ['Fries', 4]],
  restaurant: [['Ceviche', 16], ['Grilled snapper', 28], ['Ropa vieja', 22], ['Paella for two', 46], ['Mojo chicken', 21], ['Flan', 8], ['House wine', 9], ['Mojito', 12]],
  food: [['Tacos al pastor', 3], ['Arepa reina', 7], ['Ceviche cup', 9], ['Empanada', 3], ['Plantain chips', 2], ['Horchata', 4], ['Burrito', 10], ['Elote', 4]],
  bakery: [['Pastelito', 2], ['Croissant', 3], ['Gelato, 2 scoops', 6], ['Tres leches', 6], ['Pan cubano', 4], ['Churros', 5], ['Café con leche', 4], ['Cookie', 2]],
};
// ---------------------------------------------------------------- palettes
const WOODS = [0x6b4a2f, 0x8a5a36, 0xa8794d, 0x4a3324, 0xc49a6c];
const FABRICS = [0x3f5f7a, 0x7a3f4d, 0x4f6b4a, 0xd9cbb4, 0x2f3238, 0xb86b4b, 0x6a5a8a, 0xe0b04a];
const PAINTS = [0xe8dfd0, 0xd9cfbe, 0xd5dde0, 0xe6cfc0, 0xd2dccd, 0xe9dcc2, 0xc9d3dc, 0xb8c9b0, 0xd8b8a8];
const PRODUCT = [0xe8402a, 0xffc145, 0x2ad4c4, 0x5b6cff, 0x7fd36b, 0xff4f8b, 0xffffff, 0xf28c28, 0x9b59b6, 0x1abc9c, 0xf1c40f, 0x34495e];

// ---------------------------------------------------------------- furniture
const F = {
  plant(T, x, z, s = 1, rng) { T.cyl('vc', x, 0, z, 0.22 * s, 0.17 * s, 0.42 * s, pick([0xd9cbb4, 0x2f3238, 0xb86b4b, 0xf4efe6])); T.cyl('vc', x, 0.4 * s, z, 0.03, 0.03, 0.5 * s, 0x5a4a2a, 5); for (let i = 0; i < 7; i++) { const a = i * 0.9 + (rng ? rng() : Math.random()); T.sph('fabric', x + Math.cos(a) * 0.2 * s, 0.85 * s + (i % 3) * 0.16 * s, z + Math.sin(a) * 0.2 * s, 0.2 * s, pick([0x3f7a3a, 0x2f6a35, 0x4f8a45]), 1.4, 0.55, 0.8); } },
  palm(T, x, z, h = 3) { T.cyl('vc', x, 0, z, 0.45, 0.38, 0.6, 0xe9e2d4, 14, true); T.cyl('vc', x, 0.6, z, 0.07, 0.1, h - 0.6, 0x7a6248, 7); for (let i = 0; i < 7; i++) { const a = i * 0.9; T.sph('fabric', x + Math.cos(a) * 0.55, h, z + Math.sin(a) * 0.55, 0.5, 0x3f7a3a, 1.8, 0.18, 0.55); } },
  rug(T, x, z, w, d, hex) { T.box('fabric', x, 0.02, z, w, 0.012, d, hex); T.box('fabric', x, 0.025, z, w - 0.2, 0.008, d - 0.2, new THREE.Color(hex).multiplyScalar(0.8).getHex()); },
  sofa(T, len, hex) { T.box('fabric', 0, 0.12, 0, len, 0.32, 0.9, hex, true); T.box('fabric', 0, 0.12, -0.35, len, 0.78, 0.22, hex); for (const s of [-1, 1]) T.box('fabric', s * (len / 2 - 0.1), 0.12, 0, 0.2, 0.58, 0.9, hex); const n = Math.max(2, Math.round(len / 0.75)); for (let i = 0; i < n; i++) T.box('fabric', -len / 2 + 0.2 + (i + 0.5) * (len - 0.4) / n, 0.44, 0.06, (len - 0.4) / n - 0.04, 0.14, 0.66, new THREE.Color(hex).offsetHSL(0, 0, 0.04).getHex()); for (const s of [-0.6, 0.6]) T.box('fabric', s * len * 0.3, 0.5, -0.2, 0.42, 0.36, 0.14, pick(FABRICS)); for (const s of [-1, 1]) T.box('vc', s * (len / 2 - 0.12), 0, 0.3, 0.05, 0.12, 0.05, 0x222222); for (let i = 0; i < Math.max(1, Math.floor(len / 0.8)); i++) T.seat(-len / 2 + 0.4 + i * (len - 0.8) / Math.max(1, Math.floor(len / 0.8) - 1 || 1), 0.12, 0, 1); },
  armchair(T, hex) { T.box('fabric', 0, 0.12, 0, 0.85, 0.34, 0.85, hex, true); T.box('fabric', 0, 0.12, -0.33, 0.85, 0.72, 0.2, hex); for (const s of [-1, 1]) T.box('fabric', s * 0.36, 0.12, 0, 0.14, 0.55, 0.85, hex); },
  coffeeTable(T, w = 1.1, d = 0.6) { T.box('gloss', 0, 0.36, 0, w, 0.05, d, pick(WOODS), true); for (const sx of [-1, 1]) for (const sz of [-1, 1]) T.box('metal', sx * (w / 2 - 0.06), 0, sz * (d / 2 - 0.06), 0.04, 0.36, 0.04, 0x222222); T.box('vc', 0.15, 0.41, 0, 0.3, 0.04, 0.22, pick(PRODUCT)); T.cyl('gloss', -0.25, 0.41, 0.05, 0.05, 0.04, 0.1, 0xffffff, 10); },
  tv(T, w = 1.4) { T.box('vc', 0, 0, 0, w + 0.4, 0.5, 0.42, pick(WOODS), true); T.box('vc', 0, 0.5, 0.0, 0.3, 0.05, 0.2, 0x111111); T.box('vc', 0, 0.55, 0, w, w * 0.58, 0.05, 0x0c0c0e); T.box('emit', 0, 0.58, 0.028, w - 0.06, w * 0.58 - 0.06, 0.005, pick([0x2b4a6a, 0x3a5a3a, 0x5a3a6a, 0x1d3a5a])); },
  bookcase(T, w = 1.2, h = 2.0, rng = Math.random) { const c = pick(WOODS); T.box('vc', 0, 0, 0, w, h, 0.34, c, true); for (let s = 0; s < 5; s++) { const y = 0.08 + s * (h - 0.1) / 5; T.box('vc', 0, y, 0.02, w - 0.06, 0.03, 0.32, new THREE.Color(c).offsetHSL(0, 0, -0.06).getHex()); let x = -w / 2 + 0.06; while (x < w / 2 - 0.1) { const bw = 0.03 + rng() * 0.05, bh = 0.18 + rng() * 0.14; if (rng() < 0.9) T.box('vc', x + bw / 2, y + 0.03, 0.05, bw, bh, 0.22, pick(PRODUCT)); x += bw + 0.005; } } },
  floorLamp(T, x, z) { T.cyl('metal', x, 0, z, 0.15, 0.15, 0.03, 0x222222); T.cyl('metal', x, 0, z, 0.015, 0.015, 1.5, 0x222222, 6); T.cyl('emit', x, 1.45, z, 0.16, 0.24, 0.3, 0xffe2b0, 14); },
  tableLamp(T, x, y, z) { T.cyl('vc', x, y, z, 0.07, 0.09, 0.22, 0xd9cbb4, 10); T.cyl('emit', x, y + 0.22, z, 0.1, 0.15, 0.2, 0xffe2b0, 12); },
  diningSet(T, n = 4, round = false, top = 0) { const c = top || pick(WOODS); if (round) { T.cyl('gloss', 0, 0.72, 0, 0.5, 0.5, 0.04, c, 18, false); T.cyl('metal', 0, 0, 0, 0.05, 0.25, 0.72, 0x222222, 10); this._cols(T, 0.55); } else { T.box('gloss', 0, 0.72, 0, 1.4, 0.04, 0.85, c, true); for (const sx of [-1, 1]) for (const sz of [-1, 1]) T.box('vc', sx * 0.62, 0, sz * 0.36, 0.05, 0.72, 0.05, c); } const cc = pick(FABRICS); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r = round ? 0.72 : 0; const px = round ? Math.cos(a) * r : (i % 2 ? 0.35 : -0.35), pz = round ? Math.sin(a) * r : (i < 2 ? -0.7 : 0.7); this.chair(T, px, pz, cc, round ? a : (i < 2 ? -Math.PI / 2 : Math.PI / 2), 0, 0); } },
  _cols(T, r) { const [x, z] = T.pt(0, 0); T.k.cols.push([x - r, z - r, x + r, z + r, 0.75]); },
  chair(T, px, pz, hex, ang = 0, tcx, tcz) { const fx = Math.cos(ang), fz = Math.sin(ang); if (tcx !== undefined) T.seat(px, pz, -fx, -fz, tcx, tcz); T.box('vc', px, 0.44, pz, 0.44, 0.05, 0.44, hex); T.box('vc', px + fx * 0.2, 0.44, pz + fz * 0.2, Math.abs(fz) > 0.5 ? 0.44 : 0.05, 0.45, Math.abs(fz) > 0.5 ? 0.05 : 0.44, hex); for (const sx of [-1, 1]) for (const sz of [-1, 1]) T.box('metal', px + sx * 0.19, 0, pz + sz * 0.19, 0.03, 0.44, 0.03, 0x333333); },
  stool(T, px, pz, hex = 0xe8402a, fx, fz, tx, tz) { if (fx !== undefined) { const st = T.seat(px, pz, fx, fz, tx, tz); st.stool = true; } T.cyl('metal', px, 0, pz, 0.16, 0.18, 0.03, 0x888888, 10); T.cyl('metal', px, 0, pz, 0.025, 0.025, 0.7, 0xaaaaaa, 6); T.cyl('fabric', px, 0.7, pz, 0.19, 0.19, 0.08, hex, 14); },
  bed(T, w = 1.6, hex) { const L = 2.05, c = pick(WOODS); T.box('vc', 0, 0, 0, w + 0.1, 0.35, L, c, true); T.box('vc', 0, 0, -L / 2 + 0.04, w + 0.14, 1.1, 0.08, c); T.box('fabric', 0, 0.35, 0.05, w, 0.22, L - 0.12, 0xf6f4ee); T.box('fabric', 0, 0.5, 0.25, w + 0.04, 0.1, L * 0.65, hex); for (const s of [-1, 1]) T.box('fabric', s * w * 0.24, 0.57, -L / 2 + 0.3, w * 0.42, 0.14, 0.38, 0xffffff); },
  nightstand(T) { const c = pick(WOODS); T.box('vc', 0, 0, 0, 0.48, 0.55, 0.42, c, true); T.box('vc', 0, 0.3, 0.215, 0.4, 0.015, 0.01, 0x222222); },
  wardrobe(T, w = 1.4) { const c = pick(WOODS); T.box('vc', 0, 0, 0, w, 2.15, 0.6, c, true); T.box('vc', 0, 0.1, 0.301, 0.01, 1.95, 0.01, 0x222222); for (const s of [-1, 1]) T.box('metal', s * 0.08, 1.0, 0.31, 0.02, 0.25, 0.02, 0xcccccc); },
  dresser(T, w = 1.2) { const c = pick(WOODS); T.box('vc', 0, 0, 0, w, 0.85, 0.48, c, true); for (let r = 0; r < 3; r++) { T.box('vc', 0, 0.08 + r * 0.26, 0.241, w - 0.08, 0.005, 0.005, 0x222222); T.box('metal', 0, 0.2 + r * 0.26, 0.25, 0.18, 0.02, 0.02, 0xcccccc); } T.box('mirror', 0, 1.0, -0.2, w * 0.7, 0.8, 0.02, 0xffffff); },
  desk(T) { const c = pick(WOODS); T.box('gloss', 0, 0.73, 0, 1.3, 0.04, 0.65, c, true); for (const s of [-1, 1]) T.box('vc', s * 0.6, 0, 0, 0.05, 0.73, 0.6, c); T.box('vc', 0, 0.77, -0.15, 0.5, 0.3, 0.03, 0x111111); T.box('emit', 0, 0.79, -0.133, 0.46, 0.26, 0.004, 0x9ec8ff); T.box('vc', 0, 0.77, 0.1, 0.4, 0.02, 0.14, 0x222222); },
  kitchen(T, len, rng, withFridge = true) {
    const cab = pick([0xf4f4f0, 0x2f3a4a, 0x6a8a7a, 0xd8c8b0, 0x3a3a3a]), top = pick([0x2a2a2a, 0xe8e4dc, 0x8a8278]);
    const runL = withFridge ? len - 0.85 : len, x0 = -len / 2;
    T.box('vc', x0 + runL / 2, 0, 0, runL, 0.88, 0.62, cab, true); T.box('gloss', x0 + runL / 2, 0.88, 0.01, runL + 0.02, 0.04, 0.64, top);
    for (let i = 0; i < Math.floor(runL / 0.6); i++) T.box('metal', x0 + 0.3 + i * 0.6, 0.72, 0.315, 0.16, 0.015, 0.015, 0xcccccc);
    T.box('vc', x0 + runL / 2, 1.45, -0.12, runL, 0.7, 0.36, cab); T.box('tile', x0 + runL / 2, 0.92, -0.3, runL, 0.53, 0.01, 0xf2f2f2);
    T.box('metal', x0 + runL * 0.3, 0.9, 0.0, 0.6, 0.02, 0.42, 0xb8bcc0); T.box('vc', x0 + runL * 0.3, 0.86, 0.0, 0.5, 0.05, 0.34, 0x8a8e92); T.cyl('metal', x0 + runL * 0.3, 0.92, -0.2, 0.012, 0.012, 0.3, 0xcccccc, 6);
    T.box('vc', x0 + runL * 0.7, 0.92, 0, 0.6, 0.012, 0.55, 0x111111); for (const sx of [-0.14, 0.14]) for (const sz of [-0.12, 0.12]) T.cyl('vc', x0 + runL * 0.7 + sx, 0.932, sz, 0.09, 0.09, 0.004, 0x333333, 14);
    T.box('vc', x0 + runL * 0.7, 1.55, -0.05, 0.62, 0.12, 0.5, 0x888888);
    if (withFridge) { T.box('metal', len / 2 - 0.42, 0, 0, 0.8, 1.95, 0.7, 0xd8dcdf, true); T.box('vc', len / 2 - 0.42, 1.25, 0.351, 0.76, 0.01, 0.01, 0x666666); T.box('metal', len / 2 - 0.12, 0.5, 0.36, 0.02, 0.6, 0.03, 0x999999); }
    T.cyl('vc', x0 + runL * 0.5, 0.92, -0.18, 0.06, 0.06, 0.25, 0xffffff, 8); T.box('vc', x0 + runL * 0.85, 0.92, -0.15, 0.28, 0.2, 0.2, 0x333333);
  },
  toilet(T) { T.box('gloss', 0, 0, -0.1, 0.38, 0.4, 0.5, 0xffffff, true); T.box('gloss', 0, 0.4, -0.05, 0.4, 0.04, 0.48, 0xf6f6f6); T.box('gloss', 0, 0.35, -0.32, 0.4, 0.42, 0.16, 0xffffff); },
  vanity(T) { T.box('vc', 0, 0, 0, 0.8, 0.82, 0.48, pick([0xffffff, 0x4a3324, 0x2f3a4a]), true); T.box('gloss', 0, 0.82, 0, 0.84, 0.03, 0.5, 0xe8e4dc); T.cyl('gloss', 0, 0.78, 0.02, 0.18, 0.15, 0.08, 0xffffff, 16); T.box('mirror', 0, 1.15, -0.23, 0.7, 0.8, 0.02, 0xffffff); },
  shower(T) { T.box('tile', 0, 0, 0, 0.95, 0.06, 0.95, 0xffffff, true); T.box('glass', 0.47, 0, 0, 0.02, 2.0, 0.95, 0xffffff); T.box('glass', 0, 0, 0.47, 0.95, 2.0, 0.02, 0xffffff); T.cyl('metal', -0.3, 1.9, -0.35, 0.09, 0.09, 0.02, 0xcccccc, 12); },
  tub(T) { T.box('gloss', 0, 0, 0, 1.6, 0.55, 0.75, 0xffffff, true); T.box('vc', 0, 0.5, 0, 1.45, 0.06, 0.6, 0x9ed6e8); },
  counter(T, len, top = 0x2a2a2a, front = 0x8a5a36) { T.box('vc', 0, 0, 0, len, 1.0, 0.65, front, true); T.box('gloss', 0, 1.0, 0, len + 0.06, 0.05, 0.72, top); T.box('vc', 0, 0, 0.33, len, 0.12, 0.02, 0x111111); },
  register(T, px, pz) { T.box('vc', px, 1.05, pz, 0.36, 0.1, 0.32, 0x222222); T.box('vc', px, 1.15, pz - 0.05, 0.3, 0.24, 0.04, 0x111111); T.box('emit', px, 1.17, pz - 0.028, 0.26, 0.18, 0.004, 0x4ad1a8); },
  shelf(T, len, h, rng, gondola = true) {
    T.box('metal', 0, 0, 0, len, 0.12, gondola ? 0.9 : 0.5, 0x8c9399, true); T.box('metal', 0, 0, 0, len, h, 0.05, 0xb8bec4);
    const levels = Math.floor(h / 0.38);
    for (const side of (gondola ? [-1, 1] : [1])) for (let l = 0; l < levels; l++) {
      const y = 0.12 + l * (h - 0.15) / levels; T.box('metal', 0, y, side * 0.24, len, 0.025, 0.44, 0xd0d4d8);
      let x = -len / 2 + 0.05; while (x < len / 2 - 0.12) { const w = 0.08 + rng() * 0.16, ph = 0.12 + rng() * 0.18, c = pick(PRODUCT); if (rng() < 0.4) T.cyl('gloss', x + w / 2, y + 0.025, side * 0.22, w * 0.35, w * 0.35, ph, c, 8); else T.box('vc', x + w / 2, y + 0.025, side * 0.22, w, ph, 0.28, c); x += w + 0.02; }
      T.box('vc', 0, y - 0.02, side * 0.46, len, 0.04, 0.01, 0xffd34a);
    }
  },
  fridgeWall(T, len, rng) {
    T.box('metal', 0, 0, 0, len, 2.25, 0.85, 0x2a2e33, true); const n = Math.floor(len / 0.8);
    for (let i = 0; i < n; i++) { const x = -len / 2 + (i + 0.5) * len / n; T.box('emit', x, 0.12, 0.2, len / n - 0.08, 1.95, 0.02, 0xdff3ff); for (let l = 0; l < 5; l++) { const y = 0.2 + l * 0.38; for (let b = 0; b < 5; b++) T.cyl('gloss', x - 0.28 + b * 0.14, y, 0.3, 0.035, 0.035, 0.24, pick(PRODUCT), 8); } T.box('glass', x, 0.1, 0.44, len / n - 0.04, 2.0, 0.02, 0xffffff); T.box('metal', x + len / n / 2 - 0.1, 0.8, 0.46, 0.02, 0.5, 0.03, 0xcccccc); }
  },
  rack(T, len, rng) { T.box('metal', 0, 1.45, 0, len, 0.03, 0.03, 0xc0c4c8); for (const s of [-1, 1]) { T.box('metal', s * len / 2, 0, 0, 0.03, 1.48, 0.03, 0xc0c4c8); T.box('metal', s * len / 2, 0, 0, 0.04, 0.03, 0.5, 0xc0c4c8); } const base = pick(PRODUCT); for (let x = -len / 2 + 0.08; x < len / 2 - 0.05; x += 0.07) { const c = rng() < 0.6 ? new THREE.Color(base).offsetHSL(rng() * 0.1, 0, (rng() - 0.5) * 0.2).getHex() : pick(PRODUCT); T.box('fabric', x, 0.62 + rng() * 0.15, 0, 0.03, 0.8, 0.46, c); } const [x, z] = T.pt(0, 0); T.k.cols.push([x - (T.rq & 1 ? 0.3 : len / 2), z - (T.rq & 1 ? len / 2 : 0.3), x + (T.rq & 1 ? 0.3 : len / 2), z + (T.rq & 1 ? len / 2 : 0.3), 1.5]); },
  displayTable(T, w, d, rng, top = 0xf4efe6) { T.box('vc', 0, 0, 0, w, 0.8, d, top, true); for (let i = 0; i < 6; i++) { const sx = (i % 3 - 1) * w * 0.3, sz = (i < 3 ? -1 : 1) * d * 0.22; const c = pick(PRODUCT); for (let k = 0; k < 3 + Math.floor(rng() * 4); k++) T.box('fabric', sx, 0.8 + k * 0.045, sz, w * 0.24, 0.04, d * 0.34, new THREE.Color(c).offsetHSL(0, 0, k % 2 ? 0.05 : 0).getHex()); } },
  wallShelves(T, len, rng, item = 'box') { for (let l = 0; l < 5; l++) { const y = 0.5 + l * 0.38; T.box('gloss', 0, y, 0, len, 0.025, 0.32, 0xf4f4f0); for (let x = -len / 2 + 0.2; x < len / 2 - 0.15; x += 0.34) { const c = pick(PRODUCT); if (item === 'shoe') { T.box('vc', x, y + 0.025, 0.02, 0.28, 0.1, 0.12, c); T.box('vc', x, y + 0.025, 0.02, 0.29, 0.03, 0.13, 0xffffff); } else if (item === 'bottle') T.cyl('gloss', x, y + 0.025, 0.02, 0.04, 0.045, 0.3, c, 8); else T.box('vc', x, y + 0.025, 0.02, 0.22, 0.14 + rng() * 0.12, 0.2, c); } } },
  mirror(T, w = 0.8, h = 1.9) { T.box('vc', 0, 0.05, 0, w + 0.08, h + 0.08, 0.04, 0x222222); T.box('mirror', 0, 0.09, 0.025, w, h, 0.01, 0xffffff); },
  glassCase(T, len, rng, items = 'jewel') { T.box('vc', 0, 0, 0, len, 0.85, 0.6, 0x1b1c20, true); T.box('emit', 0, 0.85, 0, len - 0.06, 0.02, 0.54, 0xfff3d8); for (let i = 0; i < Math.floor(len / 0.18); i++) { const x = -len / 2 + 0.12 + i * 0.18; if (items === 'jewel') T.sph('metal', x, 0.9, (rng() - 0.5) * 0.3, 0.025, pick([0xffd34a, 0xe8e8e8, 0xff4f8b, 0x2ad4c4])); else T.box('vc', x, 0.87, (rng() - 0.5) * 0.3, 0.12, 0.05, 0.08, pick(PRODUCT)); } T.box('glass', 0, 0.87, 0, len, 0.3, 0.6, 0xffffff); },
  booth(T, len = 1.6, hex = 0xe8402a) { T.box('fabric', 0, 0, 0, len, 0.46, 0.55, hex, true); T.box('fabric', 0, 0, -0.24, len, 1.1, 0.12, hex); T.box('vc', 0, 0, 0.27, len, 0.46, 0.02, 0xc0c4c8); },
  cafeTable(T, px, pz, rng, top = 0xf2efe8, chairs = 2, cc0 = 0) { T.cyl('gloss', px, 0.74, pz, 0.36, 0.36, 0.03, top, 16); T.cyl('metal', px, 0, pz, 0.03, 0.25, 0.74, 0x222222, 8); const [x, z] = T.pt(px, pz); T.k.cols.push([x - 0.36, z - 0.36, x + 0.36, z + 0.36, 0.77]); const cc = cc0 || pick(FABRICS); for (let i = 0; i < chairs; i++) { const a = (i / chairs) * Math.PI * 2 + 0.3; this.chair(T, px + Math.cos(a) * 0.62, pz + Math.sin(a) * 0.62, cc, a, px, pz); } if (rng() < 0.6) T.cyl('gloss', px + 0.1, 0.77, pz, 0.04, 0.035, 0.09, 0xffffff, 10); },
  pendant(T, px, pz, y, hex = 0xffd9a0) { T.cyl('vc', px, y, pz, 0.006, 0.006, 3, 0x111111, 4); T.sph('emit', px, y, pz, 0.13, hex); T.cyl('metal', px, y + 0.08, pz, 0.08, 0.22, 0.16, 0x222222, 14); },
  panel(T, px, pz, y, w = 1.2, d = 0.6) { T.box('emit', px, y - 0.03, pz, w, 0.03, d, 0xfff6e6); },
  menuBoard(T, w, y, hex, items) {
    T.box('vc', 0, y, 0, w + 0.1, 0.9, 0.05, 0x111111);
    const list = items || MENU.cafe;
    const t = ctex(1024, 320, (g, W, H) => { g.fillStyle = '#' + new THREE.Color(hex).getHexString(); g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 400; i++) g.fillRect(Math.random() * W, Math.random() * H, 2, 2);
      const cols = 2, per = Math.ceil(list.length / cols); g.font = '600 34px Inter, Arial, sans-serif'; g.textBaseline = 'middle';
      list.forEach((it, i) => { const c = Math.floor(i / per), r = i % per, x = 40 + c * (W / cols), yy = 50 + r * (H - 70) / per; g.fillStyle = '#f4efe6'; g.textAlign = 'left'; g.fillText(it[0], x, yy); g.fillStyle = '#ffc145'; g.textAlign = 'right'; g.fillText('$' + it[1], x + W / cols - 80, yy); }); });
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.8), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
    const [x, z] = T.pt(0, 0.03); m.position.set(x, y + 0.45, z); m.rotation.y = [0, Math.PI / 2, Math.PI, -Math.PI / 2][T.rq]; T.k.extra.push(m);
  },
  espresso(T, px, pz) { T.box('metal', px, 1.05, pz, 0.7, 0.45, 0.5, 0xc8ccd0); T.box('vc', px, 1.5, pz, 0.7, 0.06, 0.5, 0x222222); for (const s of [-0.18, 0.18]) T.cyl('metal', px + s, 1.15, pz + 0.27, 0.035, 0.035, 0.08, 0x333333, 8); },
  pastryCase(T, len, rng) { T.box('vc', 0, 0, 0, len, 0.95, 0.65, 0xf4efe6, true); T.box('emit', 0, 0.95, 0, len - 0.06, 0.02, 0.6, 0xfff3d8); for (let i = 0; i < Math.floor(len / 0.2); i++) T.sph('fabric', -len / 2 + 0.15 + i * 0.2, 1.02, (rng() - 0.5) * 0.3, 0.07, pick([0xd99a4a, 0xf2d0a0, 0x8a4a2a, 0xffb6c8, 0xfff0d0]), 1, 0.6, 1); T.box('glass', 0, 0.97, 0, len, 0.4, 0.62, 0xffffff); },
  barBack(T, len, rng) { T.box('vc', 0, 0, 0, len, 0.95, 0.5, 0x2a1a12, true); T.box('mirror', 0, 1.1, -0.18, len, 1.2, 0.02, 0xffffff); for (let l = 0; l < 3; l++) { T.box('emit', 0, 1.1 + l * 0.4, -0.12, len, 0.02, 0.18, 0xffb35a); for (let x = -len / 2 + 0.12; x < len / 2 - 0.08; x += 0.17 + rng() * 0.06) { const c = pick([0x2a6a3a, 0x8a5a1a, 0xd8e8e8, 0x6a1a2a, 0xd8a83a, 0x3a5a8a]); T.cyl('gloss', x, 1.12 + l * 0.4, -0.1, 0.04, 0.045, 0.2, c, 10); T.cyl('gloss', x, 1.32 + l * 0.4, -0.1, 0.015, 0.035, 0.1, c, 8); } } },
  washer(T, stacked = false) { for (let k = 0; k < (stacked ? 2 : 1); k++) { const y = k * 0.86; T.box('gloss', 0, y, 0, 0.68, 0.85, 0.66, 0xf4f4f4, true); T.box('vc', 0, y + 0.2, 0.335, 0.44, 0.44, 0.02, 0x333333); T.box('glass', 0, y + 0.24, 0.35, 0.36, 0.36, 0.01, 0xffffff); T.box('emit', 0.2, y + 0.75, 0.335, 0.12, 0.05, 0.005, 0x4ad1a8); } },
  salonStation(T, hex = 0xff4f8b) { T.box('vc', 0, 0, -0.1, 1.0, 0.85, 0.4, 0xf4f4f0, true); T.box('mirror', 0, 1.0, -0.28, 0.85, 1.1, 0.02, 0xffffff); for (let i = 0; i < 6; i++) T.sph('emit', -0.47 + (i % 2) * 0.94, 1.1 + Math.floor(i / 2) * 0.4, -0.26, 0.04, 0xfff3d8); T.cyl('metal', 0, 0, 0.6, 0.28, 0.32, 0.05, 0x222222, 14); T.cyl('metal', 0, 0.05, 0.6, 0.05, 0.05, 0.38, 0xaaaaaa, 8); T.box('fabric', 0, 0.43, 0.6, 0.55, 0.12, 0.55, hex); T.box('fabric', 0, 0.55, 0.36, 0.55, 0.65, 0.1, hex); const [x, z] = T.pt(0, 0.6); T.k.cols.push([x - 0.3, z - 0.3, x + 0.3, z + 0.3, 1]); const st = T.seat(0, 0.62, 0, -1); st.station = true; },
  bike(T, px, pz, hex) { for (const s of [-0.5, 0.5]) { const g = new THREE.TorusGeometry(0.33, 0.025, 6, 18); g.rotateY(Math.PI / 2); const [x, z] = T.pt(px, pz + s); g.translate(x, 0.35, z); if (!(T.rq & 1)) g.rotateY(0); T.k.push('vc', g, 0x111111); } T.box('vc', px, 0.55, pz, 0.04, 0.04, 0.95, hex); T.box('vc', px, 0.35, pz + 0.1, 0.04, 0.45, 0.04, hex); T.box('vc', px, 0.8, pz - 0.38, 0.4, 0.03, 0.03, 0x222222); T.box('fabric', px, 0.82, pz + 0.25, 0.1, 0.05, 0.22, 0x111111); },
  surfboard(T, px, pz, hex) { const g = new THREE.CapsuleGeometry(0.24, 1.5, 4, 10); g.scale(1, 1, 0.12); const [x, z] = T.pt(px, pz); g.translate(x, 1.05, z); T.k.push('gloss', g, hex); },
  recordBin(T, len, rng) { T.box('vc', 0, 0, 0, len, 0.8, 0.5, 0x4a3324, true); for (let x = -len / 2 + 0.05; x < len / 2 - 0.02; x += 0.025) T.box('vc', x, 0.8, 0, 0.01, 0.3, 0.31, pick(PRODUCT)); },
  yogaMat(T, px, pz, hex) { T.box('fabric', px, 0.02, pz, 0.62, 0.01, 1.8, hex); },
  bucket(T, px, pz, rng) { T.cyl('metal', px, 0, pz, 0.17, 0.14, 0.38, 0x8a939c, 12); const c = pick([0xff4f8b, 0xffc145, 0xe8402a, 0xffffff, 0xb48cff, 0xff9a3c]); for (let i = 0; i < 9; i++) T.sph('fabric', px + (rng() - 0.5) * 0.24, 0.5 + rng() * 0.2, pz + (rng() - 0.5) * 0.24, 0.06, c); for (let i = 0; i < 5; i++) T.sph('fabric', px + (rng() - 0.5) * 0.28, 0.42, pz + (rng() - 0.5) * 0.28, 0.05, 0x3f7a3a, 1, 2, 1); },
  atm(T) { T.box('metal', 0, 0, 0, 0.75, 1.6, 0.6, 0x2a2e33, true); T.box('emit', 0, 1.1, 0.31, 0.32, 0.24, 0.005, 0x2ad4c4); T.box('vc', 0, 0.95, 0.33, 0.5, 0.05, 0.12, 0x111111); T.box('emit', 0, 1.42, 0.305, 0.6, 0.12, 0.005, 0xffc145); },
  slushie(T) { T.box('metal', 0, 0.95, 0, 0.6, 0.4, 0.45, 0xcccccc); for (const [s, c] of [[-0.15, 0xff2a8a], [0.15, 0x29e7ff]]) T.cyl('emit', s, 1.35, 0, 0.12, 0.12, 0.42, c, 12); },
  chairsRow(T, n, hex = 0x2f3a4a) { for (let i = 0; i < n; i++) { const x = -(n - 1) * 0.28 + i * 0.56; T.seat(x, 0.02, 0, 1); T.box('fabric', x, 0.42, 0, 0.5, 0.08, 0.5, hex); T.box('fabric', x, 0.5, -0.22, 0.5, 0.45, 0.06, hex); } T.box('metal', 0, 0, 0, n * 0.56, 0.42, 0.05, 0x666666, true); },
  vending(T, hex = 0xe8402a) { T.box('vc', 0, 0, 0, 0.9, 1.85, 0.75, hex, true); T.box('emit', -0.1, 0.55, 0.38, 0.55, 1.1, 0.005, 0xdff3ff); for (let l = 0; l < 5; l++) for (let b = 0; b < 4; b++) T.box('vc', -0.3 + b * 0.13, 0.6 + l * 0.21, 0.36, 0.08, 0.12, 0.02, pick(PRODUCT)); },
  sign(kit, x, y, z, rq, text, color, w = 2.6) {
    const t = ctex(1024, 256, (g, W, H) => { g.clearRect(0, 0, W, H); g.font = `110px Pacifico, Bungee, cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = color; g.shadowBlur = 36; g.fillStyle = color; for (let i = 0; i < 2; i++) g.fillText(text, W / 2, H / 2 + 6, W - 60); g.shadowBlur = 6; g.fillStyle = '#fff'; g.fillText(text, W / 2, H / 2 + 6, W - 60); });
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false }));
    m.position.set(x, y, z); m.rotation.y = [0, Math.PI / 2, Math.PI, -Math.PI / 2][rq & 3]; kit.extra.push(m); return m;
  },
};

// ---------------------------------------------------------------- facade opening patterns (match the building shader)
// returns [{u0,u1,v0,v1,type}] in world u along the wall
function facadeOpenings(style, ua, ub, cutH) {
  const out = [], lo = Math.min(ua, ub) + 0.25, hi = Math.max(ua, ub) - 0.25;
  const clip = (u0, u1, v0, v1, type) => { u0 = Math.max(u0, lo); u1 = Math.min(u1, hi); if (u1 - u0 > 0.3 && v1 > v0) out.push({ u0, u1, v0, v1, type }); };
  if (style === 0) for (let k = Math.floor(lo / 6) - 1; k <= Math.ceil(hi / 6); k++) clip(6 * k + 0.48, 6 * k + 5.52, 0.35, Math.min(3.4, cutH - 0.1), 'glass');
  else if (style === 1) for (let f = 0; f * 3.8 + 0.84 < cutH; f++) for (let k = Math.floor(lo / 1.6) - 1; k <= Math.ceil(hi / 1.6); k++) clip(1.6 * k + 0.096, 1.6 * k + 1.6, f * 3.8 + 0.84, Math.min(f * 3.8 + 3.8, cutH - 0.05), 'glass');
  else if (style === 2) for (let f = 0; f * 3.2 + 0.96 < cutH; f++) for (let k = Math.floor(lo / 4.2) - 1; k <= Math.ceil(hi / 4.2); k++) clip(4.2 * k + 1.344, 4.2 * k + 2.856, f * 3.2 + 0.96, f * 3.2 + 2.5, 'glass');
  return out;
}
// split a wall rectangle [0,L]x[0,H] into solid / glass / empty cells around the openings and add boxes
function buildWall(kit, L, H, ops, mk) {
  const us = new Set([0, L]), vs = new Set([0, H]);
  for (const o of ops) { us.add(clamp(o.u0, 0, L)); us.add(clamp(o.u1, 0, L)); vs.add(clamp(o.v0, 0, H)); vs.add(clamp(o.v1, 0, H)); }
  const U = [...us].sort((a, b) => a - b), V = [...vs].sort((a, b) => a - b);
  for (let j = 0; j < V.length - 1; j++) {
    let run = null;
    const flush = () => { if (run) { mk(run.u0, run.u1, V[j], V[j + 1], run.t); run = null; } };
    for (let i = 0; i < U.length - 1; i++) {
      const um = (U[i] + U[i + 1]) / 2, vm = (V[j] + V[j + 1]) / 2;
      let t = 'solid'; for (const o of ops) if (um > o.u0 && um < o.u1 && vm > o.v0 && vm < o.v1) { t = o.type === 'door' ? 'empty' : o.type; if (t === 'empty') break; }
      if (run && run.t === t) run.u1 = U[i + 1]; else { flush(); run = { u0: U[i], u1: U[i + 1], t }; }
    }
    flush();
  }
}

// ---------------------------------------------------------------- unit discovery
const SHOP_KIND = { 'Lucky Laundry': 'laundry', 'Dry Clean 1hr': 'laundry', 'Farmacia Sol': 'pharmacy', 'Botánica Luna': 'botanica', 'Tacos El Gato': 'food', 'Taquería Azul': 'food', 'Arepa Spot': 'food', 'Ceviche Bar': 'food', "Mango Mike's": 'food', 'Cuban Bakery': 'bakery', 'Gelato Mar': 'bakery', 'Vinyl Tide Records': 'records', 'Pawn & Gold': 'pawn', 'Joyería Rubí': 'jewelry', 'Pinky Nails': 'salon', 'Barber Kings': 'barber', 'Island Tattoo': 'tattoo', 'Le Petit Marché': 'market', 'Bodega 305': 'market', 'Surf Shack': 'surf', 'Smoke & Mirrors': 'smoke', 'Bike Palmira': 'bike', 'Phone Fix': 'phone', 'Cell Planet': 'phone', 'Book Nook': 'books', 'Yoga Loft': 'yoga', 'Liquor Lounge': 'bar', 'Night Owl Bar': 'bar', 'Pet Palace': 'pet', 'Flower Fiesta': 'flowers', 'Sneaker Vault': 'sneakers', 'Thrift Tropic': 'thrift' };

function faceOf(b, nx, nz) { // facade line of building b with outward normal (nx,nz)
  if (nx) return { axis: 'x', c: b.x + nx * b.w / 2, lo: b.z - b.d / 2, hi: b.z + b.d / 2, nx, nz: 0 };
  return { axis: 'z', c: b.z + nz * b.d / 2, lo: b.x - b.w / 2, hi: b.x + b.w / 2, nx: 0, nz };
}
function makeUnit(b, face, u0, u1, kind, name, extra = {}) {
  // u0..u1 along the facade (world coord on the axis parallel to the face); unit spans the full depth
  // shops stop at a realistic depth with a back wall (stock room beyond); houses and the mall use the whole footprint
  const full = face.axis === 'x' ? b.w : b.d;
  const maxD = { house: 99, mall: 99, eatery: 15, store: 16, clothes: 14, hospital: 18, police: 16, safe: 14 }[kind] || 12;
  const depth = Math.min(full, maxD), inner = face.c - (face.nx || face.nz) * depth;
  const rect = face.axis === 'x'
    ? { minx: Math.min(face.c, inner), maxx: Math.max(face.c, inner), minz: u0, maxz: u1 }
    : { minx: u0, maxx: u1, minz: Math.min(face.c, inner), maxz: Math.max(face.c, inner) };
  const style = b.style;
  let cutH, ceilH;
  if (style === 2) { cutH = b.h > 5 ? 3.2 : b.h - 0.02; ceilH = 2.95; }
  else if (style === 1) { const two = kind === 'mall'; cutH = Math.min(b.h - 0.02, two ? 7.6 : 3.8); ceilH = two ? 7.3 : 3.55; }
  else { cutH = Math.min(b.h - 0.02, 4.2); ceilH = Math.min(cutH - 0.2, 3.85); }
  if (kind === 'mall' && style !== 1) { cutH = Math.min(b.h - 0.02, 7.6); ceilH = cutH - 0.3; }
  return { b, face, u0, u1, W: u1 - u0, D: depth, partial: depth < full - 0.05, rect, kind, name, style, cutH, ceilH, seed: (b.seed * 1000 + u0 * 7.3) | 0, ...extra };
}
// door position along the face, aligned to the facade pattern so it never cuts a painted window
function doorU(style, u0, u1, prefer, width) {
  const cands = [];
  if (style === 2) { for (let k = Math.floor(u0 / 4.2); k <= Math.ceil(u1 / 4.2); k++) cands.push(4.2 * k); }
  else if (style === 0) { for (let k = Math.floor(u0 / 6) - 1; k <= Math.ceil(u1 / 6); k++) for (let t = 0.48 + width / 2 + 0.06; t <= 5.52 - width / 2 - 0.06; t += 0.25) cands.push(6 * k + t); }
  else cands.push(prefer);
  let best = prefer, bd = 1e9; for (const u of cands) { if (u - width / 2 < u0 + 0.5 || u + width / 2 > u1 - 0.5) continue; const d = Math.abs(u - prefer); if (d < bd) { bd = d; best = u; } }
  return best;
}

// ---------------------------------------------------------------- the system
export class Interiors {
  constructor(G) {
    this.G = G; this.units = []; this.grid = new Map(); this.open = []; this.cache = new Map(); this.inside = null; this.searched = new Set(); this.t = 0;
    this.lights = [0, 1].map(() => { const l = new THREE.PointLight(0xffe6c8, 0, 18, 1.6); l.position.set(0, -50, 0); G.scene.add(l); return l; });
    this.slots = [null, null]; this.life = new InteriorLife(G);
    this.discover(); this.buildDoors();
    // warm the interior shader programs once, off-screen, so the first door you open doesn't stall
    const warm = new THREE.Group(); const m = mats(); let i = 0; for (const k in m) { const me = new THREE.Mesh(paint(new THREE.BoxGeometry(0.1, 0.1, 0.1), 0xffffff), m[k]); me.position.set(i++ * 0.2, -40, 0); warm.add(me); }
    for (const w of warmMeshes()) { w.position.set(i++ * 0.2, -40, 0); warm.add(w); }
    G.scene.add(warm); try { G.renderer.compileAsync(warm, G.camera, G.scene).then(() => G.scene.remove(warm)); } catch (e) { G.scene.remove(warm); }
  }
  discover() {
    const G = this.G, W = G.world, used = new Set();
    const add = u => { u.id = this.units.length; this.units.push(u); const k = Math.floor(u.door.x / 40) * 10007 + Math.floor(u.door.z / 40); (this.grid.get(k) || this.grid.set(k, []).get(k)).push(u); };
    const setDoor = (u, uc, width, ext) => { const f = u.face; u.du = uc; u.door = f.axis === 'x' ? { x: f.c, z: uc } : { x: uc, z: f.c }; u.doorW = width; u.ext = ext; };
    // 1. landmark buildings (west-facing door at the centre)
    for (const p of W.pois) {
      if (!p.b || !['store', 'clothes', 'mall', 'hospital', 'police', 'safe'].includes(p.type)) continue;
      const b = p.b, f = faceOf(b, -1, 0); used.add(b);
      const u = makeUnit(b, f, f.lo, f.hi, p.type, p.name, { poi: p });
      setDoor(u, doorU(b.style, f.lo, f.hi, b.z, p.type === 'hospital' || p.type === 'mall' ? 2.2 : 1.6), p.type === 'hospital' || p.type === 'mall' ? 2.2 : 1.6, 'shop'); add(u);
    }
    // 2. eateries (whole ground floor, door on the street face)
    for (const pl of G.activities.places) {
      if (pl.type !== 'eat' || !pl.b || used.has(pl.b)) continue;
      const b = pl.b, f = faceOf(b, pl.f.nx, pl.f.nz); used.add(b);
      const u = makeUnit(b, f, f.lo, f.hi, 'eatery', pl.name, { place: pl, sub: pl.kind });
      setDoor(u, doorU(0, f.lo, f.hi, f.axis === 'x' ? b.z : b.x, 1.6), 1.6, 'shop'); add(u);
    }
    // 3. street shops: one unit per shop sign, party walls between them
    const byB = new Map(); for (const s of W.shopFronts || []) { if (used.has(s.b)) continue; (byB.get(s.b) || byB.set(s.b, []).get(s.b)).push(s); }
    for (const [b, list] of byB) {
      const rf = roadFace(b); if (!rf) continue; const f = faceOf(b, rf.nx, rf.nz); const segs = Math.max(1, Math.floor(rf.len / 9)), segL = rf.len / segs;
      const seen = new Set();
      for (const s of list) {
        const along = f.axis === 'x' ? s.z : s.x; const k = clamp(Math.floor((along - f.lo) / segL), 0, segs - 1); if (seen.has(k)) continue; seen.add(k);
        const u0 = f.lo + k * segL, u1 = u0 + segL;
        const u = makeUnit(b, f, u0, u1, SHOP_KIND[s.name] || 'retail', s.name, { shopFront: s });
        setDoor(u, doorU(0, u0, u1, (u0 + u1) / 2, 1.6), 1.6, 'shop'); add(u);
      }
      used.add(b);
    }
    // 4. every house: door on the side that faces the nearest street and isn't blocked
    for (const b of W.buildings) {
      if (b.style !== 2 || used.has(b) || !b.box || b.w < 6 || b.d < 6) continue;
      let best = null;
      for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const f = faceOf(b, nx, nz); const mid = (f.lo + f.hi) / 2;
        const px = f.axis === 'x' ? f.c + nx * 3 : mid, pz = f.axis === 'z' ? f.c + nz * 3 : mid;
        const blocked = W.col.near(px, pz, 0.5, []).some(o => o !== b.box && o.tag === 'bld' && o.h > 1 && px > o.minx && px < o.maxx && pz > o.minz && pz < o.maxz);
        const coord = f.c; const road = roadCoord(nearestRoadIndex(coord + (nx || nz) * 8)); const d = ((road - coord) * (nx || nz)); const score = (d > 0 ? d : 999) + (blocked ? 5000 : 0) + Math.random() * 0.01;
        if (!best || score < best.score) best = { f, score };
      }
      if (!best) continue;
      const f = best.f; const u = makeUnit(b, f, f.lo, f.hi, 'house', 'House');
      setDoor(u, doorU(2, f.lo, f.hi, (f.lo + f.hi) / 2, 1.0), 1.0, 'house'); add(u);
    }
  }
  buildDoors() {
    // outside doors, one instance per unit, so they can be swapped for the real door when the unit opens
    const scene = this.G.scene, m = mats();
    const houses = this.units.filter(u => u.ext === 'house'), shops = this.units.filter(u => u.ext === 'shop');
    const mk = (geo, mat, list, place) => { if (!list.length) return null; const im = new THREE.InstancedMesh(geo, mat, list.length); const q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), M4 = new THREE.Matrix4(); list.forEach((u, i) => { place(u, p); const ang = Math.atan2(u.face.nx, u.face.nz); q.setFromAxisAngle(Y, ang); M4.compose(p, q, s); im.setMatrixAt(i, M4); u.doorIdx = i; }); im.castShadow = true; im.receiveShadow = true; scene.add(im); return im; };
    const out = (u, p, off, y = 0) => p.set(u.door.x + u.face.nx * off, y, u.door.z + u.face.nz * off);
    // house: frame + panel + step + lamp
    const hf = mergeGeometries([new THREE.BoxGeometry(0.12, 2.3, 0.12).translate(-0.56, 1.15, 0), new THREE.BoxGeometry(0.12, 2.3, 0.12).translate(0.56, 1.15, 0), new THREE.BoxGeometry(1.24, 0.14, 0.12).translate(0, 2.3, 0)].map(g => paint(g, 0xf6f4ee)));
    const hp = paint(new THREE.BoxGeometry(1.0, 2.2, 0.05).translate(0, 1.1, 0), 0xffffff);
    const hs = paint(new THREE.BoxGeometry(1.6, 0.16, 0.7).translate(0, 0.08, 0.35), 0xb8b4ac);
    const hl = paint(new THREE.BoxGeometry(0.14, 0.22, 0.1).translate(0.85, 2.0, 0.05), 0xffe2b0);
    const doorMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
    const hpI = mk(hp, doorMat, houses, (u, p) => out(u, p, 0.03)); if (hpI) houses.forEach((u, i) => hpI.setColorAt(i, new THREE.Color(pick([0x2f5a7a, 0x7a2f3a, 0x2f6a4a, 0xf2f2ee, 0x4a3324, 0xe8a03a, 0x1b1c20]))));
    this.doorMeshes = { house: [mk(hf, m.vc, houses, (u, p) => out(u, p, 0.04)), hpI, mk(hs, m.concrete, houses, (u, p) => out(u, p, 0)), mk(hl, m.emit, houses, (u, p) => out(u, p, 0.02))].filter(Boolean) };
    // shop: dark metal double-door frame + push bars + small OPEN sign
    const sw = 1.6;
    const sf = mergeGeometries([new THREE.BoxGeometry(0.08, 2.5, 0.1).translate(-sw / 2, 1.25, 0), new THREE.BoxGeometry(0.08, 2.5, 0.1).translate(sw / 2, 1.25, 0), new THREE.BoxGeometry(0.06, 2.42, 0.08).translate(0, 1.21, 0), new THREE.BoxGeometry(sw + 0.08, 0.1, 0.1).translate(0, 2.5, 0), new THREE.BoxGeometry(sw, 0.03, 0.06).translate(0, 1.05, 0.06)].map(g => paint(g, 0x1b1c20)));
    const so = paint(new THREE.BoxGeometry(0.42, 0.16, 0.03).translate(sw / 2 + 0.45, 1.75, 0.02), 0xff3a5a);
    this.doorMeshes.shop = [mk(sf, m.metal, shops, (u, p) => out(u, p, 0.03)), mk(so, m.emit, shops, (u, p) => out(u, p, 0.02))].filter(Boolean);
  }
  targets() { return this.life.targets(this.open); }
  near(x, z, r) { const out = []; for (let i = Math.floor((x - r) / 40); i <= Math.floor((x + r) / 40); i++) for (let j = Math.floor((z - r) / 40); j <= Math.floor((z + r) / 40); j++) { const l = this.grid.get(i * 10007 + j); if (l) for (const u of l) out.push(u); } return out; }
  inRect(u, x, z, m = 0) { const r = u.rect; return x > r.minx + m && x < r.maxx - m && z > r.minz + m && z < r.maxz - m; }

  // ------------------------------------------------ open / close
  openUnit(u) {
    if (this.open.includes(u)) return;
    let slot = this.slots.indexOf(null);
    if (slot < 0) { const far = this.open.filter(o => o !== this.inside).sort((a, b) => this.dist(b) - this.dist(a))[0]; if (!far) return; this.closeUnit(far); slot = this.slots.indexOf(null); }
    const G = this.G, col = G.world.col;
    let I = this.cache.get(u.id); if (!I) { I = this.build(u); this.cache.set(u.id, I); if (this.cache.size > 10) { for (const [k, v] of this.cache) { if (!this.open.some(o => o.id === k)) { v.group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); this.cache.delete(k); break; } } } }
    u.I = I; u.slot = slot; this.slots[slot] = u; this.open.push(u);
    G.scene.add(I.group);
    for (const bx of I.boxes) bx.h = bx._h;
    this.buildingCol(u.b, u.face);
    shared.uCut.value[slot].set(u.rect.minx, u.rect.minz, u.rect.maxx, u.rect.maxz); shared.uCutH.value.setComponent(slot, u.cutH);
    for (const im of this.doorMeshes[u.ext] || []) setInstanceHidden(im, u.doorIdx, true);
    const L = this.lights[slot]; L.position.copy(I.lightPos); L.intensity = I.lightI; L.distance = I.lightD; L.color.setHex(I.lightC);
    this.relocate(u, true); u.residentT = 0; u.warned = false; u.called = false; u.resident = null; this.life.start(u);
  }
  // hiding from the police: the outside door swings shut behind you
  shutDoor(u, on) { if (!u || u.slot < 0 || u.doorIdx == null) return; for (const im of this.doorMeshes[u.ext] || []) setInstanceHidden(im, u.doorIdx, !on); }
  closeUnit(u) {
    const i = this.open.indexOf(u); if (i < 0) return; this.open.splice(i, 1);
    const G = this.G, I = u.I; G.scene.remove(I.group);
    for (const bx of I.boxes) bx.h = 0;
    this.buildingCol(u.b, u.face);
    shared.uCut.value[u.slot].set(1e6, 1e6, 1e6, 1e6); shared.uCutH.value.setComponent(u.slot, 0);
    for (const im of this.doorMeshes[u.ext] || []) setInstanceHidden(im, u.doorIdx, false);
    this.lights[u.slot].intensity = 0; this.lights[u.slot].position.set(0, -50, 0);
    this.slots[u.slot] = null; u.slot = -1;
    this.relocate(u, false);
    this.life.stop(u);
    if (this.inside === u) this.inside = null;
  }
  // the building's own collision box is replaced by boxes covering only its closed parts
  buildingCol(b, f) {
    const col = this.G.world.col, B = b.box; if (!B) return; if (B._h === undefined) B._h = B.h;
    const opens = this.open.filter(o => o.b === b).sort((a, c) => a.u0 - c.u0);
    b._rest = b._rest || new Map(); for (const x of b._rest.values()) x.h = 0;
    if (!opens.length) { B.h = B._h; return; }
    B.h = 0; let a = f.lo; const iv = []; const bx0 = b.x - b.w / 2, bx1 = b.x + b.w / 2, bz0 = b.z - b.d / 2, bz1 = b.z + b.d / 2;
    for (const o of opens) { if (o.u0 - a > 0.05) iv.push([a, o.u0]); a = Math.max(a, o.u1); } if (f.hi - a > 0.05) iv.push([a, f.hi]);
    for (const o of opens) if (o.partial) { const k = 'back' + o.id; let x = b._rest.get(k); if (!x) { const r = o.rect; x = f.axis === 'x' ? (f.nx > 0 ? col.add(bx0, o.u0, r.minx, o.u1, B._h, 'bldpart') : col.add(r.maxx, o.u0, bx1, o.u1, B._h, 'bldpart')) : (f.nz > 0 ? col.add(o.u0, bz0, o.u1, r.minz, B._h, 'bldpart') : col.add(o.u0, r.maxz, o.u1, bz1, B._h, 'bldpart')); b._rest.set(k, x); } x.h = B._h; }
    for (const [s0, s1] of iv) { const k = s0.toFixed(2) + ':' + s1.toFixed(2); let x = b._rest.get(k); if (!x) { x = f.axis === 'x' ? col.add(bx0, s0, bx1, s1, B._h, 'bldpart') : col.add(s0, bz0, s1, bz1, B._h, 'bldpart'); b._rest.set(k, x); } x.h = B._h; }
  }
  dist(u) { const p = this.G.playerPos(); return Math.hypot(p.x - u.door.x, p.z - u.door.z); }
  // move the existing shop counters / safehouse bed / eatery menus inside while the unit is open
  relocate(u, inside) {
    const G = this.G, I = u.I;
    if (!inside) { for (const [obj, key, orig] of u.moved || []) { obj[key].copy(orig); if (obj.marker) obj.marker.position.copy(obj[key]); } u.moved = null; return; }
    const at = I.service; if (!at) return; u.moved = [];
    const moveP = (obj, key) => { if (!obj || !obj[key]) return; u.moved.push([obj, key, obj[key].clone()]); obj[key].set(at.x, 0, at.z); if (obj.marker) obj.marker.position.copy(obj[key]); };
    if (u.poi) { const o = u.poi.mpos || u.poi.pos; for (const pl of G.activities.places) if (pl.name === u.poi.name && Math.hypot(pl.pos.x - o.x, pl.pos.z - o.z) < 6) moveP(pl, 'pos'); moveP(u.poi, 'mpos'); }
    if (u.place) moveP(u.place, 'pos');
    if (u.kind === 'mall') for (const pl of G.activities.places) if (pl.type === 'mall' && !pl.small && !u.moved.some(m => m[0] === pl)) moveP(pl, 'pos');
  }
  isOpen(u) { const k = { store: 'store', clothes: 'clothes', mall: 'mall', eatery: u.sub === 'diner' ? 'diner' : 'cafe', bar: 'bar' }[u.kind]; return !k || !this.G.life?.closedMsg(k, u.name); }

  // ------------------------------------------------ per frame
  update(dt) {
    const G = this.G; this.t += dt; const p = G.playerPos(), onFoot = !G.inCar();
    // open doors you walk up to, close the ones you leave
    if (onFoot) for (const u of this.near(p.x, p.z, 8)) if (!this.open.includes(u) && Math.hypot(p.x - u.door.x, p.z - u.door.z) < 7) this.openUnit(u);
    for (const u of [...this.open]) if (!this.inRect(u, p.x, p.z) && Math.hypot(p.x - u.door.x, p.z - u.door.z) > 12) this.closeUnit(u);
    const was = this.inside; this.inside = this.open.find(u => this.inRect(u, p.x, p.z, 0.05)) || null;
    if (this.inside && this.inside !== was) this.onEnter(this.inside);
    if (G.weather?.lines) G.weather.lines.visible = !this.inside;
    // the people inside every open shop and home
    this.life.pump(); for (const u of this.open) this.life.update(u, dt);
    const u = this.inside; if (!u) return null;
    // homeowners don't like visitors
    if (u.kind === 'house' && u.resident && !u.resident.dead) {
      u.residentT += dt; const pc = G.playerChar();
      if (!u.warned && u.residentT > 1.2) { u.warned = true; const line = G.voices ? G.voices.line('resident') : 'Get out of my house!'; G.hud.note('"' + line + '"'); G.voices?.say(u.resident, line, { urgent: true }); }
      if (!u.called && (u.residentT > 9 || (G.weapon !== 'fists' && G.mouse.r))) { u.called = true; G.wanted.crime('trespass', p, {}); const ra = u.residentA; if (ra && u.life) { ra.flee = true; this.life.stand(ra); ra.state = 'move'; this.life.go(u, ra, u.I.backPt, 4.2); } G.hud.note('The homeowner called the police.'); }
    }
    // interaction points built by the room generator
    for (const it of u.I.acts) {
      if (Math.hypot(p.x - it.x, p.z - it.z) > (it.r || 1.3)) continue;
      const h = it.fn(G, u, G.keysOnce); if (h) return h;
    }
    return null;
  }
  onEnter(u) {
    const G = this.G;
    if (u.kind === 'house' || u.kind === 'safe') G.audio.scape?.doorHouse(); else G.audio.scape?.doorChime();
    if (u.kind !== 'house') { const o = this.isOpen(u); G.hud.note(o ? `${u.name}` : `${u.name} is closed right now.`); if (o) setTimeout(() => G.voices?.staff(u, 'greet'), 700); }
  }
  // keep the camera inside the room you're standing in
  clampCam(c) {
    const u = this.inside; if (!u) return;
    const r = u.rect, m = 0.3; c.x = clamp(c.x, r.minx + m, r.maxx - m); c.z = clamp(c.z, r.minz + m, r.maxz - m); c.y = clamp(c.y, 0.5, u.ceilH - 0.25);
  }

  // ------------------------------------------------ build one interior
  build(u) {
    const G = this.G, kit = new Kit(), rng = mulberry(u.seed), W = u.W, D = u.D, H = u.ceilH, f = u.face;
    // local frame: origin on the facade at the unit centre, +z inward
    const nx = f.nx, nz = f.nz, yaw = Math.atan2(-nx, -nz), cy = Math.cos(yaw), sy = Math.sin(yaw);
    const ucen = (u.u0 + u.u1) / 2, ox = f.axis === 'x' ? f.c : ucen, oz = f.axis === 'z' ? f.c : ucen;
    const toW = (lx, lz) => ({ x: ox + lx * cy + lz * sy, z: oz - lx * sy + lz * cy });
    // world u (along the facade axis) of a local x on the front wall
    const lxOf = uw => { const dirx = f.axis === 'x' ? -sy : cy; return (uw - (f.axis === 'x' ? oz : ox)) / dirx; };
    const dx = lxOf(u.du); u.ldx = dx;
    const I = { acts: [], spots: [], staff: null, service: null, group: new THREE.Group(), boxes: [] };
    const paintC = pick(PAINTS), ext = u.b.color.getHex();
    // ---- shell
    const T = 0.16, cutH = u.cutH;
    const atLo = Math.abs(u.u0 - f.lo) < 0.05, atHi = Math.abs(u.u1 - f.hi) < 0.05, leftIsLo = (f.axis === 'x' ? -sy : cy) > 0;
    const rest = { L: !(leftIsLo ? atLo : atHi), R: !(leftIsLo ? atHi : atLo) };
    // walls: front (z=0), back (z=D), left (x=-W/2), right (x=W/2); exterior ones get the facade openings
    const wall = (which) => {
      let L, isExt, ua, ub, toLocal; // toLocal(s) -> {x,z} along wall from start
      if (which === 'front') { L = W; isExt = true; toLocal = s => ({ x: -W / 2 + s, z: 0 }); }
      else if (which === 'back') { L = W; isExt = !u.partial; toLocal = s => ({ x: -W / 2 + s, z: D }); }
      else if (which === 'left') { L = D; isExt = !rest.L; toLocal = s => ({ x: -W / 2, z: s }); }
      else { L = D; isExt = !rest.R; toLocal = s => ({ x: W / 2, z: s }); }
      // map wall start/end to world u for the facade pattern
      const a = toW(toLocal(0).x, toLocal(0).z), bb = toW(toLocal(L).x, toLocal(L).z);
      const horiz = Math.abs(bb.x - a.x) > Math.abs(bb.z - a.z); ua = horiz ? a.x : a.z; ub = horiz ? bb.x : bb.z;
      const flip = ub < ua;
      let ops = [];
      if (isExt) ops = facadeOpenings(u.style, ua, ub, cutH).map(o => ({ ...o, u0: flip ? ua - o.u1 : o.u0 - ua, u1: flip ? ua - o.u0 : o.u1 - ua }));
      if (which === 'front') { const s = dx + W / 2, dw = u.doorW; ops = ops.filter(o => o.u1 < s - dw / 2 || o.u0 > s + dw / 2 || o.type !== 'solid'); ops.push({ u0: s - dw / 2, u1: s + dw / 2, v0: 0, v1: u.ext === 'house' ? 2.2 : 2.45, type: 'door' }); }
      const inward = which === 'front' ? [0, 1] : which === 'back' ? [0, -1] : which === 'left' ? [1, 0] : [-1, 0];
      buildWall(kit, L, cutH, ops, (s0, s1, v0, v1, t) => {
        const p0 = toLocal(s0), p1 = toLocal(s1), cx = (p0.x + p1.x) / 2, cz = (p0.z + p1.z) / 2, len = s1 - s0, along = which === 'front' || which === 'back';
        if (t === 'glass') { kit.box('glass', cx + inward[0] * 0.08, v0, cz + inward[1] * 0.08, along ? len : 0.03, v1 - v0, along ? 0.03 : len, 0xffffff, true); kit.box('metal', cx + inward[0] * 0.08, v0 - 0.04, cz + inward[1] * 0.08, along ? len : 0.1, 0.05, along ? 0.1 : len, u.style === 0 ? 0x1b1c20 : 0xf2f2ee); return; }
        if (t !== 'solid') return;
        // interior skin (paint) + exterior skin (building colour) for outside walls
        const ti = isExt ? T : T * 2, off = isExt ? T / 2 + 0.03 : 0;
        if (v0 < H) kit.box('wall', cx + inward[0] * off, v0, cz + inward[1] * off, along ? len : ti, Math.min(v1, H) - v0, along ? ti : len, paintC, true, 2);
        if (isExt) kit.box('vc', cx + inward[0] * 0.012, v0, cz + inward[1] * 0.012, along ? len : 0.024, v1 - v0, along ? 0.024 : len, ext, false);
        if (isExt && v1 > H) kit.box('wall', cx + inward[0] * off, H, cz + inward[1] * off, along ? len : ti, v1 - H, along ? ti : len, 0x777777, true);
      });
      // skirting
      if (!(which === 'front')) kit.box('vc', (toLocal(0).x + toLocal(L).x) / 2 + inward[0] * (T + 0.04), 0, (toLocal(0).z + toLocal(L).z) / 2 + inward[1] * (T + 0.04), which === 'back' ? L : 0.02, 0.1, which === 'back' ? 0.02 : L, 0xf6f4ee);
    };
    ['front', 'back', 'left', 'right'].forEach(wall);
    // door leaf, swung open inward
    { const dw = u.doorW; if (u.ext === 'house') { kit.box('vc', dx - dw / 2 + 0.03, 0, 0.5, 0.05, 2.18, 0.95, 0xf2f2ee); kit.box('metal', dx - dw / 2 + 0.07, 1.0, 0.9, 0.03, 0.03, 0.1, 0xcccccc); }
      else { for (const s of [-1, 1]) { kit.box('metal', dx + s * (dw / 2 - 0.03), 0, 0.42, 0.05, 2.42, 0.8, 0x1b1c20); kit.box('glass', dx + s * (dw / 2 - 0.03), 0.05, 0.42, 0.02, 2.3, 0.72, 0xffffff); } }
      kit.box('vc', dx, 0, 0.02, dw, 0.025, 0.2, 0x555555); }
    // ceiling
    kit.box('wall', 0, H, D / 2, W, 0.06, D, 0xfafafa);
    // ---- room content
    const ctx = { kit, rng, W, D, H, dx, I, toW, u, paintC, T };
    (GEN[u.kind] || GEN.retail)(ctx);
    if (!I.lightPos) { const c = toW(0, D / 2); I.lightPos = new THREE.Vector3(c.x, H - 0.4, c.z); }
    I.lightI = (I.lightI || clamp(W * D * 0.9, 25, 160)) * 0.5; I.lightD = I.lightD || Math.max(W, D) * 1.3; I.lightC = I.lightC || 0xffe6c8;
    const bp = toW(0, D - 1.2); I.backPt = bp;
    // ---- to world
    kit.build(I.group); I.group.position.set(ox, 0, oz); I.group.rotation.y = yaw; I.group.updateMatrixWorld(true);
    // collision boxes (local AABB -> world AABB; rotations are quarter turns so this is exact)
    const col = G.world.col;
    const lane = [dx - 0.65, 0.3, dx + 0.65, 2.2];
    const keep = kit.cols.filter(([x0, z0, x1, z1]) => !(x1 > lane[0] && x0 < lane[2] && z1 > lane[1] && z0 < lane[3]) || z1 < 0.25);
    if (keep.length !== kit.cols.length) { (window.__laneFixes = window.__laneFixes || []).push(u.kind + ':' + u.id); kit.cols = keep; }
    for (const [x0, z0, x1, z1, h] of kit.cols) {
      const a = toW(x0, z0), b = toW(x1, z1);
      const bx = col.add(Math.min(a.x, b.x), Math.min(a.z, b.z), Math.max(a.x, b.x), Math.max(a.z, b.z), h, 'int'); bx._h = h; bx.h = 0; I.boxes.push(bx);
    }
    // local spots -> world
    const conv = s => { const w = toW(s.x, s.z); return { ...s, x: w.x, z: w.z, yaw: (s.yaw || 0) + yaw }; };
    // seats: furniture seats plus any sit-spots that don't duplicate one
    const seats = kit.seats.slice(); for (const sp of I.spots) if (sp.sit && !seats.some(q => Math.hypot(q.x - sp.x, q.z - sp.z) < 0.5)) seats.push({ x: sp.x, z: sp.z, yaw: sp.yaw });
    I.seats = seats.map(q => { const c = conv(q); if (q.tx !== undefined) { const t = toW(q.tx, q.tz); c.tx = t.x; c.tz = t.z; } c.busy = null; return c; });
    I.spots = I.spots.filter(sp => !sp.sit).map(conv); if (I.staff) I.staff = conv(I.staff); if (I.service) I.service = conv(I.service);
    I.staffPts = (I.staffPts || []).map(conv);
    I.entryIn = toW(dx, 1.3); I.doorOut = toW(dx, -1.6); I.tangent = { x: cy, z: -sy }; I.inward = { x: sy, z: cy };
    I.rect = u.rect;
    I.acts = I.acts.map(a => { const w = toW(a.x, a.z); return { ...a, x: w.x, z: w.z }; });
    return I;
  }
}

function lerpA(a, b, t) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; }
function sitPose(ch) { const B = ch.bones; if (!B) return; const X = new THREE.Vector3(1, 0, 0), q = new THREE.Quaternion(); for (const [n, a] of [['LeftUpLeg', -1.45], ['RightUpLeg', -1.45], ['LeftLeg', 1.5], ['RightLeg', 1.5]]) if (B[n]) B[n].quaternion.multiply(q.setFromAxisAngle(X, a)); }

// ---------------------------------------------------------------- shop actions
const buy = (G, price, fn) => { if (G.cash < price) { G.hud.note('Not enough cash.'); return; } G.cash -= price; G.audio.cash?.(); fn(); };
const heal = (G, n) => { const pc = G.playerChar(); pc.health = Math.min(100, pc.health + n); };
function counterAct(I, x, z, label, opts) {
  I.acts.push({ x, z, r: 1.4, fn: (G, u, K) => {
    const open = u.kind === 'house' || !G.interiors.closedFor(u); if (!open) return `<b>${u.name}</b><br>Closed right now. Come back later.`;
    for (let i = 0; i < opts.length; i++) if (K.has('Digit' + (4 + i))) buy(G, opts[i][1], () => { opts[i][2](G, u); G.audio.scape?.register(); G.voices?.staff(u, 'thanks'); });
    return `<b>${label}</b><br>` + opts.map((o, i) => `<b>${4 + i}</b> ${o[0]} $${o[1]}`).join(' · ');
  } });
}
Interiors.prototype.closedFor = function (u) { return !this.isOpen(u); };

// ---------------------------------------------------------------- room generators
// each gets ctx { kit, rng, W, D, H, dx (door x), I, u } in the local frame (door wall z=0, room toward +z)
const clearOfDoor = (ctx, x, w) => Math.abs(x - ctx.dx) > w / 2 + 0.95;
function ceilingLights(ctx, kind = 'panel', every = 3) {
  const { kit, W, D, H } = ctx; const T = kit.at(0, 0, 0);
  for (let x = -W / 2 + every / 2; x < W / 2; x += every) for (let z = every / 2; z < D; z += every) { if (kind === 'panel') F.panel(T, x, z, H, 1.1, 0.55); else if (kind === 'pendant') F.pendant(T, x, z, H - 0.9); else F.pendant(T, x, z, H - 0.55, 0xfff1d8); }
}
function staffAt(ctx, x, z, rq, reach = 1.1) { const yaw = [0, Math.PI / 2, Math.PI, -Math.PI / 2][rq]; ctx.I.staff = { x, z, yaw }; const ax = rq & 1 ? 0 : 1, az = rq & 1 ? 1 : 0;
  ctx.I.staffPts = [{ x, z, yaw }, { x: clamp(x + ax * reach, -ctx.W / 2 + 0.6, ctx.W / 2 - 0.6), z: clamp(z + az * reach, 0.8, ctx.D - 0.4), yaw }, { x: clamp(x - ax * reach, -ctx.W / 2 + 0.6, ctx.W / 2 - 0.6), z: clamp(z - az * reach, 0.8, ctx.D - 0.4), yaw }]; }
function serviceAt(ctx, x, z) { ctx.I.service = { x, z }; }
function spot(ctx, x, z, yaw, sit = false) { ctx.I.spots.push({ x, z, yaw, sit }); }

const GEN = {};
// ---- HOUSE: living + kitchen in front, bedroom + bathroom behind
GEN.house = ctx => {
  const { kit, rng, W, D, H, dx, I } = ctx; const zs = D * 0.55;
  const big = dx < 0 ? 1 : -1; // living room on the bigger side
  const sideL = { x0: big > 0 ? dx + 0.95 : -W / 2 + 0.2, x1: big > 0 ? W / 2 - 0.2 : dx - 0.95 }; // living
  const sideK = { x0: big > 0 ? -W / 2 + 0.2 : dx + 0.95, x1: big > 0 ? dx - 0.95 : W / 2 - 0.2 }; // kitchen
  // floors
  kit.floor('wood', -W / 2, 0, W / 2, zs, 0.02, 0xffffff, 1.6);
  kit.floor('tile', sideK.x0 - 0.2, 0, sideK.x1 + (big > 0 ? 0.95 : 0), zs, 0.025, 0xffffff, 1.2);
  // partition z = zs with doorway on the corridor
  const pw = (x0, x1, z, door) => { const segs = door ? [[x0, door - 0.5], [door + 0.5, x1]] : [[x0, x1]]; for (const [a, b] of segs) if (b - a > 0.05) kit.box('wall', (a + b) / 2, 0, z, b - a, H, 0.12, ctx.paintC, true, 2); if (door) kit.box('wall', door, 2.15, z, 1.0, H - 2.15, 0.12, ctx.paintC); };
  pw(-W / 2, W / 2, zs, dx);
  // back: bedroom (wide) + bathroom
  const bathW = Math.min(2.8, W * 0.32), bx = big > 0 ? -W / 2 + bathW : W / 2 - bathW;
  { const z0 = zs, z1 = D; const dz = zs + 0.95; const segs = [[z0, dz - 0.45], [dz + 0.45, z1]]; for (const [a, b] of segs) kit.box('wall', bx, 0, (a + b) / 2, 0.12, H, b - a, ctx.paintC, true, 2); kit.box('wall', bx, 2.1, dz, 0.12, H - 2.1, 0.9, ctx.paintC); }
  const bed0 = big > 0 ? bx : -W / 2, bed1 = big > 0 ? W / 2 : bx; const bath0 = big > 0 ? -W / 2 : bx, bath1 = big > 0 ? bx : W / 2;
  kit.floor('carpet', bed0, zs, bed1, D, 0.02, pick([0xb8b0a6, 0x8a9aa8, 0xa89a8a]), 1); kit.floor('tile', bath0, zs, bath1, D, 0.02, 0xdfe9ee, 0.8);
  // ---- living room
  { const cx = (sideL.x0 + sideL.x1) / 2, lw = sideL.x1 - sideL.x0, sofaL = clamp(lw - 0.8, 1.4, 2.4), fab = pick(FABRICS);
    F.rug(kit.at(cx, zs * 0.5), 0, 0, Math.min(lw - 0.3, 2.6), Math.min(zs - 1.4, 2.2), pick([0xc9a27a, 0x6a7a8a, 0xb86b4b, 0xd9cbb4]));
    F.sofa(kit.at(cx, zs - 0.62, 2), sofaL, fab); spot(ctx, cx - 0.35, zs - 0.62, Math.PI, true);
    F.coffeeTable(kit.at(cx, zs * 0.52)); F.tv(kit.at(cx, 0.45, 0), clamp(lw * 0.5, 0.9, 1.5));
    if (lw > 2.6) F.armchair(kit.at(big > 0 ? sideL.x1 - 0.5 : sideL.x0 + 0.5, zs * 0.5, big > 0 ? 3 : 1), pick(FABRICS));
    F.plant(kit.at(0, 0), big > 0 ? sideL.x1 - 0.35 : sideL.x0 + 0.35, 0.4, 1, rng); F.floorLamp(kit.at(0, 0), big > 0 ? sideL.x1 - 0.3 : sideL.x0 + 0.3, zs - 0.35);
    if (zs > 3.4) F.bookcase(kit.at(big > 0 ? sideL.x1 - 0.2 : sideL.x0 + 0.2, zs * 0.5 + 1.0, big > 0 ? 3 : 1), 1.0, 1.9, rng);
    // wall art
    for (let i = 0; i < 2; i++) { const ax = cx + (i - 0.5) * 1.2; kit.box('vc', ax, 1.4, zs - 0.07, 0.7, 0.5, 0.03, 0x222222); kit.box('emit', ax, 1.43, zs - 0.09, 0.62, 0.42, 0.005, pick([0xd98a5a, 0x5a8ad9, 0xd9c45a, 0x8ad95a, 0xd95a8a])); }
  }
  // ---- kitchen
  { const kw = sideK.x1 - sideK.x0, kx = big > 0 ? sideK.x0 : sideK.x1, len = zs - 0.5;
    F.kitchen(kit.at(kx + (big > 0 ? 0.31 : -0.31), 0.25 + len / 2, big > 0 ? 1 : 3), len, rng, true);
    spot(ctx, kx + (big > 0 ? 1.0 : -1.0), zs * 0.6, big > 0 ? -Math.PI / 2 : Math.PI / 2);
    if (kw > 2.2) F.diningSet(kit.at((sideK.x0 + sideK.x1) / 2 + (big > 0 ? 0.35 : -0.35), zs * 0.4, 1), 2, true);
    F.pendant(kit.at(0, 0), (sideK.x0 + sideK.x1) / 2, zs * 0.4, H - 0.75);
  }
  // ---- bedroom
  { const cx = (bed0 + bed1) / 2, bw = bed1 - bed0; const bc = pick(FABRICS);
    F.bed(kit.at(cx, D - 1.2, 2), bw > 3.2 ? 1.6 : 1.2, bc);
    for (const s of [-1, 1]) { const nxp = cx + s * ((bw > 3.2 ? 1.6 : 1.2) / 2 + 0.38); if (nxp > bed0 + 0.3 && nxp < bed1 - 0.3) { F.nightstand(kit.at(nxp, D - 0.4, 2)); F.tableLamp(kit.at(0, 0), nxp, 0.55, D - 0.4); } }
    F.wardrobe(kit.at(big > 0 ? bed1 - 0.32 : bed0 + 0.32, zs + 1.2, big > 0 ? 3 : 1), 1.4);
    F.dresser(kit.at(big > 0 ? bx + 0.3 : bx - 0.3, D - 1.6, big > 0 ? 1 : 3), 1.1);
    F.rug(kit.at(cx, D - 2.4), 0, 0, 1.8, 1.2, pick([0xf2efe8, 0xc9a27a, 0x6a7a8a]));
    I.acts.push({ x: big > 0 ? bx + 0.9 : bx - 0.9, z: D - 1.6, r: 1.1, fn: searchDrawer });
  }
  // ---- bathroom
  { const cx = (bath0 + bath1) / 2;
    F.toilet(kit.at(big > 0 ? bath0 + 0.4 : bath1 - 0.4, zs + 2.0, big > 0 ? 1 : 3));
    F.vanity(kit.at(cx, zs + 0.35, 0)); if (D - zs > 3.2) F.tub(kit.at(cx, D - 0.5, 2)); else F.shower(kit.at(big > 0 ? bath0 + 0.55 : bath1 - 0.55, D - 0.55, 0));
  }
  ceilingLightsHouse(ctx, zs);
  ctx.I.lightI = clamp(W * D * 0.55, 20, 70); ctx.I.lightC = 0xffdcb0;
};
function ceilingLightsHouse(ctx, zs) { const { kit, W, D, H } = ctx; const T = kit.at(0, 0); for (const [x, z] of [[-W / 4, zs / 2], [W / 4, zs / 2], [-W / 4, (zs + D) / 2], [W / 4, (zs + D) / 2]]) T.cyl('emit', x, H - 0.05, z, 0.22, 0.22, 0.04, 0xfff1dc, 16); }
function searchDrawer(G, u, K) {
  const key = u.id; if (G.interiors.searched.has(key)) return 'Nothing left in the drawers.';
  if (K.has('KeyE')) { G.interiors.searched.add(key); const cash = 10 + Math.floor(Math.random() * 70); G.cash += cash; G.audio.cash?.(); G.hud.note(`Found $${cash} in a drawer.`); if (u.resident && !u.resident.dead && !u.called) { u.called = true; G.wanted.crime('theft', G.playerPos(), {}); G.hud.note('The homeowner saw you. They\'re calling the police.'); } }
  return 'Press <b>E</b> to search the drawers.';
}

// ---- KWIK STOP style convenience store (also bodegas, markets, pharmacies, smoke shops)
function storeLayout(ctx, opt = {}) {
  const { kit, rng, W, D, H, dx, I } = ctx;
  kit.floor(opt.floor || 'tile', -W / 2, 0, W / 2, D, 0.02, opt.floorC || 0xffffff, 1.2);
  const side = dx > 0 ? -1 : 1; // counter on the side away from the door
  const cx = side * (W / 2 - 1.6); const clen = Math.min(3.2, D * 0.35);
  F.counter(kit.at(cx, 1.2 + clen / 2, side > 0 ? 3 : 1), clen, 0x222222, opt.counterC || 0xf4f4f0);
  F.register(kit.at(cx, 1.2 + clen / 2, side > 0 ? 3 : 1), 0, 0.1);
  // shelves behind the counter (cigarettes / lottery)
  F.wallShelves(kit.at(side * (W / 2 - 0.35), 1.2 + clen / 2, side > 0 ? 3 : 1), clen, rng, 'box');
  staffAt(ctx, side * (W / 2 - 0.95), 1.2 + clen / 2, side > 0 ? 3 : 1); serviceAt(ctx, cx - side * 0.75, 1.2 + clen / 2);
  // aisles
  const ax0 = side > 0 ? -W / 2 + 1.0 : cx + 1.3, ax1 = side > 0 ? cx - 1.3 : W / 2 - 1.0; const aisles = Math.max(1, Math.floor((ax1 - ax0) / 1.9));
  const az0 = 2.6, az1 = D - (opt.fridge === false ? 1.0 : 2.1);
  for (let i = 0; i < aisles; i++) { const x = ax0 + (i + 0.5) * (ax1 - ax0) / aisles; if (az1 - az0 > 1.2) { F.shelf(kit.at(x, (az0 + az1) / 2, 1), az1 - az0, 1.6, rng, true); spot(ctx, x + 0.75, az0 + rng() * (az1 - az0), Math.PI / 2 * (rng() < 0.5 ? 1 : -1)); } }
  if (opt.fridge !== false) F.fridgeWall(kit.at(0, D - 0.45, 2), W - 1.2, rng); else F.wallShelves(kit.at(0, D - 0.2, 2), W - 1.2, rng, opt.item || 'box');
  if (opt.extras) opt.extras(ctx, side);
  ceilingLights(ctx, 'panel', 2.6); ctx.I.lightC = 0xf4f8ff; ctx.I.lightI = clamp(W * D * 1.1, 40, 160);
}
GEN.store = ctx => storeLayout(ctx, { extras: (c, side) => { F.atm(c.kit.at(-side * (c.W / 2 - 0.5), 1.0, side > 0 ? 1 : 3)); F.slushie(c.kit.at(-side * (c.W / 2 - 0.35), 2.0, side > 0 ? 1 : 3)); F.counter(c.kit.at(-side * (c.W / 2 - 0.35), 2.0, side > 0 ? 1 : 3), 0.9, 0x222222, 0xcccccc); F.sign(c.kit, 0, c.H - 0.5, c.D - 0.24, 2, 'Kwik Stop', '#29e7ff', 3); } });
GEN.market = ctx => storeLayout(ctx, { floor: 'wood', counterC: 0x8a5a36, extras: (c) => F.sign(c.kit, 0, c.H - 0.5, c.D - 0.24, 2, c.u.name, '#ffc145', 2.6) });
GEN.pharmacy = ctx => { storeLayout(ctx, { fridge: false, counterC: 0xffffff, item: 'bottle', extras: (c) => { F.sign(c.kit, 0, c.H - 0.45, c.D - 0.24, 2, '+ ' + c.u.name, '#3dff9e', 2.6); } }); counterAct(ctx.I, ctx.I.service.x, ctx.I.service.z, ctx.u.name, [['First aid kit', 25, G => { heal(G, 100); G.hud.note('Patched up. Health full.'); }], ['Painkillers', 8, G => { heal(G, 30); G.hud.note('+30 health'); }]]); };
GEN.smoke = ctx => storeLayout(ctx, { fridge: false, floor: 'wood', counterC: 0x2a1a12, item: 'bottle', extras: c => F.glassCase(c.kit.at(0, c.D * 0.55, 0), Math.min(2.4, c.W - 2), c.rng, 'goods') });
GEN.botanica = ctx => storeLayout(ctx, { fridge: false, floor: 'wood', counterC: 0x4a3324, item: 'bottle', extras: c => { for (let i = 0; i < 6; i++) F.tableLamp(c.kit.at(0, 0), -c.W / 2 + 0.6 + i * 0.4, 1.0, c.D - 0.3); F.sign(c.kit, 0, c.H - 0.5, c.D - 0.24, 2, c.u.name, '#b48cff', 2.4); } });
GEN.phone = ctx => storeLayout(ctx, { fridge: false, floor: 'concrete', counterC: 0xffffff, extras: c => { F.glassCase(c.kit.at(0, c.D * 0.5, 0), Math.min(2.4, c.W - 2), c.rng, 'goods'); F.sign(c.kit, 0, c.H - 0.5, c.D - 0.24, 2, c.u.name, '#29e7ff', 2.4); } });
GEN.pet = ctx => storeLayout(ctx, { fridge: false, floor: 'tile', extras: c => { for (let i = 0; i < 3; i++) { const x = -c.W / 2 + 1.0 + i * 1.0; c.kit.box('glass', x, 0.8, c.D - 0.5, 0.8, 0.5, 0.45, 0xffffff); c.kit.box('emit', x, 0.8, c.D - 0.5, 0.78, 0.02, 0.43, 0x9fe3ff); c.kit.box('vc', x, 0, c.D - 0.5, 0.82, 0.8, 0.47, 0x2f3a4a, true); } F.sign(c.kit, 0, c.H - 0.5, c.D - 0.24, 2, c.u.name, '#ffc145', 2.4); } });

// ---- clothing (Thread Haus, thrift, surf, sneakers)
function boutique(ctx, opt = {}) {
  const { kit, rng, W, D, H, dx, I } = ctx;
  kit.floor(opt.floor || 'wood', -W / 2, 0, W / 2, D, 0.02, opt.floorC || 0xffffff, 1.6);
  F.counter(kit.at(0, D - 1.3, 2), Math.min(2.4, W - 2), 0xf4f4f0, opt.counterC || 0x1b1c20); F.register(kit.at(0, D - 1.3, 2), 0.5, 0.1);
  staffAt(ctx, 0, D - 0.8, 2); serviceAt(ctx, 0, D - 2.0);
  // racks / tables down the middle, wall shelving on the sides
  const rows = Math.max(1, Math.floor((D - 4.2) / 1.8));
  for (let r = 0; r < rows; r++) { const z = 2.4 + r * 1.8; for (const x of [-W * 0.22, W * 0.22]) { if (!clearOfDoor(ctx, x, 1.3) && z < 3) continue; if (opt.racks !== false && (r + (x > 0 ? 1 : 0)) % 2 === 0) F.rack(kit.at(x, z, 0), Math.min(1.5, W * 0.3), rng); else F.displayTable(kit.at(x, z, 0), Math.min(1.4, W * 0.28), 0.8, rng); spot(ctx, x + 0.9, z + 0.4, -Math.PI / 2); } }
  for (const s of [-1, 1]) { const T = kit.at(s * (W / 2 - 0.3), D / 2, s > 0 ? 3 : 1); if (opt.wall === 'shoe') F.wallShelves(T, D - 3, rng, 'shoe'); else if (opt.wall === 'surf') { for (let i = 0; i < Math.floor((D - 3) / 0.7); i++) F.surfboard(kit.at(s * (W / 2 - 0.25), 1.5 + i * 0.7, s > 0 ? 3 : 1), 0, 0, pick(PRODUCT)); } else F.rack(T, D - 3.2, rng); }
  F.mirror(kit.at(-W / 2 + 0.25, D - 0.9, 1)); F.plant(kit.at(0, 0), W / 2 - 0.5, 0.6, 1.2, rng);
  F.sign(kit, 0, H - 0.55, D - 0.24, 2, ctx.u.name, opt.signC || '#ff2a8a', 2.6);
  ceilingLights(ctx, 'pendant', 2.4); ctx.I.lightI = clamp(W * D * 0.9, 40, 140);
}
GEN.clothes = ctx => boutique(ctx, { signC: '#ff2a8a' });
GEN.thrift = ctx => boutique(ctx, { floor: 'concrete', signC: '#ffc145' });
GEN.surf = ctx => boutique(ctx, { wall: 'surf', signC: '#29e7ff' });
GEN.sneakers = ctx => boutique(ctx, { wall: 'shoe', racks: false, floor: 'concrete', signC: '#ff7a1a' });

// ---- eateries: café, diner, restaurant, and the small food counters
GEN.eatery = ctx => {
  const { kit, rng, W, D, H, dx, I, u } = ctx; const sub = u.sub || 'cafe';
  kit.floor(sub === 'diner' ? 'checker' : sub === 'restaurant' ? 'wood' : 'terrazzo', -W / 2, 0, W / 2, D, 0.02, 0xffffff, sub === 'diner' ? 1.2 : 1.6);
  const cl = Math.min(W - 2.4, 5);
  F.counter(kit.at(0, D - 1.6, 2), cl, sub === 'diner' ? 0xe8e8e8 : 0x2a2a2a, sub === 'diner' ? 0xe8402a : 0x8a5a36);
  F.espresso(kit.at(0, 0), -cl / 2 + 0.6, D - 1.6); F.pastryCase(kit.at(cl / 4, D - 1.6, 2), Math.min(1.6, cl / 2 - 0.2), rng); F.register(kit.at(0, D - 1.6, 2), -0.4, 0.1);
  F.barBack(kit.at(0, D - 0.45, 2), cl, rng);
  F.menuBoard(kit.at(0, D - 0.22, 2), Math.min(cl, 3), H - 1.95, 0x1d2b4a, MENU[sub] || MENU.cafe);
  staffAt(ctx, 0.6, D - 0.9, 2); serviceAt(ctx, 0, D - 2.4);
  if (sub === 'diner') { for (let i = 0; i < Math.floor((cl - 0.5) / 0.7); i++) F.stool(kit.at(0, 0), -cl / 2 + 0.5 + i * 0.7, D - 2.2, 0xe8402a, 0, 1, -cl / 2 + 0.5 + i * 0.7, D - 1.6);
    for (const s of [-1, 1]) { const x = s * (W / 2 - 0.85); for (let z = 1.2; z < D - 3.4; z += 2.1) { if (!clearOfDoor(ctx, x, 1.6) && z < 2.5) continue; F.booth(kit.at(x, z, 0), 1.5, 0xe8402a); F.booth(kit.at(x, z + 1.45, 2), 1.5, 0xe8402a); kit.box('gloss', x, 0.74, z + 0.72, 1.4, 0.04, 0.7, 0xf2efe8, true); kit.box('metal', x, 0, z + 0.72, 0.08, 0.74, 0.08, 0xaaaaaa); const T0 = kit.at(0, 0); for (const sx of [-0.38, 0.38]) { T0.seat(x + sx, z + 0.08, 0, 1, x, z + 0.72); T0.seat(x + sx, z + 1.37, 0, -1, x, z + 0.72); } } } }
  else { const cols = Math.max(1, Math.floor((W - 1.2) / 2.7)), rows = Math.max(1, Math.floor((D - 3.8) / 2.6)), chairC = pick([0x1b1c20, 0x8a5a36, 0x2f5a4a, 0xd9cbb4, 0x7a3f4d]);
    for (let i = 0; i < cols; i++) for (let r = 0; r < rows; r++) { const x = -W / 2 + 1.2 + i * (W - 2.4) / Math.max(1, cols - 1 || 1), z = 1.6 + r * 2.6; if (!clearOfDoor(ctx, x, 1.4) && z < 2.6) continue; F.cafeTable(kit.at(0, 0), cols === 1 ? 0 : x, z, rng, sub === 'restaurant' ? 0xffffff : 0xf2efe8, sub === 'restaurant' ? 4 : 2, chairC); if (rng() < 0.5) spot(ctx, (cols === 1 ? 0 : x) + 0.62, z, -Math.PI / 2, true); if (sub === 'restaurant') kit.box('fabric', cols === 1 ? 0 : x, 0.76, z, 0.76, 0.005, 0.76, 0xffffff); } }
  F.plant(kit.at(0, 0), -W / 2 + 0.45, D - 2.6, 1.2, rng); F.plant(kit.at(0, 0), W / 2 - 0.45, 0.6, 1.0, rng);
  F.sign(kit, 0, H - 0.4, D - 0.24, 2, u.name, u.place?.c || '#ffc145', Math.min(3.2, cl));
  ceilingLights(ctx, sub === 'restaurant' ? 'pendant' : 'pendant2', 3.0); I.lightI = clamp(W * D * 0.7, 30, 120); I.lightC = 0xffd9a8;
};
function foodCounter(ctx, label, opts, color = '#ffc145', bakery = false) {
  const { kit, rng, W, D, H, I, u } = ctx;
  kit.floor(bakery ? 'checker' : 'tile', -W / 2, 0, W / 2, D, 0.02, 0xffffff, 1.0);
  const cl = Math.min(W - 1.6, 4.2);
  if (bakery) F.pastryCase(kit.at(0, D - 1.5, 2), cl, rng); else F.counter(kit.at(0, D - 1.5, 2), cl, 0xe8e4dc, 0x2f6a4a);
  F.register(kit.at(0, D - 1.5, 2), cl / 2 - 0.3, 0.1); F.barBack(kit.at(0, D - 0.45, 2), cl, rng); F.menuBoard(kit.at(0, D - 0.22, 2), Math.min(cl, 2.6), H - 1.95, 0x1b1c20, bakery ? MENU.bakery : MENU.food);
  staffAt(ctx, 0, D - 0.85, 2); serviceAt(ctx, 0, D - 2.3);
  // window bar with stools, a couple of tables
  for (let i = 0; i < Math.floor((W - 2) / 0.65); i++) { const x = -W / 2 + 0.8 + i * 0.65; if (!clearOfDoor(ctx, x, 0.6)) continue; F.stool(kit.at(0, 0), x, 0.85, pick([0xe8402a, 0xffc145, 0x2ad4c4]), 0, -1, x, 0.45); }
  kit.box('gloss', 0, 1.0, 0.45, W - 0.6, 0.04, 0.4, 0x8a5a36); spot(ctx, -W / 4, 0.9, Math.PI, false);
  if (D > 6) F.cafeTable(kit.at(0, 0), W / 4, D * 0.5, rng, 0xf2efe8, 2);
  F.sign(kit, 0, H - 0.45, D - 0.24, 2, u.name, color, Math.min(cl, 2.8));
  ceilingLights(ctx, 'pendant2', 2.8);
  counterAct(I, I.service.x, I.service.z, label, opts);
}
GEN.food = ctx => foodCounter(ctx, ctx.u.name, [['Plate to go', 7, G => { heal(G, 35); G.life?.eat(0.012); G.hud.note('+35 health'); }], ['Agua fresca', 3, G => { G.focus = 100; G.hud.note('Focus refilled.'); }]], '#ff7a1a');
GEN.bakery = ctx => foodCounter(ctx, ctx.u.name, [['Pastelito', 3, G => { heal(G, 15); G.life?.eat(0.008); G.hud.note('+15 health'); }], ['Café con leche', 3, G => { G.focus = 100; G.hud.note('Focus refilled.'); }]], '#f6b6c8', true);

// ---- bars
GEN.bar = ctx => {
  const { kit, rng, W, D, H, dx, I, u } = ctx;
  kit.floor('wood', -W / 2, 0, W / 2, D, 0.02, 0x8a7a6a, 1.6);
  const side = dx > 0 ? -1 : 1, bxp = side * (W / 2 - 1.5), bl = D - 2.4;
  F.counter(kit.at(bxp, 1.0 + bl / 2, side > 0 ? 3 : 1), bl, 0x1b1c20, 0x2a1a12);
  F.barBack(kit.at(side * (W / 2 - 0.3), 1.0 + bl / 2, side > 0 ? 3 : 1), bl, rng);
  for (let z = 1.4; z < 1.0 + bl; z += 0.75) F.stool(kit.at(0, 0), bxp - side * 0.75, z, 0x1b1c20, side, 0, bxp, z);
  staffAt(ctx, side * (W / 2 - 0.9), 1.0 + bl / 2, side > 0 ? 3 : 1); serviceAt(ctx, bxp - side * 0.9, 1.0 + bl / 2);
  for (let z = 1.6; z < D - 1.5; z += 2.0) { const x = -side * (W / 2 - 0.85); F.booth(kit.at(x, z, 0), 1.4, 0x6a1a2a); F.booth(kit.at(x, z + 1.35, 2), 1.4, 0x6a1a2a); kit.box('gloss', x, 0.74, z + 0.67, 1.3, 0.04, 0.65, 0x1b1c20, true); F.tableLamp(kit.at(0, 0), x, 0.78, z + 0.67); const T0 = kit.at(0, 0); for (const sx of [-0.35, 0.35]) { T0.seat(x + sx, z + 0.08, 0, 1, x, z + 0.67); T0.seat(x + sx, z + 1.27, 0, -1, x, z + 0.67); } }
  for (const s of [-1, 1]) kit.box('emit', s * (W / 2 - 0.2), H - 0.25, D / 2, 0.04, 0.04, D - 1, s > 0 ? 0xff2a8a : 0x29e7ff);
  F.sign(kit, 0, H - 0.6, D - 0.24, 2, u.name, '#ff2a8a', 2.6);
  for (let z = 1.5; z < D; z += 2.2) F.pendant(kit.at(0, 0), 0, z, H - 0.9, 0xff9a5a);
  counterAct(I, I.service.x, I.service.z, u.name, [['Mojito', 9, G => { G.focus = 100; G.hud.note('Focus refilled.'); }], ['Round for the bar', 40, G => { G.hud.note('The whole bar cheers your name.'); if (G.duo) G.duo.change?.(1, 'Bought a round'); }]]);
  I.lightI = clamp(W * D * 0.35, 15, 60); I.lightC = 0xff9a5a;
};

// Club Velvet: the bar layout plus a lit dance floor and purple wash
GEN.club = ctx => {
  GEN.bar(ctx); const { kit, W, D, I } = ctx, half = W / 2 - 2.7, cols = [0xc04bff, 0xff2a8a, 0x29e7ff, 0x6a2aff];
  if (half > 0.6) for (let x = -half + 0.45, i = 0; x <= half - 0.4; x += 0.9, i++) for (let z = 2.2, j = 0; z < D - 2.2; z += 0.9, j++) kit.box('emit', x, 0.025, z, 0.84, 0.012, 0.84, cols[(i + j * 3) % cols.length]);
  I.lightC = 0xb35cff;
};

// ---- services: laundromat, salon, barber, tattoo, yoga
GEN.laundry = ctx => {
  const { kit, rng, W, D, H, I, u } = ctx;
  kit.floor('checker', -W / 2, 0, W / 2, D, 0.02, 0xffffff, 1.0);
  for (const s of [-1, 1]) for (let z = 1.4; z < D - 1.2; z += 0.74) F.washer(kit.at(s * (W / 2 - 0.5), z, s > 0 ? 3 : 1), s > 0);
  kit.box('vc', 0, 0, D * 0.55, Math.min(2.4, W - 3), 0.9, 0.9, 0xf4f4f0, true); for (let i = 0; i < 4; i++) kit.box('fabric', -0.6 + i * 0.4, 0.9, D * 0.55, 0.32, 0.08, 0.4, pick(PRODUCT));
  { const n = Math.min(4, Math.floor((W - 3) / 0.56)), cx = ctx.dx > 0 ? -W / 2 + 1.0 + n * 0.28 : W / 2 - 1.0 - n * 0.28; F.chairsRow(kit.at(cx, D * 0.32, 0), n, 0xffc145); }
  F.counter(kit.at(0, D - 0.6, 2), Math.min(2, W - 3), 0xf4f4f0, 0x2ad4c4); staffAt(ctx, 0, D - 0.25, 2); serviceAt(ctx, 0, D - 1.3); spot(ctx, -0.6, D * 0.55 - 0.7, 0);
  F.vending(kit.at(-W / 2 + 0.6, D - 0.45, 2), 0x2ad4c4);
  F.sign(kit, 0, H - 0.5, D - 0.24, 2, u.name, '#29e7ff', 2.4); ceilingLights(ctx, 'panel', 2.2); I.lightC = 0xf4f8ff;
};
function stations(ctx, kind) {
  const { kit, rng, W, D, H, dx, I, u } = ctx;
  kit.floor(kind === 'tattoo' ? 'concrete' : 'checker', -W / 2, 0, W / 2, D, 0.02, kind === 'salon' ? 0xffd8e8 : 0xffffff, kind === 'tattoo' ? 2 : 1);
  const side = dx > 0 ? -1 : 1; const col = kind === 'salon' ? 0xff4f8b : kind === 'tattoo' ? 0x1b1c20 : 0x8a1a1a;
  for (let z = 1.8; z < D - 1.4; z += 1.4) { F.salonStation(kit.at(side * (W / 2 - 0.3), z, side > 0 ? 3 : 1), col); }
  F.chairsRow(kit.at(-side * (W / 2 - 0.4), 2.2, side > 0 ? 1 : 3), 3, col);
  F.counter(kit.at(-side * (W / 2 - 1.2), D - 1.0, 2), 1.4, 0xffffff, col); serviceAt(ctx, -side * (W / 2 - 1.2), D - 1.9); staffAt(ctx, side * (W / 2 - 1.3), 2.5, side > 0 ? 3 : 1); spot(ctx, side * (W / 2 - 0.3 - 0.6), 3.2, side > 0 ? -Math.PI / 2 : Math.PI / 2, true);
  if (kind === 'barber') { kit.cyl('vc', -side * (W / 2 - 0.15), 1.2, 0.3, 0.08, 0.08, 0.9, 0xffffff, 12); kit.cyl('emit', -side * (W / 2 - 0.15), 1.3, 0.3, 0.07, 0.07, 0.7, 0xff3a3a, 12); }
  if (kind === 'tattoo') for (let i = 0; i < 6; i++) { const z = 1.5 + i * 0.8; kit.box('vc', -side * (W / 2 - 0.2), 1.3, z, 0.02, 0.6, 0.6, 0x111111); kit.box('emit', -side * (W / 2 - 0.22), 1.33, z, 0.005, 0.54, 0.54, pick([0xff4f8b, 0x29e7ff, 0xffc145, 0x3dff9e])); }
  F.plant(kit.at(0, 0), -side * (W / 2 - 0.45), D - 0.5, 1.1, rng);
  F.sign(kit, 0, H - 0.5, D - 0.24, 2, u.name, kind === 'salon' ? '#ff4f8b' : '#ffffff', 2.4); ceilingLights(ctx, 'pendant2', 2.0);
  const opts = kind === 'tattoo' ? [['Small tattoo', 120, G => G.hud.note('Fresh ink. It stings.')]] : [['Fresh cut', kind === 'salon' ? 35 : 20, G => G.hud.note('Looking sharp.')]];
  I.acts.push({ x: -side * (W / 2 - 1.2), z: D - 1.9, r: 1.3, fn: (G, uu, K) => { if (K.has('Digit4')) buy(G, opts[0][1], () => opts[0][2](G)); return `<b>${u.name}</b><br><b>4</b> ${opts[0][0]} $${opts[0][1]}`; } });
}
GEN.salon = ctx => stations(ctx, 'salon'); GEN.barber = ctx => stations(ctx, 'barber'); GEN.tattoo = ctx => stations(ctx, 'tattoo');
GEN.yoga = ctx => {
  const { kit, rng, W, D, H, I, u } = ctx;
  kit.floor('wood', -W / 2, 0, W / 2, D, 0.02, 0xd8c0a0, 1.6);
  F.mirror(kit.at(0, D - 0.22, 2), W - 1, 2.2);
  for (let x = -W / 2 + 1.1; x < W / 2 - 0.8; x += 1.0) for (let z = 2.2; z < D - 1.4; z += 2.2) { F.yogaMat(kit.at(0, 0), x, z, pick([0x7fd36b, 0xb48cff, 0x2ad4c4, 0xff9a3c])); if (rng() < 0.3) spot(ctx, x, z, Math.PI, true); }
  for (let i = 0; i < 3; i++) F.plant(kit.at(0, 0), -W / 2 + 0.4, 1.2 + i * 1.6, 1.3, rng);
  F.counter(kit.at(W / 2 - 1.0, 1.3, 3), 1.2, 0xf4efe6, 0xd8c0a0); staffAt(ctx, W / 2 - 0.4, 1.3, 3);
  F.sign(kit, 0, H - 0.4, D - 0.24, 2, u.name, '#9fe3d8', 2.2); ceilingLights(ctx, 'pendant2', 2.6); I.lightC = 0xfff1d8;
  I.acts.push({ x: 0, z: D / 2, r: 1.6, fn: (G, uu, K) => { if (K.has('KeyE')) { buy(G, 15, () => { G.hud.fade(true); setTimeout(() => { G.focus = 100; heal(G, 25); G.hud.fade(false); G.hud.note('Namaste. Focus refilled, +25 health.'); }, 700); }); } return `<b>${u.name}</b><br>Press <b>E</b> for a drop-in class $15`; } });
};

// ---- specialty retail
function specialty(ctx, fill, color) {
  const { kit, rng, W, D, H, dx, I, u } = ctx;
  kit.floor(pick(['wood', 'concrete', 'terrazzo']), -W / 2, 0, W / 2, D, 0.02, 0xffffff, 1.6);
  F.counter(kit.at(0, D - 1.2, 2), Math.min(2.2, W - 2), 0x222222, 0x4a3324); F.register(kit.at(0, D - 1.2, 2), 0.5, 0.1);
  staffAt(ctx, 0, D - 0.7, 2); serviceAt(ctx, 0, D - 1.9);
  fill(ctx);
  F.sign(kit, 0, H - 0.5, D - 0.24, 2, u.name, color, 2.4); ceilingLights(ctx, 'pendant2', 2.2);
}
GEN.records = ctx => specialty(ctx, c => { for (let z = 2; z < c.D - 2.4; z += 1.4) for (const x of [-c.W * 0.22, c.W * 0.22]) { if (!clearOfDoor(c, x, 1.4) && z < 3) continue; F.recordBin(c.kit.at(x, z, 0), Math.min(1.6, c.W * 0.3), c.rng); spot(c, x, z - 0.6, 0); } for (const s of [-1, 1]) F.wallShelves(c.kit.at(s * (c.W / 2 - 0.2), c.D / 2, s > 0 ? 3 : 1), c.D - 3, c.rng, 'box'); }, '#b48cff');
GEN.books = ctx => specialty(ctx, c => { for (const s of [-1, 1]) for (let z = 1.2; z < c.D - 2.2; z += 1.25) F.bookcase(c.kit.at(s * (c.W / 2 - 0.2), z, s > 0 ? 3 : 1), 1.2, 2.1, c.rng); F.displayTable(c.kit.at(0, c.D * 0.45, 0), 1.4, 0.9, c.rng, 0x8a5a36); F.armchair(c.kit.at(c.W / 4, c.D * 0.7, 3), 0x7a3f4d); spot(c, c.W / 4, c.D * 0.7, -Math.PI / 2, true); }, '#ffd27a');
GEN.jewelry = ctx => specialty(ctx, c => { F.glassCase(c.kit.at(-c.W / 2 + 0.6, c.D / 2, 1), c.D - 3, c.rng); F.glassCase(c.kit.at(c.W / 2 - 0.6, c.D / 2, 3), c.D - 3, c.rng); F.glassCase(c.kit.at(0, c.D * 0.45, 0), Math.min(2, c.W - 3), c.rng); spot(c, 0, c.D * 0.45 - 0.7, 0); }, '#ffd34a');
GEN.pawn = ctx => specialty(ctx, c => { F.glassCase(c.kit.at(-c.W / 2 + 0.6, c.D / 2, 1), c.D - 3, c.rng, 'goods'); for (let i = 0; i < Math.floor((c.D - 3) / 0.6); i++) { const z = 1.4 + i * 0.6; c.kit.box('vc', c.W / 2 - 0.15, 1.0, z, 0.08, 0.9, 0.35, pick([0x8a5a1a, 0x1b1c20, 0xe8402a])); c.kit.box('vc', c.W / 2 - 0.15, 1.9, z, 0.04, 0.4, 0.06, 0x1b1c20); } F.tv(c.kit.at(0, c.D * 0.5, 0), 1.1); spot(c, c.W / 4, c.D * 0.5, 0); }, '#ffc145');
GEN.bike = ctx => specialty(ctx, c => { for (let z = 1.8; z < c.D - 2.4; z += 0.6) F.bike(c.kit.at(0, 0, 0), c.W / 2 - 1.2, z, pick(PRODUCT)); for (let z = 1.8; z < c.D - 2.4; z += 0.6) F.bike(c.kit.at(0, 0, 0), -c.W / 2 + 1.2, z, pick(PRODUCT)); c.kit.box('metal', 0, 0, c.D - 2.4, 1.8, 0.9, 0.7, 0x5a5f66, true); spot(c, 0, c.D - 3.2, 0); }, '#3dff9e');
GEN.flowers = ctx => specialty(ctx, c => { for (let i = 0; i < 14; i++) F.bucket(c.kit.at(0, 0), -c.W / 2 + 0.5 + (i % 7) * ((c.W - 1) / 7), i < 7 ? 1.2 : c.D * 0.5, c.rng); F.fridgeWall(c.kit.at(-c.W / 2 + 0.45, c.D * 0.7, 1), 1.6, c.rng); }, '#ff4f8b');
GEN.retail = ctx => specialty(ctx, c => { for (const s of [-1, 1]) F.wallShelves(c.kit.at(s * (c.W / 2 - 0.2), c.D / 2, s > 0 ? 3 : 1), c.D - 3, c.rng); F.displayTable(c.kit.at(0, c.D * 0.45, 0), 1.4, 0.9, c.rng); spot(c, 0.9, c.D * 0.45, -Math.PI / 2); }, '#29e7ff');
// Solana Arms: gun racks on both walls, a glass case, and a counter that sells ammo, armour and the SMG holster
GEN.guns = ctx => {
  specialty(ctx, c => {
    for (const s of [-1, 1]) for (let z = 1.6; z < c.D - 2.6; z += 0.55) { const x = s * (c.W / 2 - 0.12); c.kit.box('metal', x, 1.15, z, 0.06, 0.08, 0.5, 0x1b1c20); c.kit.box('vc', x, 1.12, z - 0.18, 0.05, 0.1, 0.12, 0x5a3a22); c.kit.box('metal', x, 1.62, z, 0.06, 0.07, 0.42, 0x23252b); }
    F.glassCase(c.kit.at(0, c.D * 0.45, 0), Math.min(2, c.W - 3), c.rng, 'goods'); spot(c, 0, c.D * 0.45 - 0.7, 0);
  }, '#ff5a5a');
  const I = ctx.I;
  counterAct(I, I.service.x, I.service.z, 'Solana Arms', [
    ['Pistol ammo ×36', 90, G => { G.ammo.pistol = (G.ammo.pistol || 0) + 36; G.hud.note('+36 pistol rounds.'); }],
    ['SMG ammo ×120', 240, G => { G.ammo.smg = (G.ammo.smg || 0) + 120; G.hud.note('+120 SMG rounds.'); }],
    ['Body armour', 450, G => { G.playerChar().armor = 100; G.hud.note('Armour on. It takes the first hits for you.'); }],
    ['SMG holster', 2500, G => { G.save.carry = { ...(G.save.carry || {}), smg: true }; G.persist?.(); G.hud.note('Holster fitted: you can carry the SMG on foot now (key 3).'); }],
  ]);
};
// flower shop: buy a bouquet for your partner (+trust)
const _flowers = GEN.flowers; GEN.flowers = ctx => { _flowers(ctx); counterAct(ctx.I, ctx.I.service.x, ctx.I.service.z, ctx.u.name, [['Bouquet for your partner', 18, G => { G.hud.note('They\'ll love these.'); G.duo?.change?.(2, 'Flowers'); }], ['Bouquet to carry (gift)', 15, G => { if (G.hands?.add('flowers')) G.hud.note('Flowers in hand. Talk to someone (G) and press 9 to give them.'); }]]); };

// ---- landmarks
GEN.mall = ctx => {
  const { kit, rng, W, D, H, dx, I } = ctx;
  kit.floor('terrazzo', -W / 2, 0, W / 2, D, 0.02, 0xffffff, 3);
  // storefronts along the side walls and the back
  const NAMES = ['Lumière', 'Coral & Co', 'Kinetic', 'Palm Atelier', 'Solstice', 'Nº 9', 'Velour', 'Tidal', 'Azul Optics', 'Gilded', 'Pixel Arcade', 'Bloom'];
  let ni = 0;
  const store = (x, z, rq, w) => { const T = kit.at(x, z, rq); T.box('vc', 0, 0, -1.6, w, H * 0.55, 3.2, pick(PAINTS)); T.box('emit', 0, 0.03, -1.6, w - 0.4, 0.02, 3.0, 0xfff6e6); T.box('glass', 0, 0, 0, w - 0.3, H * 0.45, 0.04, 0xffffff, true); T.box('metal', 0, H * 0.45, 0, w, 0.25, 0.1, 0x1b1c20); F.rack(kit.at(...T.pt(-w * 0.2, -1.4), rq), w * 0.35, rng); F.displayTable(kit.at(...T.pt(w * 0.2, -1.2), rq), 1.0, 0.7, rng); const [sx, sz] = T.pt(0, 0.08); F.sign(kit, sx, H * 0.45 + 0.6, sz, rq, NAMES[ni++ % NAMES.length], pick(['#ff4f8b', '#29e7ff', '#ffc145', '#b48cff', '#3dff9e']), Math.min(3, w - 0.6)); };
  const sw = 7.5;
  for (let z = 3.5; z + sw / 2 < D - 4; z += sw) { store(-W / 2 + 3.3, z + sw / 2, 1, sw - 0.4); store(W / 2 - 3.3, z + sw / 2, 3, sw - 0.4); }
  for (let x = -W / 2 + 4 + sw / 2; x + sw / 2 < W / 2 - 4; x += sw) store(x, D - 3.3, 2, sw - 0.4);
  // fountain
  const T = kit.at(0, D * 0.5); T.cyl('terrazzo', 0, 0, 0, 3.2, 3.3, 0.55, 0xe9e2d4, 28, true); T.cyl('emit', 0, 0.5, 0, 3.0, 3.0, 0.03, 0x4ac8e8, 28); T.cyl('terrazzo', 0, 0, 0, 0.6, 0.8, 1.6, 0xe9e2d4, 16); T.cyl('emit', 0, 1.6, 0, 0.15, 0.4, 1.2, 0xbfefff, 12);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; F.palm(kit.at(0, 0), Math.cos(a) * 6.5, D * 0.5 + Math.sin(a) * 6.5, 4.5); }
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; const bx = Math.cos(a) * 4.6, bz = D * 0.5 + Math.sin(a) * 4.6; kit.box('wood', bx, 0.42, bz, Math.abs(Math.cos(a)) > 0.7 ? 0.5 : 1.8, 0.08, Math.abs(Math.cos(a)) > 0.7 ? 1.8 : 0.5, 0xffffff, true); spot(ctx, bx, bz, Math.atan2(-bx, D * 0.5 - bz), true); }
  // escalators to a mezzanine balcony (scenery)
  { const rise = H * 0.55, run = 7, ang = Math.atan2(rise, run), len = Math.hypot(rise, run);
    const slope = (key, w, h, d, x, yOff, hex) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, yOff, 0); g.rotateX(-ang); g.translate(x, rise / 2, D * 0.25); kit.push(key, g, hex); };
    for (const s of [-1, 1]) { const ex = s * 4.5;
      slope('vc', 1.3, 0.5, len, ex, -0.3, 0x2a2e33); slope('metal', 1.0, 0.04, len, ex, 0.0, 0x9aa0a6);
      for (const e of [-0.6, 0.6]) { slope('glass', 0.03, 0.9, len, ex + e, 0.45, 0xffffff); slope('vc', 0.07, 0.06, len, ex + e, 0.92, 0x111111); }
      kit.box('metal', ex, 0, D * 0.25 - run / 2 - 0.6, 1.3, 0.04, 1.2, 0x9aa0a6); }
    // mezzanine gallery across the back with a glass balustrade
    kit.box('vc', 0, rise - 0.3, D * 0.25 + run / 2 + 1.0, W - 8, 0.3, 2.4, 0xf4f4f0); kit.box('glass', 0, rise, D * 0.25 + run / 2 - 0.2, W - 8, 1.0, 0.04, 0xffffff); kit.box('metal', 0, rise + 1.0, D * 0.25 + run / 2 - 0.2, W - 8, 0.05, 0.08, 0x9aa0a6); }
  kit.box('vc', 0, H * 0.55, D - 1, W - 2, 0.3, 2, 0xf4f4f0); kit.box('glass', 0, H * 0.55 + 0.3, D - 2, W - 2, 1.0, 0.04, 0xffffff);
  // skylight
  kit.box('emit', 0, H - 0.04, D * 0.5, W * 0.4, 0.02, D * 0.5, 0xeaf6ff);
  // kiosk where the Galleria wardrobe lives
  F.counter(kit.at(0, D * 0.5 - 6.5, 2), 2.4, 0xffffff, 0xff4f8b); staffAt(ctx, 0, D * 0.5 - 6.0, 2); serviceAt(ctx, 0, D * 0.5 - 7.4);
  for (let i = 0; i < 6; i++) spot(ctx, (rng() - 0.5) * W * 0.6, 5 + rng() * (D - 12), rng() * 6);
  ceilingLights(ctx, 'panel', 6); I.lightI = 200; I.lightD = Math.max(W, D) * 1.2; I.lightC = 0xfff6ea;
};
GEN.hospital = ctx => {
  const { kit, rng, W, D, H, dx, I } = ctx;
  kit.floor('terrazzo', -W / 2, 0, W / 2, D, 0.02, 0xf2f6f8, 2.5);
  F.counter(kit.at(0, D * 0.55, 2), Math.min(5, W - 6), 0xffffff, 0x2ad4c4); F.desk(kit.at(-1.0, D * 0.55 + 0.6, 2)); F.desk(kit.at(1.0, D * 0.55 + 0.6, 2));
  staffAt(ctx, 0, D * 0.55 + 0.7, 2); serviceAt(ctx, 0, D * 0.55 - 0.9);
  for (const s of [-1, 1]) for (let z = 3; z < D * 0.45; z += 1.4) { F.chairsRow(kit.at(s * (W / 2 - 3), z, 0), 5, 0x2f6a8a); spot(ctx, s * (W / 2 - 3) + 0.3, z - 0.05, 0, true); }
  for (let i = 0; i < 3; i++) { const x = -3 + i * 3; kit.box('metal', x, 0, D - 0.22, 1.6, 2.4, 0.05, 0xb8bec4); kit.box('vc', x, 0, D - 0.25, 0.02, 2.4, 0.02, 0x666666); kit.box('emit', x, 2.6, D - 0.25, 0.4, 0.15, 0.01, 0xff3a3a); }
  F.vending(kit.at(W / 2 - 0.6, D - 0.5, 2), 0x2a6ad4); F.plant(kit.at(0, 0), -W / 2 + 0.6, D - 0.6, 1.4, rng); F.plant(kit.at(0, 0), W / 2 - 0.6, 1.0, 1.4, rng);
  F.sign(kit, 0, H - 0.5, D - 0.24, 2, 'Solana General', '#ffffff', 3.2); F.sign(kit, -W / 2 + 0.2, 2.6, D * 0.7, 1, 'EMERGENCY', '#ff3a3a', 2.4);
  ceilingLights(ctx, 'panel', 3); I.lightC = 0xf4f8ff; I.lightI = 160;
  counterAct(I, I.service.x, I.service.z, 'Solana General · Front desk', [['Treatment', 60, G => { G.hud.fade(true); setTimeout(() => { heal(G, 100); G.hud.fade(false); G.hud.note('Treated and discharged. Health full.'); }, 700); }]]);
};
GEN.police = ctx => {
  const { kit, rng, W, D, H, I } = ctx;
  kit.floor('tile', -W / 2, 0, W / 2, D, 0.02, 0xc8ccd0, 1.2);
  F.counter(kit.at(0, D * 0.5, 2), Math.min(6, W - 4), 0x2a2e33, 0x1d2b4a); kit.box('glass', 0, 1.05, D * 0.5 + 0.2, Math.min(6, W - 4), 1.2, 0.03, 0xffffff, true);
  F.desk(kit.at(-1.4, D * 0.5 + 1.2, 2)); F.desk(kit.at(1.4, D * 0.5 + 1.2, 2)); staffAt(ctx, 0, D * 0.5 + 0.8, 2);
  for (const s of [-1, 1]) { F.chairsRow(kit.at(s * (W / 2 - 0.5), D * 0.3, s > 0 ? 3 : 1), 5, 0x1d2b4a); spot(ctx, s * (W / 2 - 0.55), D * 0.3, s > 0 ? -Math.PI / 2 : Math.PI / 2, true); }
  for (let i = 0; i < 5; i++) { const x = -W / 2 + 1.2 + i * 0.8; kit.box('vc', x, 1.4, 0.2, 0.55, 0.75, 0.02, 0xf2efe8); kit.box('vc', x, 1.75, 0.18, 0.4, 0.3, 0.005, 0x777777); }
  for (const s of [-1, 1]) { kit.cyl('metal', s * 2, 0, D - 0.5, 0.02, 0.02, 2.4, 0xcccccc, 6); kit.box('fabric', s * 2 + 0.35, 1.6, D - 0.5, 0.7, 0.5, 0.01, s > 0 ? 0x1d3a8a : 0xf2f2ee); }
  F.sign(kit, 0, H - 0.5, D - 0.24, 2, 'Solana PD', '#4d8bff', 2.8); ceilingLights(ctx, 'panel', 2.6); I.lightC = 0xf4f8ff;
  I.acts.push({ x: 0, z: D * 0.5 - 0.9, r: 1.6, fn: G => G.wanted.level ? '<b>Solana PD</b><br>The desk sergeant is staring at you.' : '<b>Solana PD · Front desk</b><br>"Take a number."' });
};
GEN.safe = ctx => {
  // the safehouse: a lived-in apartment with the bed you save at
  const { kit, rng, W, D, H, dx, I, u } = ctx;
  kit.floor('wood', -W / 2, 0, W / 2, D, 0.02, 0xffffff, 1.6);
  const side = dx > 0 ? -1 : 1;
  F.bed(kit.at(side * (W / 2 - 1.3), D - 1.15, 2), 1.6, u.name.includes('Frida') ? 0xff4f8b : 0x2f5a7a); F.nightstand(kit.at(side * (W / 2 - 0.35), D - 0.35, 2)); F.tableLamp(kit.at(0, 0), side * (W / 2 - 0.35), 0.55, D - 0.35);
  serviceAt(ctx, side * (W / 2 - 1.3), D - 2.6);
  F.sofa(kit.at(-side * (W / 2 - 0.6), D * 0.45, side > 0 ? 1 : 3), 2.2, pick(FABRICS)); F.coffeeTable(kit.at(-side * (W / 2 - 1.7), D * 0.45, 1)); F.tv(kit.at(-side * (W / 2 - 3.2), D * 0.45, side > 0 ? 3 : 1), 1.3);
  F.rug(kit.at(-side * (W / 2 - 1.8), D * 0.45), 0, 0, 2.4, 2.6, 0xc9a27a);
  F.kitchen(kit.at(side * (W / 2 - 0.31), 2.2, side > 0 ? 3 : 1), Math.min(3.2, D * 0.4), rng);
  F.diningSet(kit.at(side * (W / 2 - 1.8), 2.2), 2, true);
  F.bookcase(kit.at(-side * (W / 2 - 0.2), D - 1, side > 0 ? 1 : 3), 1.2, 2.0, rng); F.plant(kit.at(0, 0), -side * (W / 2 - 0.4), 0.6, 1.2, rng);
  F.desk(kit.at(0, D - 0.4, 2));
  // photos on the wall
  for (let i = 0; i < 4; i++) { kit.box('vc', -1.2 + i * 0.8, 1.5, D - 0.22, 0.5, 0.36, 0.02, 0x1b1c20); kit.box('emit', -1.2 + i * 0.8, 1.53, D - 0.235, 0.42, 0.28, 0.003, pick([0xd9a07a, 0x7ab0d9, 0xd9c47a, 0x9ad97a])); }
  ceilingLightsHouse(ctx, D * 0.5); I.lightI = clamp(W * D * 0.4, 25, 70); I.lightC = 0xffdcb0;
};
