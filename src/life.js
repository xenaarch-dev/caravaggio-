// CARAVAGGIO v5 "life" systems, modelled on what GTA 6 players praised at launch:
// fuel + engine health, gas stations, body shape + stamina, scheduled buses you can ride,
// shop opening hours, a feed that reacts to what you do, chase music, real headlight beams.
import * as THREE from 'three';
import { roadCoord, clamp, lerp, rand, pick, wrapAngle, districtName } from './config.js';
import { Vehicle } from './vehicles.js';

const $ = id => document.getElementById(id);

// ---------- opening hours ----------
export const HOURS = { cafe: [6, 24], diner: [0, 24], bar: [16, 28], mall: [10, 22], clothes: [10, 21], gym: [5, 23], fuel: [0, 24] };
export function isOpen(kind, h) {
  const r = HOURS[kind] || [0, 24]; if (r[0] === 0 && r[1] === 24) return true;
  const t = h < r[0] && r[1] > 24 ? h + 24 : h; return t >= r[0] && t < r[1];
}
const fmt = h => { h = h % 24; return `${String(Math.floor(h)).padStart(2, '0')}:00`; };

// ---------- gas stations ----------
const STATIONS = [[3, 5], [7, 10], [11, 4], [13, 12], [5, 14], [9, 7]];

// ---------- bus line (a rectangle loop through downtown, driven on the right) ----------
const LOOP = [[4, 4], [10, 4], [10, 10], [4, 10]];

