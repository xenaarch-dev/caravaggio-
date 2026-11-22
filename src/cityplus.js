import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { roadCoord, nearestRoadIndex, mulberry, PASTELS, NEON } from './config.js';
import { ISLANDS, WATER_Y } from './terrain.js';
import { shared } from './world.js';

const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);

// which face of a building looks onto a street
export function roadFace(b) {
  let best = null;
  const test = (faceC, sign, axis) => {
    const rx = roadCoord(nearestRoadIndex(faceC + sign * 10)); const d = (rx - faceC) * sign;
    if (d > 4 && d < 13 && (!best || d < best.d)) best = { d, axis, sign, c: faceC };
  };
  test(b.x + b.w / 2, 1, 'x'); test(b.x - b.w / 2, -1, 'x'); test(b.z + b.d / 2, 1, 'z'); test(b.z - b.d / 2, -1, 'z');
  if (!best) return null;
  const len = best.axis === 'x' ? b.d : b.w;
  return { ...best, len, nx: best.axis === 'x' ? best.sign : 0, nz: best.axis === 'z' ? best.sign : 0, cx: best.axis === 'x' ? best.c : b.x, cz: best.axis === 'z' ? best.c : b.z, ang: best.axis === 'x' ? (best.sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (best.sign > 0 ? 0 : Math.PI) };
}

export const SHOP_NAMES = ['Lucky Laundry', 'Farmacia Sol', 'Botánica Luna', 'Tacos El Gato', 'Vinyl Tide Records', 'Pawn & Gold', 'Pinky Nails', 'Cuban Bakery', 'Mango Mike\'s', 'Le Petit Marché', 'Surf Shack', 'Smoke & Mirrors', 'Bodega 305', 'Island Tattoo', 'Bike Palmira', 'Joyería Rubí', 'Phone Fix', 'Ceviche Bar', 'Gelato Mar', 'Barber Kings', 'Book Nook', 'Yoga Loft', 'Taquería Azul', 'Dry Clean 1hr', 'Liquor Lounge', 'Pet Palace', 'Flower Fiesta', 'Sneaker Vault', 'Arepa Spot', 'Thrift Tropic', 'Cell Planet', 'Night Owl Bar'];
function signAtlas() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d');
  const fonts = ['Bungee', 'Pacifico', 'Anton', 'Monoton'];
  SHOP_NAMES.forEach((n, i) => {
    const x = (i % 4) * 512, y = Math.floor(i / 4) * 128;
    const bg = ['#1d2b4a', '#ff4f8b', '#f4efe6', '#0f5a52', '#2a1b4a', '#ffc145', '#111111', '#e8402a'][i % 8];
    g.fillStyle = bg; g.fillRect(x + 2, y + 2, 508, 124);
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; g.strokeRect(x + 8, y + 8, 496, 112);
    const light = ['#f4efe6', '#ffc145'].includes(bg);
    g.fillStyle = light ? '#1a1a1a' : '#fff'; g.font = `${fonts[i % 4] === 'Monoton' ? 52 : 62}px ${fonts[i % 4]}, Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(n, x + 256, y + 66, 470);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function buildCityPlus(scene, world) {
  const rng = mulberry(777), R = (a = 0, b = 1) => a + rng() * (b - a);
  const B = world.buildings, col = world.col; const out = { anim: [] };
  const box = new THREE.BoxGeometry(1, 1, 1);

  // ---- roof parapets (every flat roof) ----
  const par = [];
  for (const b of B) {
    if (b.style === 2 || b.style === 4 || b.h < 5) continue;
    const t = 0.3, ph = b.style === 1 ? 1.2 : 0.9, c = b.color.getHex();
    par.push({ x: b.x, y: b.h + ph / 2, z: b.z - b.d / 2 + t / 2, sx: b.w, sy: ph, sz: t, c }, { x: b.x, y: b.h + ph / 2, z: b.z + b.d / 2 - t / 2, sx: b.w, sy: ph, sz: t, c }, { x: b.x - b.w / 2 + t / 2, y: b.h + ph / 2, z: b.z, sx: t, sy: ph, sz: b.d, c }, { x: b.x + b.w / 2 - t / 2, y: b.h + ph / 2, z: b.z, sx: t, sy: ph, sz: b.d, c });
  }
  const pm = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ roughness: 0.85 }), par.length);
  par.forEach((p, i) => { m4.compose(v3.set(p.x, p.y, p.z), q.identity(), s3.set(p.sx, p.sy, p.sz)); pm.setMatrixAt(i, m4); pm.setColorAt(i, new THREE.Color(p.c).multiplyScalar(0.92)); });
  pm.castShadow = pm.receiveShadow = true; pm.frustumCulled = false; scene.add(pm);

  // ---- storefront signs + awnings on street-facing ground floors ----
  const atlas = signAtlas();
  const signMat = new THREE.MeshStandardMaterial({ map: atlas, emissiveMap: atlas, emissive: 0xffffff, emissiveIntensity: 0.1, roughness: 0.6 });
  signMat.onBeforeCompile = sh => {
    sh.vertexShader = 'attribute vec2 aCell;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = vec2(uv.x * 0.25 + aCell.x * 0.25, uv.y * 0.125 + (7. - aCell.y) * 0.125);\n#endif\n#ifdef USE_EMISSIVEMAP\n vEmissiveMapUv = vec2(uv.x * 0.25 + aCell.x * 0.25, uv.y * 0.125 + (7. - aCell.y) * 0.125);\n#endif');
  };
  const signs = [], awn = [], shopFronts = [];
  for (const b of B) {
    if (b.style !== 0 || b.h < 5 || b.w < 8 || b.d < 8 || rng() > 0.7) continue;
    const f = roadFace(b); if (!f) continue;
    const segs = Math.max(1, Math.floor(f.len / 9));
    for (let k = 0; k < segs; k++) {
      const off = (k + 0.5) / segs * f.len - f.len / 2; if (rng() < 0.25) continue;
      const px = f.axis === 'x' ? f.c + f.nx * 0.12 : b.x + off, pz = f.axis === 'z' ? f.c + f.nz * 0.12 : b.z + off;
      const cell = Math.floor(rng() * SHOP_NAMES.length);
      signs.push({ x: px, z: pz, ang: f.ang, cell }); shopFronts.push({ x: px + f.nx * 2.5, z: pz + f.nz * 2.5, ang: f.ang, name: SHOP_NAMES[cell], b });
      if (rng() < 0.6) awn.push({ x: px + f.nx * 1.0, z: pz + f.nz * 1.0, ang: f.ang, c: PASTELS[Math.floor(rng() * PASTELS.length)] });
    }
  }
  const sg = new THREE.PlaneGeometry(6, 1.5); const cells = new Float32Array(signs.length * 2);
  signs.forEach((s, i) => { cells[i * 2] = s.cell % 4; cells[i * 2 + 1] = Math.floor(s.cell / 4); });
  sg.setAttribute('aCell', new THREE.InstancedBufferAttribute(cells, 2));
  const sm = new THREE.InstancedMesh(sg, signMat, Math.max(1, signs.length));
  signs.forEach((s, i) => { m4.compose(v3.set(s.x, 4.55, s.z), q.setFromAxisAngle(Y, s.ang), s3.set(1, 1, 1)); sm.setMatrixAt(i, m4); });
  sm.frustumCulled = false; scene.add(sm);
  const awnGeo = new THREE.BoxGeometry(6.2, 0.08, 2.0); awnGeo.rotateX(0.3); awnGeo.translate(0, 0, 1.0);
  const am = new THREE.InstancedMesh(awnGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), Math.max(1, awn.length));
  awn.forEach((a, i) => { m4.compose(v3.set(a.x, 3.55, a.z), q.setFromAxisAngle(Y, a.ang), s3.set(1, 1, 1)); am.setMatrixAt(i, m4); am.setColorAt(i, new THREE.Color(a.c)); });
  am.castShadow = true; am.frustumCulled = false; scene.add(am);
  world.shopFronts = shopFronts;

  // ---- bus shelters ----
  const stops = [];
  for (let k = 0; k < 40; k++) { const vert = rng() < 0.5, i = Math.floor(R(1, 16)), j = Math.floor(R(0, 16)); const side = rng() < 0.5 ? 1 : -1; const a = roadCoord(i) + side * 8.6, bb = roadCoord(j) + 45; stops.push(vert ? { x: a, z: bb, ang: side > 0 ? -Math.PI / 2 : Math.PI / 2 } : { x: bb, z: a, ang: side > 0 ? Math.PI : 0 }); }
  const roof = new THREE.BoxGeometry(4, 0.12, 1.6).translate(0, 2.6, 0), back = new THREE.BoxGeometry(4, 2.2, 0.06).translate(0, 1.4, -0.75), post1 = new THREE.BoxGeometry(0.08, 2.6, 0.08).translate(-1.9, 1.3, 0.7), post2 = post1.clone().translate(3.8, 0, 0), bench = new THREE.BoxGeometry(3, 0.08, 0.45).translate(0, 0.48, -0.45);
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa4ad, metalness: 0.6, roughness: 0.4 });
  const stopMesh = new THREE.InstancedMesh(mergeGeometries([roof, post1, post2, bench]), metal, stops.length);
  const glass = new THREE.InstancedMesh(back, new THREE.MeshPhysicalMaterial({ color: 0xcfe6ee, transparent: true, opacity: 0.35, roughness: 0.05 }), stops.length);
  stops.forEach((s, i) => { m4.compose(v3.set(s.x, 0, s.z), q.setFromAxisAngle(Y, s.ang), s3.set(1, 1, 1)); stopMesh.setMatrixAt(i, m4); glass.setMatrixAt(i, m4); });
  stopMesh.castShadow = true; scene.add(stopMesh, glass);

  // ---- new islands: Pelican Isle lighthouse, Coconut Key beach bar, Star Cay party pier ----
  const P = ISLANDS[2], C = ISLANDS[3], Sc = ISLANDS[4];
  if (P) {
    const g = new THREE.Group(); const stripe = (() => { const c = document.createElement('canvas'); c.width = 16; c.height = 256; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4f4f2' : '#d8312a'; x.fillRect(0, i * 32, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.4, 26, 18), new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.6 })); tower.position.y = 13; tower.castShadow = true; g.add(tower);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 3, 12), new THREE.MeshPhysicalMaterial({ color: 0xfff2c0, emissive: 0xffd27a, emissiveIntensity: 0.4, roughness: 0.1, transparent: true, opacity: 0.8 })); cab.position.y = 27.5; g.add(cab);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.4, 12), new THREE.MeshStandardMaterial({ color: 0x222222 })); cap.position.y = 30.2; g.add(cap);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(6, 90, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); beam.rotation.z = Math.PI / 2; beam.position.set(45, 0, 0);
    const pivot = new THREE.Group(); pivot.position.y = 27.5; pivot.add(beam); g.add(pivot);
    g.position.set(P.x, 0, P.z); scene.add(g); col.add(P.x - 3.4, P.z - 3.4, P.x + 3.4, P.z + 3.4, 30, 'lighthouse');
    out.anim.push(t => { pivot.rotation.y = t * 0.6; beam.material.opacity = shared.uNight.value * 0.12; cab.material.emissiveIntensity = 0.4 + shared.uNight.value * 3; });
    world.lighthouse = { x: P.x - 10, z: P.z };
  }
  if (C) {
    const g = new THREE.Group(); const thatch = new THREE.MeshStandardMaterial({ color: 0xb08a4e, roughness: 1 }), wood = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.9 });
    const roofM = new THREE.Mesh(new THREE.ConeGeometry(9, 4, 10), thatch); roofM.position.y = 5.5; roofM.castShadow = true; g.add(roofM);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 1.2, 16, 1, true), wood); bar.material.side = THREE.DoubleSide; bar.position.y = 0.6; g.add(bar);
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.6, 6), wood); p.position.set(Math.cos(a) * 6, 1.8, Math.sin(a) * 6); g.add(p); }
    const sign = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#2ad4c4'; x.font = '78px Pacifico, cursive'; x.textAlign = 'center'; x.shadowColor = '#2ad4c4'; x.shadowBlur = 20; x.fillText('Coconut Key', 256, 90); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const sm2 = new THREE.MeshBasicMaterial({ map: sign, transparent: true, toneMapped: false }); const sp = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), sm2); sp.position.set(0, 7.8, 0); g.add(sp); world.signs.push(sm2);
    const torchMat = new THREE.MeshBasicMaterial({ color: 0xffa040, toneMapped: false });
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; const t = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), torchMat); t.position.set(Math.cos(a) * 12, 2.2, Math.sin(a) * 12); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 5), wood); st.position.set(Math.cos(a) * 12, 1.05, Math.sin(a) * 12); g.add(t, st); }
    out.anim.push(t => { torchMat.color.setRGB(1, 0.55 + Math.sin(t * 13) * 0.08, 0.2).multiplyScalar(1 + shared.uNight.value * 3); sp.lookAt(sp.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(-1, 0, 0))); });
    g.position.set(C.x - 30, 0, C.z); scene.add(g); col.add(C.x - 34, C.z - 4, C.x - 26, C.z + 4, 2, 'bar');
    world.beachBar = { x: C.x - 30, z: C.z + 9 };
  }
  if (Sc) world.partyPier = { x: Sc.x, z: Sc.z };
  out.update = (t) => { for (const f of out.anim) f(t); signMat.emissiveIntensity = 0.1 + shared.uNight.value * 1.2; };
  return out;
}
