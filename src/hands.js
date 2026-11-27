// Hands: a 1-10 hotbar and things you can pick up, hold, use and throw.
//  1 fists · 2 pistol · 3 SMG · 4-8 items you're carrying · 9 cash · 10 bank
//  E picks up the item at your feet (when nothing else wants E). With an item in hand:
//  left click throws it (bottles smash, balls bounce, bricks hurt), right click uses it (drink, eat),
//  Z drops it, and while talking to someone, 9 gives it to them as a gift.
import * as THREE from 'three';
import { roadCoord, nearestRoadIndex, rand, pick } from './config.js';
import { isWater, heightAt } from './terrain.js';

export const ITEMS = {
  bottle: { name: 'Bottle', icon: '🍾', dmg: 14, shatter: true, color: 0x2f7a3a, shape: 'bottle' },
  brick: { name: 'Brick', icon: '🧱', dmg: 30, color: 0x9a4a36, shape: 'box', size: [0.2, 0.09, 0.1] },
  ball: { name: 'Football', icon: '⚽', dmg: 3, bounce: 0.6, color: 0xf2f2f2, shape: 'ball' },
  cone: { name: 'Traffic cone', icon: '🔶', dmg: 5, color: 0xff7a1a, shape: 'cone' },
  can: { name: 'Soda', icon: '🥤', dmg: 4, use: 'drink', heal: 12, gift: 4, color: 0xd23a3a, shape: 'can' },
  burger: { name: 'Burger', icon: '🍔', dmg: 2, use: 'eat', heal: 25, gift: 5, color: 0xc98a3a, shape: 'box', size: [0.12, 0.07, 0.12] },
  flowers: { name: 'Flowers', icon: '💐', dmg: 1, gift: 12, color: 0xff5aa0, shape: 'flowers' },
  box: { name: 'Box', icon: '📦', dmg: 8, heavy: true, color: 0xb08850, shape: 'box', size: [0.42, 0.32, 0.32] },
};
const SPAWN = ['bottle', 'bottle', 'can', 'can', 'brick', 'cone', 'cone', 'ball', 'box', 'burger', 'flowers'];