export class Life {
  constructor(G) {
    this.G = G; const save = G.save;
    save.body = save.body || [{ weight: 0.15, muscle: 0.2 }, { weight: 0.22, muscle: 0.4 }];
    this.stamina = 100; this.feedCd = 0; this.chaseT = 0; this.lastStars = 0;
    this.buildUI(); this.buildStations(); this.buildBusLine(); this.buildHeadlights();
    this.music = new ChaseMusic(G);
  }
  // ---------- UI ----------
  buildUI() {
    if ($('carpanel')) return;
    const d = document.createElement('div'); d.id = 'carpanel'; d.className = 'hud';
    d.innerHTML = '<div class="row"><span>FUEL</span><div class="bar"><i id="fuelbar"></i></div></div><div class="row"><span>ENGINE</span><div class="bar"><i id="engbar"></i></div></div>';
    document.body.appendChild(d);
    const s = document.createElement('div'); s.id = 'stamina'; s.className = 'hud'; s.innerHTML = '<i></i>'; document.body.appendChild(s);
    const st = document.createElement('style');
    st.textContent = `#carpanel{position:fixed;right:24px;bottom:150px;width:170px;display:none;font:700 10px Inter;letter-spacing:.12em;color:#fff;text-shadow:0 1px 2px #000;z-index:5}
#carpanel .row{display:flex;align-items:center;gap:8px;margin:4px 0}#carpanel span{width:52px;opacity:.85}
#carpanel .bar{flex:1;height:6px;background:rgba(0,0,0,.55);border-radius:3px;overflow:hidden}#carpanel i{display:block;height:100%;background:#ffc145;border-radius:3px}
#carpanel #engbar{background:#3ecf6a}#stamina{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);width:160px;height:4px;background:rgba(0,0,0,.5);border-radius:2px;display:none;z-index:5}
#stamina i{display:block;height:100%;background:#9fe3ff;border-radius:2px}`;
    document.head.appendChild(st);
  }
  // ---------- gas stations ----------
  buildStations() {
    const G = this.G; this.stations = [];
    const canopyM = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.5 }), trimM = new THREE.MeshStandardMaterial({ color: 0xff4f8b, roughness: 0.4, emissive: 0xff4f8b, emissiveIntensity: 0.4 });
    const pumpM = new THREE.MeshStandardMaterial({ color: 0x2a3036, roughness: 0.4, metalness: 0.4 }), screenM = new THREE.MeshBasicMaterial({ color: 0x29e7ff, toneMapped: false });
    const lightM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    for (const [i, j] of STATIONS) {
      const x = roadCoord(i) + 8.2, z = roadCoord(j) + 45;
      const g = new THREE.Group(); g.position.set(x, 0, z);
      for (const dz of [-2.2, 2.2]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.55, 0.42), pumpM); p.position.set(0, 0.78, dz); p.castShadow = true; g.add(p);
        const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), screenM); sc.position.set(-0.28, 1.15, dz); sc.rotation.y = -Math.PI / 2; g.add(sc);
      }
      for (const [px, pz] of [[0.6, -4], [0.6, 4]]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4.4, 8), canopyM); post.position.set(px, 2.2, pz); g.add(post); }
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.35, 10), canopyM); canopy.position.set(-1.6, 4.5, 0); canopy.castShadow = true; g.add(canopy);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.16, 10.1), trimM); trim.position.set(-1.6, 4.28, 0); g.add(trim);
      const under = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 8.5), lightM); under.rotation.x = Math.PI / 2; under.position.set(-1.6, 4.31, 0); under.scale.setScalar(0.98); g.add(under);
      // price sign
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 320; const c = cv.getContext('2d');
      c.fillStyle = '#111317'; c.fillRect(0, 0, 256, 320); c.fillStyle = '#ff4f8b'; c.fillRect(0, 0, 256, 70); c.fillStyle = '#fff'; c.font = '900 34px Inter'; c.textAlign = 'center'; c.fillText('SOLANA FUEL', 128, 48);
      c.font = '800 28px Inter'; c.fillStyle = '#9fe3ff'; c.fillText('REGULAR', 128, 130); c.fillStyle = '#ffc145'; c.font = '900 64px Inter'; c.fillText('3.49', 128, 200); c.fillStyle = '#fff'; c.font = '700 22px Inter'; c.fillText('OPEN 24 HOURS', 128, 280);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); sign.position.set(-0.2, 3.6, 5.8); sign.rotation.y = -Math.PI / 2; g.add(sign);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 6), pumpM); pole.position.set(0, 1.3, 5.8); g.add(pole);
      G.scene.add(g); this.stations.push({ x: x - 3.2, z, g, under });
    }
  }
  nearStation(p, r = 7) { return this.stations.find(s => Math.hypot(s.x - p.x, s.z - p.z) < r); }
  // ---------- buses ----------
  stopPoint(k) { // midpoint of loop edge k, kerb side, plus heading
    const a = LOOP[k], b = LOOP[(k + 1) % LOOP.length];
    const ax = roadCoord(a[0]), az = roadCoord(a[1]), bx = roadCoord(b[0]), bz = roadCoord(b[1]);
    const dx = Math.sign(bx - ax), dz = Math.sign(bz - az); const rx = -dz, rz = dx; // right of travel (matches traffic lanes)
    return { x: (ax + bx) / 2 + rx * 4.2, z: (az + bz) / 2 + rz * 4.2, h: Math.atan2(dx, dz), side: [rx, rz] };
  }
  waypoints() {
    const pts = [];
    for (let k = 0; k < LOOP.length; k++) {
      const a = LOOP[k], b = LOOP[(k + 1) % LOOP.length];
      const ax = roadCoord(a[0]), az = roadCoord(a[1]), bx = roadCoord(b[0]), bz = roadCoord(b[1]);
      const dx = Math.sign(bx - ax), dz = Math.sign(bz - az), rx = -dz, rz = dx, L = 3.2;
      pts.push({ x: ax + dx * 14 + rx * L, z: az + dz * 14 + rz * L });
      const s = this.stopPoint(k); pts.push({ x: s.x, z: s.z, stop: k });
      pts.push({ x: bx - dx * 14 + rx * L, z: bz - dz * 14 + rz * L });
    }
    return pts;
  }
  buildBusLine() {
    const G = this.G; this.buses = []; this.stops = []; this.wp = this.waypoints();
    const poleM = new THREE.MeshStandardMaterial({ color: 0x3a4048, metalness: 0.5, roughness: 0.4 });
    for (let k = 0; k < LOOP.length; k++) {
      const s = this.stopPoint(k), g = new THREE.Group();
      g.position.set(s.x + s.side[0] * 2.6, 0, s.z + s.side[1] * 2.6);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 6), poleM); pole.position.y = 1.4; g.add(pole);
      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const c = cv.getContext('2d');
      c.fillStyle = '#29e7ff'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.fillStyle = '#111317'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.fillText('BUS', 64, 62); c.font = '800 24px Inter'; c.fillText('LINE 1', 64, 94);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const sign = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })); sign.position.y = 2.75; sign.rotation.y = s.h; g.add(sign);
      G.scene.add(g); this.stops.push({ ...s, k });
    }
    for (let n = 0; n < 3; n++) {
      const v = new Vehicle('bus', G.scene); const start = (n * 4) % this.wp.length; const p = this.wp[start];
      v.pos.set(p.x, 0, p.z); v.role = 'bus'; v.mode = 'bus'; v.locked = true; v.bus = { wi: (start + 1) % this.wp.length, wait: 0 }; v.health = 3000;
      v.heading = Math.atan2(this.wp[v.bus.wi].x - p.x, this.wp[v.bus.wi].z - p.z);
      G.vehicles.push(v); this.buses.push(v);
    }
  }
  driveBus(v, dt) {
    const G = this.G, b = v.bus, t = this.wp[b.wi];
    if (v.health <= 0) { v.throttle = 0; v.brake = 1; return; }
    const dx = t.x - v.pos.x, dz = t.z - v.pos.z, dist = Math.hypot(dx, dz);
    const want = Math.atan2(dx, dz), err = wrapAngle(want - v.heading);
    // obstacle ahead (cars, the player) -> brake
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading); let block = false;
    for (const o of G.vehicles) { if (o === v) continue; const ox = o.pos.x - v.pos.x, oz = o.pos.z - v.pos.z; const ahead = ox * fx + oz * fz, lat = Math.abs(ox * fz - oz * fx); if (ahead > 2 && ahead < 15 && lat < 2.6) { block = true; break; } }
    const pc = G.playerChar(); if (!G.inCar() && !G.riding) { const ox = pc.pos.x - v.pos.x, oz = pc.pos.z - v.pos.z; const ahead = ox * fx + oz * fz, lat = Math.abs(ox * fz - oz * fx); if (ahead > 2 && ahead < 10 && lat < 2) block = true; }
    if (b.wait > 0) { b.wait -= dt; v.throttle = 0; v.brake = 1; v.steer = 0; if (b.wait <= 0) b.wi = (b.wi + 1) % this.wp.length; return; }
    v.steer = clamp(err * 1.6, -1, 1);
    const slow = t.stop !== undefined ? clamp(dist / 25, 0.25, 1) : Math.abs(err) > 0.4 ? 0.45 : 1;
    const target = 14 * slow;
    v.throttle = block ? 0 : v.speed < target ? 0.55 : 0; v.brake = block ? 1 : v.speed > target + 2 ? 0.4 : 0;
    if (dist < (t.stop !== undefined ? 2.5 : 6)) { if (t.stop !== undefined) { b.wait = 6; b.atStop = t.stop; } else b.wi = (b.wi + 1) % this.wp.length; }
    else b.atStop = -1;
  }
  // ---------- headlight beams (player car at night) ----------
  buildHeadlights() {
    const s = this.beam = new THREE.SpotLight(0xfff2dc, 0, 70, 0.42, 0.55, 1.4); s.castShadow = false;
    this.beamTarget = new THREE.Object3D(); s.target = this.beamTarget; this.G.scene.add(s, this.beamTarget);
  }
  // ---------- body ----------
  body() { return this.G.save.body[this.G.cur]; }
  eat(amount) { const b = this.body(); b.weight = clamp(b.weight + amount, 0, 1); this.G.persist?.(); if (b.weight > 0.6) this.G.hud.note('You feel heavier. The gym on Muscle Beach would help.'); }
  train(gain) { const b = this.body(); b.muscle = clamp(b.muscle + gain * 0.02, 0, 1); b.weight = clamp(b.weight - gain * 0.006, 0, 1); this.G.persist?.(); }
  staminaMax() { const b = this.body(); return 100 + b.muscle * 60 - b.weight * 45; }
  canSprint() { return this.stamina > 4; }
  applyShape(ch, b) {
    const B = ch.bones; if (!B) return;
    const w = b.weight, m = b.muscle;
    const torso = 1 + w * 0.26 + m * 0.08, depth = 1 + w * 0.34 + m * 0.05, arm = 1 + m * 0.22 + w * 0.1, thigh = 1 + w * 0.18 + m * 0.08;
    const set = (n, x, y, z) => { const o = B[n]; if (o) o.scale.set(x, y, z); };
    set('Spine1', torso, 1, depth); set('Neck', 1 / torso, 1, 1 / depth); set('LeftShoulder', 1 / torso, 1, 1 / depth); set('RightShoulder', 1 / torso, 1, 1 / depth);
    set('LeftArm', arm, 1, arm); set('RightArm', arm, 1, arm); set('LeftForeArm', 1 / arm * (1 + m * 0.08), 1, 1 / arm * (1 + m * 0.08)); set('RightForeArm', 1 / arm * (1 + m * 0.08), 1, 1 / arm * (1 + m * 0.08));
    set('LeftUpLeg', thigh, 1, thigh); set('RightUpLeg', thigh, 1, thigh); set('LeftLeg', 1 / thigh, 1, 1 / thigh); set('RightLeg', 1 / thigh, 1, 1 / thigh);
  }
  // ---------- living city: hours ----------
  closedMsg(kind, name) {
    const h = this.G.hours; if (isOpen(kind, h)) return null;
    const r = HOURS[kind]; return `<b>${name}</b> is closed. Opens at ${fmt(r[0])}.`;
  }
  // ---------- reactive feed + radio bulletins ----------
  post(user, text, bulletin) {
    const G = this.G; if (!G.feed) return;
    G.feed.posts.unshift({ user, text, t: G.t }); if (G.feed.posts.length > 60) G.feed.posts.length = 60;
    G.hud.note(`📱 @${user}: ${text}`);
    if (bulletin) setTimeout(() => G.hud.note(`📻 ${bulletin}`), 2600);
  }
  onCrime(type, pos) {
    const G = this.G; if (this.feedCd > 0) return; const where = districtName(pos.x, pos.z);
    const lines = {
      murder: [['vicewatch', `Shots fired, someone down near ${where}. Stay inside.`, `Breaking: police investigating a fatal shooting in ${where}.`]],
      robbery: [['solana.scanner', `Store hit in ${where}. Suspect fled on foot.`, `A convenience store in ${where} was robbed in the last hour.`]],
      carjack: [['dashcam_dan', `Just watched someone get dragged out of their car in ${where}. Unreal.`, null]],
      copAssault: [['thinblue_solana', `Officer attacked in ${where}. Every unit responding.`, `Police say an officer was assaulted in ${where}; a large search is underway.`]],
      theft: [['carspotter305', `Somebody just lifted a car in ${where}, alarm still going.`, null]],
    }[type]; if (!lines) return;
    const [u, t, b] = pick(lines); this.post(u, t, b); this.feedCd = 45;
  }
  onCrash(speed, pos) {
    if (this.feedCd > 0 || speed < 22) return; const G = this.G; const where = districtName(pos.x, pos.z);
    this.post(pick(['dashcam_dan', 'vicewatch', 'traffic.leonida']), `Huge wreck in ${where} just now. Someone was flying.`, `Traffic: a serious collision is slowing roads around ${where}.`); this.feedCd = 40;
  }
  // ---------- per-frame ----------
  update(dt) {
    const G = this.G; this.feedCd -= dt;
    // buses
    for (const v of this.buses) if (v.mode === 'bus') this.driveBus(v, dt);
    this.updateRiding(dt);
    // fuel + engine
    const car = G.inCar(); const panel = $('carpanel');
    if (car && !car.m.boat) {
      if (car.fuel === undefined) car.fuel = rand(0.35, 0.9);
      const burn = 0.00035 + Math.abs(car.throttle) * 0.0018 * (0.4 + clamp(Math.abs(car.speed) / car.m.top, 0, 1));
      const before = car.fuel; car.fuel = Math.max(0, car.fuel - burn * dt);
      if (before > 0.15 && car.fuel <= 0.15) G.hud.note('Fuel low. Solana Fuel stations are marked ⛽ on the map.');
      if (before > 0 && car.fuel <= 0) G.hud.note('Out of fuel. Push it to a station or find another ride.');
      panel.style.display = 'block'; $('fuelbar').style.width = (car.fuel * 100).toFixed(1) + '%';
      const eh = clamp(car.health / 1000, 0, 1); const eb = $('engbar'); eb.style.width = (eh * 100).toFixed(1) + '%'; eb.style.background = eh > 0.6 ? '#3ecf6a' : eh > 0.3 ? '#ffc145' : '#ff4a3d';
      // engine smoke when badly damaged
      if (eh < 0.3 && Math.random() < dt * 14) { const f = new THREE.Vector3(Math.sin(car.heading), 0, Math.cos(car.heading)); G.fx.emit(car.pos.clone().addScaledVector(f, car.lenHalf * 0.75).setY(1.1), eh < 0.15 ? 0x222222 : 0x8a8a8a, 0.5, 1.6, new THREE.Vector3(rand(-0.4, 0.4), rand(1, 1.8), rand(-0.4, 0.4)), -0.2, 0.5); }
      // refuel
      const st = this.nearStation(car.pos);
      if (st && Math.abs(car.speed) < 0.6 && car.fuel < 0.995) {
        this.help = `<b>Solana Fuel</b> · $3.49 a gallon<br>Hold <b>E</b> to refuel (${Math.round(car.fuel * 100)}%)`;
        if (G.keys.has('KeyE')) { const add = Math.min(1 - car.fuel, dt * 0.18), cost = add * 140; if (G.cash >= cost) { car.fuel += add; G.cash -= cost; G.audio.tick?.(); } else this.help = 'Not enough cash to refuel.'; }
      } else this.help = null;
      // headlights
      const night = G.night > 0.3 || car.lights; this.beam.intensity = night ? 60 : 0;
      const f = new THREE.Vector3(Math.sin(car.heading), 0, Math.cos(car.heading));
      this.beam.position.copy(car.pos).addScaledVector(f, car.lenHalf).setY(0.8); this.beamTarget.position.copy(car.pos).addScaledVector(f, car.lenHalf + 22).setY(0);
    } else { panel.style.display = 'none'; this.beam.intensity = 0; this.help = null; }
    // stations glow at night
    for (const s of this.stations) s.under.material.color.setScalar(G.night > 0.3 ? 2.2 : 0.9);
    // stamina
    const sbar = $('stamina'); const max = this.staminaMax();
    const sprinting = !car && !G.riding && (G.keys.has('ShiftLeft') || G.keys.has('ShiftRight')) && (G.keys.has('KeyW') || G.keys.has('KeyA') || G.keys.has('KeyS') || G.keys.has('KeyD'));
    this.stamina = clamp(this.stamina + (sprinting ? -16 : 11) * dt, 0, max);
    sbar.style.display = this.stamina < max - 0.5 ? 'block' : 'none'; sbar.firstChild.style.width = (this.stamina / max * 100) + '%';
    // body decay (muscle fades without training, about 1% per in-game day) + live shape
    const b = this.body(); b.muscle = Math.max(0.05, b.muscle - dt * 0.000012);
    for (let i = 0; i < G.players.length; i++) this.applyShape(G.players[i].ch, G.save.body[i] || b);
    // wanted-driven chase feed + music
    const stars = G.wanted.level;
    if (stars >= 3) { this.chaseT += dt; if (this.chaseT > 25 && this.feedCd <= 0) { this.post('vicewatch', `News chopper is live over a ${stars}-star chase right now.`, `Live: police are in pursuit across Solana; avoid the area.`); this.feedCd = 70; this.chaseT = 0; } } else this.chaseT = 0;
    this.music.update(dt, stars);
  }
  updateRiding(dt) {
    const G = this.G, pc = G.playerChar();
    if (G.riding) {
      if (G.riding.kind === 'tram') return;
      const v = G.riding; pc.pos.copy(v.pos); pc.root.visible = false;
      if (v.bus.wait > 0 && v.bus.atStop >= 0) { this.help = `<b>Bus Line 1</b> · Stop ${v.bus.atStop + 1}<br>Press <b>E</b> to get off`; if (G.keysOnce.has('KeyE')) this.alight(); }
      else this.help = `<b>Bus Line 1</b> · Next stop ${(this.wp[v.bus.wi].stop ?? '') === '' ? '' : this.wp[v.bus.wi].stop + 1}`;
      return;
    }
    if (G.inCar()) return;
    for (const v of this.buses) {
      if (v.bus.wait <= 0 || v.bus.atStop < 0) continue;
      if (Math.hypot(v.pos.x - pc.pos.x, v.pos.z - pc.pos.z) < 7) {
        this.help = `<b>Bus Line 1</b> pulling in<br>Press <b>E</b> to board ($3)`;
        if (G.keysOnce.has('KeyE')) { if (G.cash >= 3) { G.cash -= 3; G.riding = v; v.bus.wait = Math.max(v.bus.wait, 1.5); G.hud.note('Fare paid. Enjoy the ride. Press E at a stop to get off.'); G.audio.cash?.(); } else G.hud.note('You need $3 for the fare.'); }
        return;
      }
    }
  }
  alight() {
    const G = this.G, v = G.riding, pc = G.playerChar(); const s = this.stopPoint(v.bus.atStop);
    pc.pos.set(v.pos.x + s.side[0] * 3.2, 0, v.pos.z + s.side[1] * 3.2); pc.root.visible = true; G.riding = null; this.help = null;
  }
}

