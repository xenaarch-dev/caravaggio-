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
    const parent = m.parent;
    for (const idx of groups.values()) {
      const c = new THREE.InstancedMesh(m.geometry, m.material, idx.length);
      idx.forEach((i, j) => { m.getMatrixAt(i, _m); c.setMatrixAt(j, _m); if (m.instanceColor) { m.getColorAt(i, _c); c.setColorAt(j, _c); } });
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
