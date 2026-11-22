import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { S, N, roadCoord, mulberry, NEON, PASTELS, BEACH_X, SEA_X } from './config.js';
import { WATER_Y, ISLANDS, CAUSEWAY, heightAt } from './terrain.js';
import { shared } from './world.js';

const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
function inst(scene, geo, mat, list, fn, shadow = true) {
  if (!list.length) return null;
  const m = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((it, i) => { fn(it, m4, i); m.setMatrixAt(i, m4); if (it.c !== undefined) m.setColorAt(i, new THREE.Color(it.c)); });
  m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m;
}
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// ---- original parody billboard art ----
const ADS = [
  { bg: ['#ff4f8b', '#ff9a3c'], title: 'GLIMPSE', sub: 'See everything. Post anything.', fg: '#fff', font: 'Bungee' },
  { bg: ['#0b1d3a', '#1f6feb'], title: 'MAKO GT', sub: 'Faster than your excuses.', fg: '#fff', font: 'Anton' },
  { bg: ['#29e7ff', '#1aa39a'], title: 'KWIK STOP', sub: 'Open 25 hours. Somehow.', fg: '#032', font: 'Monoton' },
  { bg: ['#2a1b4a', '#9b4dff'], title: 'SUNWAVE 98.7', sub: 'The sound of a sunburn.', fg: '#ffd27a', font: 'Bungee' },
  { bg: ['#fff3c4', '#ffc145'], title: 'Duarte Living', sub: 'Your view. Our price.', fg: '#3a2a10', font: 'Pacifico' },
  { bg: ['#111', '#333'], title: 'SPRAY BROS', sub: 'New paint. New you. No questions.', fg: '#ff7a1a', font: 'Bungee' },
  { bg: ['#3dff9e', '#0a8f5a'], title: 'GATOR ADE?', sub: 'No. Just a gator. Stay hydrated.', fg: '#022', font: 'Anton' },
  { bg: ['#ffe0f0', '#ff4f8b'], title: 'Thread Haus', sub: 'Look like nobody saw you.', fg: '#2a0018', font: 'Pacifico' },
];
export function adTexture(ad) {
  return tex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, ad.bg[0]); gr.addColorStop(1, ad.bg[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.globalAlpha = 0.15; g.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w * (0.6 + i * 0.08), h * 0.5, 80 + i * 40, 0, 7); g.fill(); } g.globalAlpha = 1;
    g.fillStyle = ad.fg; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = `${ad.font === 'Pacifico' ? 120 : 140}px ${ad.font}, Impact, sans-serif`; g.fillText(ad.title, 50, h * 0.42);
    g.font = '600 46px Inter, Arial, sans-serif'; g.fillText(ad.sub, 56, h * 0.72);
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 16; g.strokeRect(0, 0, w, h);
  });
}