// ---------- chase music: a procedural intensity layer that rises with the wanted level ----------
class ChaseMusic {
  constructor(G) { this.G = G; this.level = 0; this.next = 0; this.step = 0; this.out = null; }
  ensure() {
    const ctx = this.G.audio.ctx; if (!ctx) return false;
    if (!this.out) { this.out = ctx.createGain(); this.out.gain.value = 0; this.out.connect(ctx.destination); this.next = ctx.currentTime + 0.1; }
    return true;
  }
  update(dt, stars) {
    if (!this.ensure()) return; const ctx = this.G.audio.ctx;
    const want = stars <= 0 ? 0 : 0.12 + Math.min(stars, 6) * 0.05; this.level = lerp(this.level, want, 1 - Math.exp(-dt * (want > this.level ? 1.5 : 0.6)));
    this.out.gain.setTargetAtTime(this.level, ctx.currentTime, 0.2);
    if (this.level < 0.01) { this.next = ctx.currentTime + 0.05; return; }
    const bpm = 112 + Math.min(stars, 6) * 8, sx = 60 / bpm / 4;
    while (this.next < ctx.currentTime + 0.25) {
      const s = this.step % 16, t = this.next;
      if (s % 4 === 0) this.kick(t);
      if (s % 2 === 1 && stars >= 2) this.hat(t, s % 4 === 3 ? 0.5 : 0.25);
      if ([0, 3, 6, 10, 12].includes(s)) this.bass(t, [41.2, 41.2, 49, 55, 36.7][[0, 3, 6, 10, 12].indexOf(s)] * (stars >= 4 ? 2 : 1), sx * 1.6);
      if (stars >= 3 && s === 8) this.stab(t);
      this.step++; this.next += sx;
    }
  }
  env(t, a, d, peak = 1) { const g = this.G.audio.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); g.connect(this.out); return g; }
  kick(t) { const c = this.G.audio.ctx, o = c.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); o.connect(this.env(t, 0.003, 0.22, 0.9)); o.start(t); o.stop(t + 0.3); }
  hat(t, v) { const c = this.G.audio.ctx, n = c.createBufferSource(); const b = c.createBuffer(1, 2205, 44100); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; n.buffer = b; const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000; n.connect(f); f.connect(this.env(t, 0.002, 0.04, v)); n.start(t); }
  bass(t, f0, len) { const c = this.G.audio.ctx, o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f0; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(160, t + len); o.connect(f); f.connect(this.env(t, 0.01, len, 0.35)); o.start(t); o.stop(t + len + 0.05); }
  stab(t) { const c = this.G.audio.ctx; for (const f0 of [220, 261.6, 329.6]) { const o = c.createOscillator(); o.type = 'square'; o.frequency.value = f0; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; o.connect(f); f.connect(this.env(t, 0.005, 0.18, 0.08)); o.start(t); o.stop(t + 0.25); } }
}
