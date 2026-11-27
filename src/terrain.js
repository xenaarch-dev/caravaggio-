import * as THREE from 'three';
import { SEA_X, clamp } from './config.js';

// Height field for coastline, seabed and the Palmira Keys islands.
export const WATER_Y = -0.45;
export const ISLANDS = [
  { x: 1250, z: 0, rx: 175, rz: 135, name: 'Palmira Key' },
  { x: 1255, z: 345, rx: 95, rz: 75, name: 'Isla Dorado' },
  { x: 985, z: 480, rx: 48, rz: 40, name: 'Pelican Isle' },
  { x: 1580, z: 470, rx: 120, rz: 75, name: 'Coconut Key' },
  { x: 1330, z: -440, rx: 95, rz: 62, name: 'Star Cay' },
];
export const CAUSEWAY = { x0: 724, x1: 1082, z: 0, half: 8 };          // Ocean Drive (z=0) -> Palmira Key
export const BRIDGE2 = { x: 1255, z0: 126, z1: 276, half: 7 };          // Palmira Key -> Isla Dorado
// A natural coastline instead of a ruler-straight one: the east beach swings in and out in bays and sandy points,
// and the city is a peninsula with its own north and south shores. Ocean Drive, the beach huts and the causeway stay put.
export function coastX(z) { return clamp(SEA_X + 48 * Math.sin(z / 205 + 0.7) + 26 * Math.sin(z / 93 + 2.1) + 12 * Math.sin(z / 37 + 0.4), 835, 975); }
export function coastZ(x, north) { return 905 + 50 * Math.sin(x / 190 + (north ? 0.3 : 2.2)) + 28 * Math.sin(x / 83 + (north ? 1.7 : 0.6)) + 12 * Math.sin(x / 31 + (north ? 0.2 : 1.1)); }
const shore = d => (d <= 0 ? 0 : d < 85 ? -d / 85 * 3.2 : -3.2 - Math.min(5, (d - 85) * 0.02)); // beach slope into the sea

function islandH(x, z) {
  let h = -9;
  for (const I of ISLANDS) {
    const d = Math.sqrt(((x - I.x) / I.rx) ** 2 + ((z - I.z) / I.rz) ** 2);
    const v = d < 0.86 ? 0 : d < 1.12 ? -(d - 0.86) / 0.26 * 3.45 : -3.45 - (d - 1.12) * 6;
    h = Math.max(h, v);
  }
  return h;
}
export function heightAt(x, z) {
  let h = shore(x - (coastX(z) - 40));
  if (z > 760) h = Math.min(h, shore(z - (coastZ(x, true) - 40))); else if (z < -760) h = Math.min(h, shore(-z - (coastZ(x, false) - 40)));
  if (x > 980) h = Math.max(h, islandH(x, z));
  return h;
}
export const isWater = (x, z) => heightAt(x, z) < WATER_Y - 0.05;
export const waterDepth = (x, z) => WATER_Y - heightAt(x, z);
export const DECKS = [
  { x0: CAUSEWAY.x0, x1: CAUSEWAY.x1, z0: -CAUSEWAY.half, z1: CAUSEWAY.half },
  { x0: BRIDGE2.x - BRIDGE2.half, x1: BRIDGE2.x + BRIDGE2.half, z0: BRIDGE2.z0, z1: BRIDGE2.z1 },
  { x0: 1396, x1: 1470, z0: -3, z1: 3, pier: true },
  { x0: 1418, x1: 1421, z0: -40, z1: 40, pier: true }, { x0: 1448, x1: 1451, z0: -40, z1: 40, pier: true },
];
export function onDeck(x, z) { for (const d of DECKS) if (x >= d.x0 && x <= d.x1 && z >= d.z0 && z <= d.z1) return true; return false; }
// surface the player stands on (deck counts as land)
export function groundAt(x, z) { return onDeck(x, z) ? 0 : Math.min(0, heightAt(x, z)); }
export function inIsland(x, z, i, k = 1) { const I = ISLANDS[i]; return ((x - I.x) / I.rx) ** 2 + ((z - I.z) / I.rz) ** 2 < k * k; }

// non-uniform grid: dense around coast and islands, sparse elsewhere
export function terrainGeometry() {
  const axis = (a, b, segs) => { const out = []; for (const [s, e, step] of segs) for (let v = s; v < e; v += step) out.push(v); out.push(b); return out; };
  const xs = axis(-3500, 4500, [[-3500, -800, 100], [-800, 600, 40], [600, 1600, 6], [1600, 4500, 100]]);
  const zs = axis(-3500, 3500, [[-3500, -1150, 100], [-1150, -720, 8], [-720, -260, 20], [-260, 520, 6], [520, 760, 20], [760, 1150, 8], [1150, 3500, 100]]);
  const pos = [], idx = [];
  for (let j = 0; j < zs.length; j++) for (let i = 0; i < xs.length; i++) pos.push(xs[i], heightAt(xs[i], zs[j]), zs[j]);
  const W = xs.length;
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
// depth texture for the water shader (x 700..1800, z -700..700)
export const DEPTH_BOUNDS = { x0: -800, x1: 1800, z0: -1300, z1: 1300 };
export function depthTexture() {
  const N = 1024, d = new Uint8Array(N * N * 4), B = DEPTH_BOUNDS;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = B.x0 + (i + 0.5) / N * (B.x1 - B.x0), z = B.z0 + (j + 0.5) / N * (B.z1 - B.z0);
    const dep = clamp((WATER_Y - heightAt(x, z)) / 6, 0, 1); d[(j * N + i) * 4] = Math.round(dep * 255); d[(j * N + i) * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
