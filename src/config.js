// Shared constants and helpers for CARAVAGGIO (Solana City, state of Palmira)
export const S = 90;            // block spacing (road center to road center)
export const N = 17;            // roads per axis
export const ORIGIN = -720;     // first road coordinate
export const ROAD_HALF = 6;     // asphalt half width
export const WALK_HALF = 10;    // road corridor half width incl. sidewalk
export const LANE = 3;          // lane offset from road centre
export const CITY_MIN = ORIGIN, CITY_MAX = ORIGIN + (N - 1) * S; // -720 .. 720
export const BEACH_X = 732, SEA_X = 840, SWAMP_X = -790;

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randi = (a, b) => Math.floor(rand(a, b + 1));
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
export const roadCoord = i => ORIGIN + i * S;
export const nearestRoadIndex = v => clamp(Math.round((v - ORIGIN) / S), 0, N - 1);
export const wrapAngle = a => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

// deterministic hash RNG
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// district for a block (bi, bj in 0..15)
export const D = { DECO: 0, DOWNTOWN: 1, MIDTOWN: 2, RESIDENTIAL: 3, PORT: 4, PARK: 5 };
export function districtOf(bi, bj) {
  if (bi < 0 || bj < 0 || bi > 15 || bj > 15) return -1;
  if ((bi === 8 && bj === 13) || (bi === 3 && bj === 6) || (bi === 11 && bj === 2)) return D.PARK;
  if (bi >= 13) return D.DECO;
  if (bi >= 5 && bi <= 10 && bj >= 4 && bj <= 10) return D.DOWNTOWN;
  if (bi <= 2) return D.PORT;
  if ((bi + bj * 3) % 5 === 0 || bj >= 12 || bj <= 1) return D.RESIDENTIAL;
  return D.MIDTOWN;
}
export function districtName(x, z) {
  if (x > BEACH_X) return 'Solana Beach';
  if (x < SWAMP_X + 20) return 'Grassmarsh';
  if (z < CITY_MIN - 20 || z > CITY_MAX + 20 || x < CITY_MIN - 20) return 'Palmira Outskirts';
  const bi = Math.floor((x - ORIGIN) / S), bj = Math.floor((z - ORIGIN) / S);
  const d = districtOf(clamp(bi, 0, 15), clamp(bj, 0, 15));
  return ['Ocean Drive', 'Downtown Solana', 'Midtown', bj > 8 ? 'Coral Gardens' : 'Palm Heights', 'Little Port', 'Bayfront Park'][d] || 'Solana City';
}

export const PASTELS = [0xf6b6c8, 0xfcd5a5, 0x9fe3d8, 0xc3b6f2, 0xfff0b8, 0xffffff, 0xf7c9e3, 0xa8d8f0, 0xf9e2c8, 0xb8f0c8];
export const NEON = [0xff2a8a, 0x29e7ff, 0xb44dff, 0xff7a1a, 0x3dff9e];
