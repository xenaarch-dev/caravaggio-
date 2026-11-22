// Performance helpers for real GPUs.
// The city is built from large InstancedMeshes (every palm, lamp, sign in one draw), which three.js
// can't frustum-cull, so all of them were drawn every frame, three times over (main, AO, reflections).
// chunkInstances splits each one into spatial tiles with their own bounds so off-screen tiles are culled,
// and cullChunks hides small props past a draw distance (big things like buildings keep the skyline).
import * as THREE from 'three';

const CELL = 280;
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _c = new THREE.Color();

export function chunkInstances(scene) {
  const src = [];
  scene.traverse(o => { if (o.isInstancedMesh && !o.userData.dynamic && o.count >= 32) src.push(o); });
  const chunks = [];
  for (const m of src) {
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    const r = m.geometry.boundingSphere.radius;
    const groups = new Map();
    for (let i = 0; i < m.count; i++) {
      m.getMatrixAt(i, _m); _p.setFromMatrixPosition(_m);
      const k = Math.floor(_p.x / CELL) + ',' + Math.floor(_p.z / CELL);
      let g = groups.get(k); if (!g) groups.set(k, g = []); g.push(i);
    }
    const parent = m.parent; m._loc = new Array(m.count);
    for (const idx of groups.values()) {
      const c = new THREE.InstancedMesh(m.geometry, m.material, idx.length);
      idx.forEach((i, j) => { m._loc[i] = [c, j]; m.getMatrixAt(i, _m); c.setMatrixAt(j, _m); if (m.instanceColor) { m.getColorAt(i, _c); c.setColorAt(j, _c); } });
      c.castShadow = m.castShadow; c.receiveShadow = m.receiveShadow; c.renderOrder = m.renderOrder; c.layers.mask = m.layers.mask;
      c.position.copy(m.position); c.quaternion.copy(m.quaternion); c.scale.copy(m.scale);
      c.name = m.name; c.userData = { ...m.userData };
      c.computeBoundingSphere(); c.frustumCulled = true;
      c.userData._src = m; c.userData._small = r < 7;
      parent.add(c); chunks.push(c);
    }
    // the original leaves the scene but stays a valid reference: toggling its .visible still hides its tiles
    parent.remove(m);
  }
  return chunks;
}

const _w = new THREE.Vector3();
export function cullChunks(chunks, cam, smallRange) {
  const px = cam.position.x, pz = cam.position.z;
  for (const c of chunks) {
    const want = c.userData._src.visible;
    if (!want) { c.visible = false; continue; }
    if (!c.userData._small) { c.visible = true; continue; }
    const s = c.boundingSphere; _w.copy(s.center).applyMatrix4(c.matrixWorld);
    c.visible = Math.hypot(_w.x - px, _w.z - pz) - s.radius < smallRange;
  }
}

// People: hidden past 140 m or when off-screen (unless close enough to throw a visible shadow),
// shadows only within 30 m, half-rate animation past 55 m. Toggles model.visible so game code
// that owns root.visible (cars, cutscenes, the reflection probe) is untouched.
const _fr = new THREE.Frustum(), _pm = new THREE.Matrix4(), _sph = new THREE.Sphere();
function setShadow(list, on) { for (const m of list) m.castShadow = on; }
export function lodCharacters(chars, cam, player) {
  _pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); _fr.setFromProjectionMatrix(_pm);
  const px = cam.position.x, pz = cam.position.z;
  for (const ch of chars) {
    if (!ch.model) continue;
    if (!ch._meshes || ch._meshModel !== ch.model) { ch._meshes = []; ch.model.traverse(o => { if (o.isMesh) ch._meshes.push(o); }); ch._meshModel = ch.model; ch._shadow = undefined; }
    if (ch === player) { ch._lod = 0; ch.model.visible = true; if (ch._shadow !== true) { setShadow(ch._meshes, true); ch._shadow = true; } continue; }
    const d = Math.hypot(ch.pos.x - px, ch.pos.z - pz);
    _sph.center.set(ch.pos.x, ch.pos.y + 0.9, ch.pos.z); _sph.radius = 1.3;
    const onScreen = _fr.intersectsSphere(_sph);
    const vis = d < 140 && (onScreen || d < 22);
    ch.model.visible = vis;
    ch._lod = !vis ? 2 : d > 55 ? 1 : 0;
    const sh = vis && d < 30;
    if (ch._shadow !== sh) { setShadow(ch._meshes, sh); ch._shadow = sh; }
  }
}
// Cars: hidden past a draw distance (a far car is a dozen draw calls for a few pixels), shadows only within 70 m.
export function lodVehicles(vehicles, cam, range = 200) {
  const px = cam.position.x, pz = cam.position.z;
  for (const v of vehicles) {
    const g = v.group; if (!g) continue;
    g.visible = Math.hypot(v.pos.x - px, v.pos.z - pz) < range;
    if (!v._meshes || v._meshKey !== g.children.length) { v._meshes = []; g.traverse(o => { if (o.isMesh && o.castShadow) v._meshes.push(o); }); v._meshKey = g.children.length; v._shadow = true; }
    const sh = Math.hypot(v.pos.x - px, v.pos.z - pz) < 70;
    if (v._shadow !== sh) { setShadow(v._meshes, sh); v._shadow = sh; }
  }
}

// Hide or show one instance of a (possibly chunked) InstancedMesh, e.g. the outside door of a building
// whose interior is open.
const _zero = new THREE.Matrix4().makeScale(0, 0, 0);
export function setInstanceHidden(m, i, hidden) {
  let c = m, j = i; if (m._loc && m._loc[i]) [c, j] = m._loc[i];
  c._saved = c._saved || {};
  if (hidden) { if (c._saved[j]) return; const M = new THREE.Matrix4(); c.getMatrixAt(j, M); c._saved[j] = M; c.setMatrixAt(j, _zero); }
  else { const M = c._saved[j]; if (!M) return; c.setMatrixAt(j, M); delete c._saved[j]; }
  c.instanceMatrix.needsUpdate = true;
}