export function buildProps(scene, world) {
  const rng = mulberry(4242), R = (a = 0, b = 1) => a + rng() * (b - a);
  const col = world.col, B = world.buildings;
  const out = { anim: [] };

  // ---- art deco ledges, fins and rooftop clutter ----
  const ledges = [], fins = [], ac = [], tanks = [], balconies = [];
  for (const b of B) {
    if (b.style === 0 && b.h > 6) {
      const alongX = b.w >= b.d; const len = (alongX ? b.w : b.d) + 0.4;
      for (let y = 4.2; y < b.h - 1.6; y += 3.6) for (const s of [-1, 1]) {
        if (alongX) ledges.push({ x: b.x, y, z: b.z + s * (b.d / 2 + 0.3), sx: len, sz: 0.65, c: b.color.getHex() });
        else ledges.push({ x: b.x + s * (b.w / 2 + 0.3), y, z: b.z, sx: 0.65, sz: len, c: b.color.getHex() });
      }
      if (rng() < 0.35 && b.h > 9) { const s = rng() < 0.5 ? -1 : 1; fins.push(alongX ? { x: b.x, z: b.z + s * (b.d / 2 + 0.25), sx: 2.2, sz: 0.5, h: b.h + R(3, 7), c: 0xffffff } : { x: b.x + s * (b.w / 2 + 0.25), z: b.z, sx: 0.5, sz: 2.2, h: b.h + R(3, 7), c: 0xffffff }); }
    }
    if ((b.style === 0 || b.style === 1) && b.h > 10 && b.w > 10) {
      const n = Math.floor(R(1, 4)); for (let k = 0; k < n; k++) ac.push({ x: b.x + R(-b.w / 3, b.w / 3), y: b.h, z: b.z + R(-b.d / 3, b.d / 3), r: rng() * 3 });
      if (rng() < 0.4) tanks.push({ x: b.x + R(-b.w / 4, b.w / 4), y: b.h, z: b.z + R(-b.d / 4, b.d / 4) });
    }
    if (b.style === 1 && b.h > 40 && rng() < 0.45) { const side = rng() < 0.5 ? 1 : -1; for (let y = 7.6; y < b.h - 4; y += 3.8) balconies.push({ x: b.x, y, z: b.z + side * (b.d / 2 + 0.7), sx: b.w * 0.8 }); }
  }
  const box = new THREE.BoxGeometry(1, 1, 1);
  const stucco = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  inst(scene, box, stucco, ledges, (l, m) => m.compose(v3.set(l.x, l.y, l.z), q.identity(), s3.set(l.sx, 0.16, l.sz)));
  const finMesh = inst(scene, box, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), fins, (f, m) => m.compose(v3.set(f.x, f.h / 2, f.z), q.identity(), s3.set(f.sx, f.h, f.sz)));
  // neon tube up the fins
  const finNeon = fins.map(f => ({ ...f, c: NEON[Math.floor(rng() * NEON.length)] }));
  inst(scene, box, world.neonMat, finNeon, (f, m) => m.compose(v3.set(f.x + (f.sx < 1 ? Math.sign(f.x) * 0 : 0), f.h / 2 + 1, f.z), q.identity(), s3.set(f.sx < 1 ? 0.62 : 0.22, f.h - 2.5, f.sx < 1 ? 0.22 : 0.62)), false);
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.5, metalness: 0.6 });
  inst(scene, box, metal, ac, (a, m) => m.compose(v3.set(a.x, a.y + 0.6, a.z), q.setFromAxisAngle(Y, a.r), s3.set(2.4, 1.2, 1.6)));
  const tankGeo = new THREE.CylinderGeometry(1.4, 1.4, 3, 12); tankGeo.translate(0, 2.8, 0); const legs = new THREE.BoxGeometry(2.4, 1.3, 2.4); legs.translate(0, 0.65, 0);
  inst(scene, mergeGeometries([tankGeo, legs]), new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.9 }), tanks, (t, m) => m.compose(v3.set(t.x, t.y, t.z), q.identity(), s3.set(1, 1, 1)));
  inst(scene, box, new THREE.MeshPhysicalMaterial({ color: 0xd8e6ee, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.55 }), balconies, (b, m) => m.compose(v3.set(b.x, b.y, b.z), q.identity(), s3.set(b.sx, 1.1, 1.4)), false);
  inst(scene, box, stucco, balconies.map(b => ({ ...b, c: 0xeeeeee })), (b, m) => m.compose(v3.set(b.x, b.y - 0.55, b.z), q.identity(), s3.set(b.sx, 0.2, 1.5)));

  // ---- Ocean Drive awnings + cafe tables ----
  const awn = [], tables = [], umbr = [];
  for (const b of B) if (b.style === 0 && Math.abs(b.x + b.w / 2 - roadCoord(16) + 10) < 0.6) {
    awn.push({ x: b.x + b.w / 2 + 1.1, z: b.z, len: b.d - 1.5, c: PASTELS[Math.floor(rng() * PASTELS.length)] });
    for (let z = b.z - b.d / 2 + 3; z < b.z + b.d / 2 - 2; z += 4.5) { tables.push({ x: b.x + b.w / 2 + 2.6, z }); umbr.push({ x: b.x + b.w / 2 + 2.6, z, c: [0xffffff, 0xff4f8b, 0x2ad4c4, 0xffc145][Math.floor(rng() * 4)] }); }
  }
  const stripe = tex(64, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#bbbbbb'; g.fillRect(0, i * h / 8, w, h / 8); } });
  inst(scene, box, new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.8 }), awn, (a, m) => m.compose(v3.set(a.x, 3.4, a.z), q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -0.35), s3.set(2.4, 0.08, a.len)));
  const tableGeo = mergeGeometries([new THREE.CylinderGeometry(0.45, 0.45, 0.05, 12).translate(0, 0.75, 0), new THREE.CylinderGeometry(0.04, 0.04, 0.75, 6).translate(0, 0.37, 0)]);
  inst(scene, tableGeo, metal, tables, (t, m) => m.compose(v3.set(t.x, 0, t.z), q.identity(), s3.set(1, 1, 1)));
  const umbGeo = mergeGeometries([new THREE.ConeGeometry(1.4, 0.6, 10, 1, true).translate(0, 2.4, 0), new THREE.CylinderGeometry(0.03, 0.03, 2.3, 5).translate(0, 1.15, 0)]);
  inst(scene, umbGeo, new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }), umbr, (u, m) => m.compose(v3.set(u.x, 0, u.z), q.identity(), s3.set(1, 1, 1)));

  // ---- traffic lights ----
  const poles = [], heads = { ew: [], ns: [] };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x = roadCoord(i), z = roadCoord(j);
    // corner poles: each faces one approach direction
    for (const [cx, cz, axis, ang] of [[7.5, 7.5, 'ns', 0], [-7.5, -7.5, 'ns', Math.PI], [-7.5, 7.5, 'ew', -Math.PI / 2], [7.5, -7.5, 'ew', Math.PI / 2]]) {
      const ii = i + (axis === 'ew' ? (cx > 0 ? 1 : -1) : 0), jj = j + (axis === 'ns' ? (cz > 0 ? 1 : -1) : 0);
      if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue;
      poles.push({ x: x + cx, z: z + cz, ang }); heads[axis].push({ x: x + cx, z: z + cz, ang });
    }
  }
  const pole = new THREE.CylinderGeometry(0.09, 0.12, 5.6, 6).translate(0, 2.8, 0);
  const arm = new THREE.BoxGeometry(4.2, 0.1, 0.1).translate(-2.1, 5.5, 0);
  const housing = new THREE.BoxGeometry(0.35, 1.2, 0.42).translate(-3.9, 4.9, 0);
  inst(scene, mergeGeometries([pole, arm, housing]), new THREE.MeshStandardMaterial({ color: 0x2b2d30, metalness: 0.5, roughness: 0.5 }), poles, (p, m) => m.compose(v3.set(p.x, 0, p.z), q.setFromAxisAngle(Y, p.ang), s3.set(1, 1, 1)));
  const lamp = (y) => new THREE.SphereGeometry(0.12, 8, 6).translate(-3.9, y, 0.22);
  const lightMats = {};
  for (const axis of ['ew', 'ns']) for (const [k, y, c] of [['r', 5.3, 0xff2020], ['y', 4.9, 0xffb020], ['g', 4.5, 0x20ff60]]) {
    const mat = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); lightMats[axis + k] = { mat, c: new THREE.Color(c) };
    const g = lamp(y);
    inst(scene, g, mat, heads[axis], (p, m) => m.compose(v3.set(p.x, 0, p.z), q.setFromAxisAngle(Y, p.ang), s3.set(1, 1, 1)), false);
  }
  const CYCLE = 22;
  world.lightState = (axis) => { const t = (shared.uTime.value % CYCLE) / CYCLE; const ew = t < 0.42 ? 'g' : t < 0.5 ? 'y' : 'r'; const ns = t >= 0.5 && t < 0.92 ? 'g' : t >= 0.92 ? 'y' : 'r'; return axis === 'ew' ? ew : ns; };
  out.anim.push(() => { for (const axis of ['ew', 'ns']) { const st = world.lightState(axis); for (const k of ['r', 'y', 'g']) { const L = lightMats[axis + k]; L.mat.color.copy(L.c).multiplyScalar(st === k ? 4 : 0.08); } } });

  // ---- street furniture ----
  const hyd = [], bins = [], benches = [];
  for (let k = 0; k < 900; k++) {
    const vert = rng() < 0.5, i = Math.floor(R(0, N)), seg = Math.floor(R(0, N - 1)), t = R(14, S - 14), side = rng() < 0.5 ? 1 : -1;
    const a = roadCoord(i) + side * 8.8, b = roadCoord(seg) + t; const x = vert ? a : b, z = vert ? b : a;
    if (Math.abs((t - 15) % 30) < 2) continue;
    const r = rng(); const item = { x, z, ang: vert ? (side > 0 ? -Math.PI / 2 : Math.PI / 2) : (side > 0 ? Math.PI : 0) };
    if (r < 0.3) hyd.push(item); else if (r < 0.65) bins.push(item); else benches.push(item);
  }
  world.benches = benches;
  inst(scene, mergeGeometries([new THREE.CylinderGeometry(0.16, 0.2, 0.75, 8).translate(0, 0.37, 0), new THREE.SphereGeometry(0.17, 8, 6).translate(0, 0.78, 0), new THREE.CylinderGeometry(0.06, 0.06, 0.5, 6).rotateZ(Math.PI / 2).translate(0, 0.5, 0)]), new THREE.MeshStandardMaterial({ color: 0xc8261e, roughness: 0.5 }), hyd, (h, m) => m.compose(v3.set(h.x, 0, h.z), q.identity(), s3.set(1, 1, 1)));
  inst(scene, new THREE.CylinderGeometry(0.32, 0.28, 0.95, 10).translate(0, 0.47, 0), new THREE.MeshStandardMaterial({ color: 0x1f5a3a, roughness: 0.6 }), bins, (h, m) => m.compose(v3.set(h.x, 0, h.z), q.identity(), s3.set(1, 1, 1)));
  inst(scene, mergeGeometries([new THREE.BoxGeometry(1.8, 0.08, 0.5).translate(0, 0.45, 0), new THREE.BoxGeometry(1.8, 0.45, 0.06).translate(0, 0.75, 0.22), new THREE.BoxGeometry(0.08, 0.45, 0.5).translate(-0.8, 0.22, 0), new THREE.BoxGeometry(0.08, 0.45, 0.5).translate(0.8, 0.22, 0)]), new THREE.MeshStandardMaterial({ color: 0x6b4a32, roughness: 0.85 }), benches, (h, m) => m.compose(v3.set(h.x, 0, h.z), q.setFromAxisAngle(Y, h.ang), s3.set(1, 1, 1)));

  // ---- rooftop billboards ----
  const adMats = ADS.map(a => new THREE.MeshStandardMaterial({ map: adTexture(a), roughness: 0.6, emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0 }));
  adMats.forEach(m => { m.emissiveMap = m.map; });
  world.adMats = adMats;
  const frames = []; let placed = 0;
  for (const b of B) {
    if (placed > 46 || !(b.style === 0 || b.style === 3) || b.h < 8 || b.h > 36 || b.w < 18 || rng() > 0.28) continue;
    const ang = rng() < 0.5 ? 0 : Math.PI / 2; const w = 12, h = 6;
    const g = new THREE.Mesh(new THREE.PlaneGeometry(w, h), adMats[placed % adMats.length]); g.position.set(b.x, b.h + 2.2 + h / 2, b.z); g.rotation.y = ang + (rng() < 0.5 ? Math.PI : 0);
    g.material.side = THREE.DoubleSide; scene.add(g); frames.push({ x: b.x, y: b.h, z: b.z, ang, w });
    placed++;
  }
  inst(scene, mergeGeometries([new THREE.BoxGeometry(0.3, 2.4, 0.3).translate(-4.5, 1.2, 0), new THREE.BoxGeometry(0.3, 2.4, 0.3).translate(4.5, 1.2, 0), new THREE.BoxGeometry(12.6, 0.3, 0.3).translate(0, 2.2, -0.2)]), metal, frames, (f, m) => m.compose(v3.set(f.x, f.y, f.z), q.setFromAxisAngle(Y, f.ang), s3.set(1, 1, 1)));

  // ---- beach: lifeguard towers, umbrellas, loungers ----
  const LG_COLS = ['#ff6fa8', '#ffd447', '#47d6c9', '#ff8a3c', '#9b7bff', '#7ee08a'];
  for (let k = 0; k < 11; k++) {
    const z = -650 + k * 130 + R(-20, 20), x = 790 + R(-6, 6); const g = new THREE.Group(); const c = LG_COLS[k % LG_COLS.length];
    const hutTex = tex(256, 128, (gg, w, h) => { gg.fillStyle = c; gg.fillRect(0, 0, w, h); gg.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 6; i++) gg.fillRect(i * 44 + 8, 0, 14, h); gg.fillStyle = '#123'; gg.fillRect(70, 40, 116, 48); });
    const mat = new THREE.MeshStandardMaterial({ map: hutTex, roughness: 0.7 });
    const hut = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.4, 3), mat); hut.position.y = 3.6; hut.castShadow = true; g.add(hut);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.1, 4), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })); roof.position.y = 5.35; roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
    const wood = new THREE.MeshStandardMaterial({ color: 0xd9d2c2, roughness: 0.9 });
    for (const [lx, lz] of [[-1.4, -1.2], [1.4, -1.2], [-1.4, 1.2], [1.4, 1.2]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.4, 0.2), wood); l.position.set(lx, 1.2, lz); l.castShadow = true; g.add(l); }
    const deckP = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.15, 4), wood); deckP.position.y = 2.4; g.add(deckP);
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 5), wood); ramp.position.set(-3.6, 1.2, 0); ramp.rotation.z = 0; ramp.rotation.x = 0; ramp.rotation.set(0, Math.PI / 2, 0.45); ramp.position.set(-3.8, 1.2, 0); g.add(ramp);
    g.position.set(x, 0, z); g.rotation.y = -Math.PI / 2 + R(-0.2, 0.2); scene.add(g); col.add(x - 2, z - 2, x + 2, z + 2, 5, 'lg');
  }
  const umbs = [], loungers = [];
  for (let k = 0; k < 260; k++) { const x = R(760, 812), z = R(-700, 700); if (Math.abs(z) < 12) continue; umbs.push({ x, z, c: [0xff4f8b, 0xffffff, 0x2ad4c4, 0xffc145, 0x5b6cff, 0xff8a3c][Math.floor(rng() * 6)], t: R(-0.2, 0.2) }); if (rng() < 0.8) loungers.push({ x: x + R(-1.4, 1.4), z: z + 1.6, a: R(-0.3, 0.3), c: [0xffffff, 0x2ad4c4, 0xff4f8b][Math.floor(rng() * 3)] }); }
  const bUmb = mergeGeometries([new THREE.ConeGeometry(1.8, 0.7, 12, 1, true).translate(0, 2.4, 0), new THREE.CylinderGeometry(0.035, 0.035, 2.4, 5).translate(0, 1.2, 0)]);
  inst(scene, bUmb, new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }), umbs, (u, m) => m.compose(v3.set(u.x, 0, u.z), q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), u.t), s3.set(1, 1, 1)));
  inst(scene, mergeGeometries([new THREE.BoxGeometry(0.7, 0.08, 1.4).translate(0, 0.3, 0), new THREE.BoxGeometry(0.7, 0.08, 0.6).rotateX(-0.7).translate(0, 0.5, -0.85)]), new THREE.MeshStandardMaterial({ roughness: 0.8 }), loungers, (l, m) => m.compose(v3.set(l.x, 0, l.z), q.setFromAxisAngle(Y, l.a), s3.set(1, 1, 1)));

  // ---- boats: yachts offshore, cruise ship, marina sailboats ----
  const hullShape = (L, W) => { const s = new THREE.Shape(); s.moveTo(-W / 2, -L / 2); s.lineTo(W / 2, -L / 2); s.lineTo(W / 2, L * 0.2); s.quadraticCurveTo(W / 2, L * 0.45, 0, L / 2); s.quadraticCurveTo(-W / 2, L * 0.45, -W / 2, L * 0.2); s.closePath(); return s; };
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.35, metalness: 0.1 });
  const darkGlass = new THREE.MeshPhysicalMaterial({ color: 0x0b1620, roughness: 0.05, metalness: 0.4 });
  function yacht(L, W) {
    const g = new THREE.Group();
    const hg = new THREE.ExtrudeGeometry(hullShape(L, W), { depth: 1.6, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 2 }); hg.rotateX(Math.PI / 2); hg.translate(0, 1.2, 0);
    const hull = new THREE.Mesh(hg, white); hull.castShadow = true; g.add(hull);
    const stripeM = new THREE.Mesh(new THREE.BoxGeometry(W + 0.05, 0.25, L * 0.6), new THREE.MeshStandardMaterial({ color: 0x0f2d4a })); stripeM.position.set(0, 0.2, -L * 0.1); g.add(stripeM);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(W * 0.75, 1.6, L * 0.45), white); cab.position.set(0, 2.1, -L * 0.08); cab.castShadow = true; g.add(cab);
    const win = new THREE.Mesh(new THREE.BoxGeometry(W * 0.77, 0.7, L * 0.4), darkGlass); win.position.set(0, 2.2, -L * 0.08); g.add(win);
    const fly = new THREE.Mesh(new THREE.BoxGeometry(W * 0.55, 1.0, L * 0.25), white); fly.position.set(0, 3.3, -L * 0.12); g.add(fly);
    return g;
  }
  for (let k = 0; k < 14; k++) { const L = R(14, 30); const y = yacht(L, L * 0.28); const x = R(900, 1500), z = R(-650, 650); if (heightAt(x, z) > -3 || heightAt(x + 15, z) > -3 || heightAt(x - 15, z) > -3 || Math.hypot((x - 1250) / 200, z / 160) < 1.1 || Math.abs(z) < 30 || Math.hypot((x - 1255) / 120, (z - 345) / 100) < 1.1) continue; y.position.set(x, WATER_Y - 0.25, z); y.rotation.y = R(0, 6.28); scene.add(y); out.anim.push((t) => { y.position.y = WATER_Y - 0.25 + Math.sin(t * 0.8 + x) * 0.12; y.rotation.z = Math.sin(t * 0.6 + z) * 0.02; }); }
  // cruise ship (decorative landmark)
  {
    const g = new THREE.Group(); const L = 210, W = 30;
    const hg = new THREE.ExtrudeGeometry(hullShape(L, W), { depth: 12, bevelEnabled: false }); hg.rotateX(Math.PI / 2); hg.translate(0, 10, 0);
    const hull = new THREE.Mesh(hg, new THREE.MeshStandardMaterial({ color: 0x18324f, roughness: 0.4 })); g.add(hull);
    const portTex = tex(1024, 128, (gg, w, h) => { gg.fillStyle = '#f4f4f2'; gg.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let i = 0; i < 90; i++) { gg.fillStyle = (i * 7 + r) % 5 ? '#1c3550' : '#ffd890'; gg.fillRect(8 + i * 11.3, 10 + r * 30, 7, 14); } });
    portTex.wrapS = THREE.RepeatWrapping;
    for (let d = 0; d < 6; d++) { const len = L * (0.82 - d * 0.07), wd = W * (0.92 - d * 0.04); const m = new THREE.Mesh(new THREE.BoxGeometry(wd, 4, len), [new THREE.MeshStandardMaterial({ map: portTex }), new THREE.MeshStandardMaterial({ map: portTex }), white, white, white, white]); m.position.set(0, 12 + d * 4, -L * 0.05 - d * 2); m.castShadow = true; g.add(m); }
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(3, 4, 12, 12), new THREE.MeshStandardMaterial({ color: 0xff4f8b })); funnel.position.set(0, 42, -L * 0.25); g.add(funnel);
    g.position.set(1000, WATER_Y - 8, -560); g.rotation.y = Math.PI / 2 + 0.15; scene.add(g);
  }
  // marina sailboats
  for (let k = 0; k < 10; k++) {
    const g = yacht(R(9, 13), 3); const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 14, 6), white); mast.position.y = 8.5; g.add(mast);
    const px = k % 2 ? 1434 : 1463, pz = -34 + Math.floor(k / 2) * 16;
    g.position.set(px, WATER_Y - 0.25, pz); g.rotation.y = Math.PI / 2; scene.add(g);
    out.anim.push((t) => { g.position.y = WATER_Y - 0.25 + Math.sin(t + k) * 0.08; });
  }
  // deck lamps along causeway
  if (world.deckLamps) {
    const dl = world.deckLamps;
    inst(scene, mergeGeometries([new THREE.CylinderGeometry(0.08, 0.12, 8, 6).translate(0, 4, 0), new THREE.BoxGeometry(0.1, 0.1, 2).translate(0, 8, 1)]), metal, dl, (l, m) => m.compose(v3.set(l[0], 0, l[1]), q.setFromAxisAngle(Y, l[2] > 0 ? Math.PI : 0), s3.set(1, 1, 1)));
    inst(scene, new THREE.BoxGeometry(0.5, 0.15, 0.7).translate(0, 7.9, 1.8), world.lampMat, dl, (l, m) => m.compose(v3.set(l[0], 0, l[1]), q.setFromAxisAngle(Y, l[2] > 0 ? Math.PI : 0), s3.set(1, 1, 1)), false);
  }
  out.update = (t) => { for (const f of out.anim) f(t); for (const m of adMats) m.emissiveIntensity = 0.15 + shared.uNight.value * 1.1; };
  return out;
}