function meshFor(kind) {
  const d = ITEMS[kind], m = new THREE.MeshStandardMaterial({ color: d.color, roughness: kind === 'bottle' ? 0.15 : 0.6, metalness: kind === 'can' ? 0.6 : 0, transparent: kind === 'bottle', opacity: kind === 'bottle' ? 0.85 : 1 });
  let g;
  if (d.shape === 'bottle') { g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 10), m); b.position.y = 0.1; const n = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.03, 0.09, 8), m); n.position.y = 0.245; g.add(b, n); }
  else if (d.shape === 'ball') { g = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), m); g.position.y = 0.11; const w = new THREE.Group(); w.add(g); g = w; }
  else if (d.shape === 'cone') { g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.5, 14), m); c.position.y = 0.25; const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.06, 14), new THREE.MeshStandardMaterial({ color: 0xffffff })); s.position.y = 0.26; const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.34), m); b.position.y = 0.015; g.add(c, s, b); }
  else if (d.shape === 'can') { g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.12, 12), m); c.position.y = 0.06; g.add(c); }
  else if (d.shape === 'flowers') { g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0x3a8a3a })); st.position.y = 0.14; g.add(st); for (let k = 0; k < 5; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), m); f.position.set(Math.cos(k * 1.26) * 0.05, 0.3 + (k % 2) * 0.03, Math.sin(k * 1.26) * 0.05); g.add(f); } }
  else { const [x, y, z] = d.size; g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), m); b.position.y = y / 2; g.add(b); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export class Hands {
  constructor(G) {
    this.G = G; this.slots = [null, null, null, null, null]; this.sel = null; this.world = []; this.flying = []; this.spawnT = 0; this.held = null;
    const saved = Array.isArray(G.save.hands) ? G.save.hands : []; saved.slice(0, 5).forEach((k, i) => { if (ITEMS[k]) this.slots[i] = k; });
    const bar = this.bar = document.createElement('div'); bar.id = 'hotbar'; bar.className = 'hud';
    bar.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:5px;z-index:6;pointer-events:none;font:700 11px Inter,Arial,sans-serif;color:#fff';
    document.body.appendChild(bar); this.render();
  }
  holding() { return this.sel != null && this.slots[this.sel] ? this.slots[this.sel] : null; }
  // ---------------------------------------------------------------- hotbar
  render() {
    const G = this.G, w = G.weapon, held = this.holding(), am = G.ammo || {};
    const cell = (n, icon, sub, on, wide) => `<div style="width:${wide ? 92 : 46}px;height:46px;border-radius:9px;background:${on ? 'rgba(255,193,69,.28)' : 'rgba(0,0,0,.45)'};border:1.5px solid ${on ? '#ffc145' : 'rgba(255,255,255,.14)'};display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative"><span style="position:absolute;left:5px;top:3px;opacity:.6;font-size:10px">${n}</span><span style="font-size:${wide ? 13 : 19}px;line-height:1.1">${icon}</span><span style="font-size:9.5px;opacity:.8">${sub || ''}</span></div>`;
    let h = cell(1, '✊', '', !held && w === 'fists') + cell(2, '🔫', am.pistol ?? '', !held && w === 'pistol') + cell(3, '🔫', am.smg != null ? 'SMG ' + am.smg : 'SMG', !held && w === 'smg');
    for (let i = 0; i < 5; i++) { const k = this.slots[i]; h += cell(i + 4, k ? ITEMS[k].icon : '', k ? ITEMS[k].name.split(' ')[0] : '', this.sel === i && !!k); }
    h += cell(9, '$' + Math.floor(G.cash).toLocaleString(), 'cash', false, true) + cell(0, '$' + Math.floor(G.bank || 0).toLocaleString(), 'bank', false, true);
    if (h !== this._h) { this._h = h; this.bar.innerHTML = h; }
  }
  select(i) {
    const G = this.G; if (!this.slots[i]) { G.hud.note(`Slot ${i + 4} is empty. Pick things up with E.`); return; }
    this.sel = i; if (G.weapon !== 'fists') { G.weapon = 'fists'; } this.attach(); G.audio.click?.();
  }
  deselect() { this.sel = null; this.attach(); }
  attach() {
    const ch = this.G.playerChar(); if (this.held) { this.held.parent?.remove(this.held); this.held = null; }
    const k = this.holding(); if (!k || !ch) return; ch.attachWeapon(null);
    const hand = ch.bones.RightHand; if (!hand) return;
    const g = meshFor(k); hand.updateWorldMatrix(true, false); const ws = new THREE.Vector3(); hand.getWorldScale(ws); const rs = ch.root.scale.x;
    g.scale.setScalar((rs / ws.x) * (ITEMS[k].heavy ? 0.8 : 1)); g.position.set(0, 0.06 / ws.x * rs, 0.04 / ws.x * rs); hand.add(g); this.held = g; this.heldCh = ch;
  }
  add(kind) { const i = this.slots.indexOf(null); if (i < 0) { this.G.hud.note('Your hands are full (slots 4 to 8). Drop something with Z.'); return false; } this.slots[i] = kind; this.select(i); this.save(); return true; }
  take() { const k = this.holding(); if (!k) return null; this.slots[this.sel] = null; this.sel = null; this.attach(); this.save(); return k; }
  save() { this.G.save.hands = this.slots.slice(); this.G.persist?.(); this.render(); }
  // ---------------------------------------------------------------- world pickups
  spawnNear(p) {
    for (let t = 0; t < 6; t++) {
      const vertical = Math.random() < 0.5, side = Math.random() < 0.5 ? 1 : -1, along = rand(-60, 60);
      let x, z;
      if (vertical) { x = roadCoord(nearestRoadIndex(p.x + rand(-60, 60))) + side * rand(8.6, 10.4); z = p.z + along; }
      else { z = roadCoord(nearestRoadIndex(p.z + rand(-60, 60))) + side * rand(8.6, 10.4); x = p.x + along; }
      const d = Math.hypot(x - p.x, z - p.z); if (d < 22 || d > 75 || isWater(x, z)) continue;
      const kind = pick(SPAWN), m = meshFor(kind); m.position.set(x, Math.max(0, heightAt(x, z)), z); m.rotation.y = Math.random() * 6.28; this.G.scene.add(m);
      this.world.push({ kind, m }); return;
    }
  }
  drop(kind, pos) { const m = meshFor(kind); m.position.set(pos.x, Math.max(0, heightAt(pos.x, pos.z)), pos.z); this.G.scene.add(m); this.world.push({ kind, m, dropped: true }); }
  // ---------------------------------------------------------------- per frame; otherHelp = a prompt something else already owns
  update(dt, otherHelp) {
    const G = this.G, ch = G.playerChar(), p = ch.pos, K = G.keysOnce, onFoot = !G.inCar() && !ch.dead && !ch.swimming && G.state === 'play';
    if (this.heldCh && this.heldCh !== ch) this.deselect(); // switched character
    // keep a few things lying around near you; clear the far ones
    this.spawnT -= dt; if (this.spawnT <= 0 && onFoot) { this.spawnT = 1.5; if (this.world.length < 16) this.spawnNear(p); }
    for (let i = this.world.length - 1; i >= 0; i--) { const w = this.world[i]; if (Math.hypot(w.m.position.x - p.x, w.m.position.z - p.z) > 140) { G.scene.remove(w.m); this.world.splice(i, 1); } }
    this.updateFlying(dt);
    // hotbar keys (not while talking, typing, or ordering at a counter)
    const talking = G.social?.talk || G.typing, counter = (G.activities?.atCounter && G.t - G.activities.atCounter < 0.25) || (otherHelp && /<b>[4-8]<\/b>/.test(otherHelp)); // shop counters own 4-8
    if (!talking && onFoot) {
      for (let i = 0; i < 5; i++) { const key = 'Digit' + (i + 4); if (K.has(key) && !counter) { if (this.sel === i) this.deselect(); else this.select(i); } }
      if (K.has('Digit1') || K.has('Digit2') || K.has('Digit3')) this.deselect();
      if (K.has('KeyZ') && this.holding()) { const k = this.take(); this.drop(k, { x: p.x + Math.sin(ch.yaw) * 0.6, z: p.z + Math.cos(ch.yaw) * 0.6 }); G.hud.note(`Dropped the ${ITEMS[k].name.toLowerCase()}.`); }
    }
    const held = this.holding();
    if (held && onFoot && !talking && G.state === 'play') {
      if (G.mouse.lOnce && !G.wheelOpen && !G.phoneOpen?.()) this.throwHeld();
      else if (G.mouse.rOnce && ITEMS[held].use) this.useHeld();
    }
    if (G.weapon !== 'fists' && this.sel != null) this.deselect();
    this.render();
    // pickup prompt
    if (!onFoot || otherHelp || talking) return null;
    let best = null, bd = 1.7; for (const w of this.world) { const d = Math.hypot(w.m.position.x - p.x, w.m.position.z - p.z); if (d < bd) { bd = d; best = w; } }
    if (!best) return held ? `Holding <b>${ITEMS[held].name}</b> · <b>LMB</b> throw${ITEMS[held].use ? ` · <b>RMB</b> ${ITEMS[held].use}` : ''}${ITEMS[held].gift ? ' · give it while talking (9)' : ''} · <b>Z</b> drop` : null;
    if (K.has('KeyE')) { if (this.add(best.kind)) { G.scene.remove(best.m); this.world.splice(this.world.indexOf(best), 1); G.audio.click?.(); } return null; }
    return `Press <b>E</b> to pick up the <b>${ITEMS[best.kind].name.toLowerCase()}</b>`;
  }
  useHeld() {
    const G = this.G, k = this.holding(), d = ITEMS[k], ch = G.playerChar();
    ch.health = Math.min(100, ch.health + d.heal); G.life?.eat?.(d.use === 'eat' ? 0.03 : 0.008); this.take();
    G.hud.note(d.use === 'eat' ? `You eat the ${d.name.toLowerCase()}. +${d.heal} health.` : `You drink the ${d.name.toLowerCase()}. +${d.heal} health.`); G.audio.click?.();
  }
  // gift to whoever you're talking to (social calls this)
  giveTo(P) { const k = this.holding(); if (!k || !ITEMS[k].gift) return null; this.take(); return { kind: k, name: ITEMS[k].name, value: ITEMS[k].gift }; }
  throwHeld() {
    const G = this.G, ch = G.playerChar(), k = this.take(); if (!k) return;
    const d = ITEMS[k], cam = G._camObj, dir = new THREE.Vector3(); cam.getWorldDirection(dir);
    const sp = d.heavy ? 10 : 17, m = meshFor(k);
    const start = new THREE.Vector3(ch.pos.x + Math.sin(ch.yaw) * 0.5, ch.pos.y + 1.5, ch.pos.z + Math.cos(ch.yaw) * 0.5);
    m.position.copy(start); G.scene.add(m); ch.yaw = Math.atan2(dir.x, dir.z);
    this.flying.push({ k, m, vel: new THREE.Vector3(dir.x * sp, Math.max(dir.y * sp, 0) + 4.2, dir.z * sp), t: 0, spin: new THREE.Vector3(rand(-8, 8), rand(-8, 8), rand(-8, 8)), hits: new Set() });
    G.audio.tone?.('triangle', 260, 140, 0.12, 0.05);
  }
  updateFlying(dt) {
    const G = this.G;
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const f = this.flying[i], d = ITEMS[f.k], m = f.m, prev = m.position.clone(); f.t += dt;
      f.vel.y -= 15 * dt; m.position.addScaledVector(f.vel, dt); m.rotation.x += f.spin.x * dt; m.rotation.y += f.spin.y * dt; m.rotation.z += f.spin.z * dt;
      // people
      for (const q of [...(G.npcs?.peds || []), ...(G.npcs?.cops || [])]) {
        if (q.ch.dead || f.hits.has(q)) continue; const dx = q.ch.pos.x - m.position.x, dz = q.ch.pos.z - m.position.z;
        if (dx * dx + dz * dz < 0.5 && m.position.y < q.ch.pos.y + 1.9 && m.position.y > q.ch.pos.y + 0.2) {
          f.hits.add(q); q.ch.health -= d.dmg; G.audio.punch?.(); G.fx?.blood?.(m.position.clone());
          if (q.ch.health <= 0) { q.ch.die(f.vel.clone().normalize()); G.wanted.crime(q.cop ? 'copAssault' : 'murder', q.ch.pos, {}); }
          else { G.npcs.scare?.(q.ch.pos, 10, G.playerChar(), q); if (q.cop || d.dmg >= 10) G.wanted.crime(q.cop ? 'copAssault' : 'assault', q.ch.pos, {}); }
          f.vel.multiplyScalar(-0.2);
        }
      }
      // walls and cars
      if (G.world.col && !G.world.col.los(prev.x, prev.z, m.position.x, m.position.z)) { m.position.x = prev.x; m.position.z = prev.z; f.vel.x *= -0.3; f.vel.z *= -0.3; if (d.shatter) { this.land(i, true); continue; } }
      for (const v of G.vehicles) { if (Math.hypot(v.pos.x - m.position.x, v.pos.z - m.position.z) < 2 && m.position.y < 1.6 && !f.hits.has(v)) { f.hits.add(v); G.audio.tone?.('square', 180, 90, 0.08, 0.06); f.vel.multiplyScalar(-0.25); if (d.shatter) { this.land(i, true); break; } } }
      if (!this.flying.includes(f)) continue;
      const gy = Math.max(0, heightAt(m.position.x, m.position.z));
      if (m.position.y <= gy) {
        m.position.y = gy;
        if (d.shatter) { this.land(i, true); continue; }
        if (d.bounce && Math.abs(f.vel.y) > 2) { f.vel.y = -f.vel.y * d.bounce; f.vel.x *= 0.8; f.vel.z *= 0.8; G.audio.tone?.('sine', 120, 80, 0.06, 0.05); continue; }
        this.land(i, false);
      }
      if (f.t > 8) this.land(i, false);
    }
  }
  land(i, smash) {
    const G = this.G, f = this.flying[i]; this.flying.splice(i, 1);
    if (smash) { G.scene.remove(f.m); G.audio.tone?.('square', 1800, 900, 0.09, 0.07); G.audio.tone?.('triangle', 2600, 1400, 0.12, 0.05); for (let k = 0; k < 6; k++) G.fx?.emit?.(f.m.position.clone().setY(f.m.position.y + 0.1), 0x9fe0a0, 0.25, 0.5, new THREE.Vector3(rand(-2, 2), rand(1, 3), rand(-2, 2)), 1, 0.5); G.npcs?.scare?.(f.m.position, 12, G.playerChar()); return; }
    f.m.rotation.set(0, f.m.rotation.y, 0); this.world.push({ kind: f.k, m: f.m, dropped: true });
  }
}
