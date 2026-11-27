import { ISLANDS, heightAt, WATER_Y } from './terrain.js';
import { S, N, ORIGIN, CITY_MIN, CITY_MAX, BEACH_X, SEA_X, SWAMP_X, roadCoord, districtOf, D, clamp } from './config.js';

const $ = id => document.getElementById(id);
export const STREETS_V = ['Seminole Way', 'Harbor Rd', 'Cypress Ave', 'Biscayne Blvd', 'Mango St', 'Palmetto Ave', 'Coral Way', 'Sunset Blvd', 'Royal Palm Ave', 'Hibiscus St', 'Flamingo Ave', 'Pelican Way', 'Lummus Ave', 'Collins Row', 'Espanola Ave', 'Meridian Ave', 'Ocean Drive'];
export const STREETS_H = Array.from({ length: N }, (_, i) => `${i * 2 + 1}${['st', 'nd', 'rd'][((i * 2 + 1) % 10) - 1] && ![11, 12, 13].includes(i * 2 + 1) ? ['st', 'nd', 'rd'][((i * 2 + 1) % 10) - 1] : 'th'} Street`);
export function streetAt(x, z) {
  const i = Math.round((x - ORIGIN) / S), j = Math.round((z - ORIGIN) / S);
  const dx = Math.abs(x - roadCoord(clamp(i, 0, N - 1))), dz = Math.abs(z - roadCoord(clamp(j, 0, N - 1)));
  if (x > BEACH_X + 6) return 'Solana Beach';
  if (dx < dz) return STREETS_V[clamp(i, 0, N - 1)]; return STREETS_H[clamp(j, 0, N - 1)];
}
export function crossStreet(x, z) { return `${STREETS_H[clamp(Math.round((z - ORIGIN) / S), 0, N - 1)]} & ${STREETS_V[clamp(Math.round((x - ORIGIN) / S), 0, N - 1)]}`; }

const MAP = { x0: -1000, x1: 1600, z0: -950, z1: 950, ppm: 1 };
export class HUD {
  constructor(G) {
    this.G = G; this.mm = $('mmc'); this.mmx = this.mm.getContext('2d');
    this.noteT = []; this.areaName = ''; this.lastStars = '';
    this.base = document.createElement('canvas'); this.base.width = (MAP.x1 - MAP.x0) * MAP.ppm; this.base.height = (MAP.z1 - MAP.z0) * MAP.ppm;
    this.mapZoom = 0.42; this.mapPan = { x: 0, z: 0 };
    this.starSvgs = [];
    for (let i = 0; i < 6; i++) { const d = document.createElement('div'); d.innerHTML = this.starSVG('off'); $('stars').appendChild(d); this.starSvgs.push(d); }
  }
  starSVG(kind) {
    const p = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z';
    const fill = kind === 'solid' ? '#fff' : kind === 'red' ? '#ff3b3b' : kind === 'flash' ? '#fff' : 'none';
    const stroke = kind === 'off' ? 'rgba(255,255,255,.18)' : kind === 'red' ? '#ff3b3b' : '#fff';
    return `<svg viewBox="0 0 24 24"><path d="${p}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }
  buildBaseMap(world) {
    const g = this.base.getContext('2d'); const W = this.base.width, H = this.base.height;
    const X = x => (x - MAP.x0) * MAP.ppm, Z = z => (z - MAP.z0) * MAP.ppm;
    g.fillStyle = '#1d2a22'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2b3d33'; g.fillRect(X(SWAMP_X), 0, X(BEACH_X) - X(SWAMP_X), H);
    for (let bj = 0; bj < 16; bj++) for (let bi = 0; bi < 16; bi++) { const d = districtOf(bi, bj); g.fillStyle = ['#3a3a44', '#34363e', '#383a3e', '#2f4234', '#353535', '#2f5a36'][d]; g.fillRect(X(roadCoord(bi)), Z(roadCoord(bj)), S * MAP.ppm, S * MAP.ppm); }
    { // coastline traced from the real terrain: sand where the land meets the sea, sea everywhere it's under water
      const img = g.getImageData(0, 0, W, H), d = img.data, st = 2;
      for (let py = 0; py < H; py += st) for (let px = 0; px < W; px += st) {
        const x = MAP.x0 + px / MAP.ppm, z = MAP.z0 + py / MAP.ppm; if (x < SWAMP_X) continue; const h = heightAt(x, z);
        let c = null; if (h < WATER_Y - 0.05) c = [15, 76, 106]; else if (h < -0.02 || x > BEACH_X) c = [216, 195, 154];
        if (!c) continue; for (let yy = 0; yy < st && py + yy < H; yy++) for (let xx = 0; xx < st && px + xx < W; xx++) { const k = ((py + yy) * W + px + xx) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; }
      }
      g.putImageData(img, 0, 0);
    }
    g.fillStyle = '#2f5a36'; for (const I of ISLANDS) { g.beginPath(); g.ellipse(X(I.x), Z(I.z), I.rx * 0.95 * MAP.ppm, I.rz * 0.95 * MAP.ppm, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#c9ccd3'; g.lineWidth = 10 * MAP.ppm; g.beginPath(); g.moveTo(X(720), Z(0)); g.lineTo(X(1140), Z(0)); g.stroke(); g.beginPath(); g.moveTo(X(1255), Z(80)); g.lineTo(X(1255), Z(300)); g.stroke();
    g.beginPath(); g.ellipse(X(ISLANDS[0].x), Z(ISLANDS[0].z), ISLANDS[0].rx * 0.625 * MAP.ppm, ISLANDS[0].rz * 0.625 * MAP.ppm, 0, 0, 7); g.stroke();
    g.fillStyle = '#16302a'; g.fillRect(0, 0, X(SWAMP_X), H);
    g.fillStyle = '#4b4f5a'; for (const b of world.buildings) g.fillRect(X(b.x - b.w / 2), Z(b.z - b.d / 2), b.w * MAP.ppm, b.d * MAP.ppm);
    g.strokeStyle = '#c9ccd3'; g.lineWidth = 11 * MAP.ppm; g.lineCap = 'square';
    for (let i = 0; i < N; i++) { g.beginPath(); g.moveTo(X(roadCoord(i)), Z(CITY_MIN)); g.lineTo(X(roadCoord(i)), Z(CITY_MAX)); g.stroke(); g.beginPath(); g.moveTo(X(CITY_MIN), Z(roadCoord(i))); g.lineTo(X(CITY_MAX), Z(roadCoord(i))); g.stroke(); }
    g.strokeStyle = '#e8d38a'; g.lineWidth = 13 * MAP.ppm; g.beginPath(); g.moveTo(X(roadCoord(16)), Z(CITY_MIN)); g.lineTo(X(roadCoord(16)), Z(CITY_MAX)); g.stroke();
  }
  bubble(ch, text) {
    this.bubbles = this.bubbles || [];
    if (this.bubbles.length > 3) return;
    const el = document.createElement('div'); el.className = 'bub'; el.textContent = text; document.getElementById('bubbles').appendChild(el);
    this.bubbles.push({ ch, el, t: 4 });
  }
  updateBubbles(dt, camera) {
    if (!this.bubbles) return; const v = new (camera.position.constructor)();
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i]; b.t -= dt;
      if (b.t <= 0 || b.ch.dead) { b.el.remove(); this.bubbles.splice(i, 1); continue; }
      v.copy(b.ch.pos); v.y += 2.1; v.project(camera);
      const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      b.el.style.display = vis ? 'block' : 'none';
      b.el.style.left = ((v.x * 0.5 + 0.5) * innerWidth) + 'px'; b.el.style.top = ((-v.y * 0.5 + 0.5) * innerHeight) + 'px'; b.el.style.opacity = Math.min(1, b.t);
    }
  }
  show(on) { for (const id of ['tl', 'tr', 'mm']) $(id).style.display = on ? 'block' : 'none'; }
  help(html) { const h = $('help'); if (html) { h.innerHTML = html; h.style.display = 'block'; } else h.style.display = 'none'; }
  objective(html) { $('obj').innerHTML = html || ''; }
  note(text, t = 4) { const d = document.createElement('div'); d.textContent = text; $('note').appendChild(d); setTimeout(() => d.remove(), t * 1000); while ($('note').children.length > 3) $('note').firstChild.remove(); }
  area(name) { if (name === this.areaName) return; this.areaName = name; const a = $('areaT'); a.textContent = name; a.style.opacity = 1; clearTimeout(this._at); this._at = setTimeout(() => a.style.opacity = 0, 3500); }
  vehicle(name, maker) { const v = $('vehT'); v.innerHTML = `${name}<small>${maker.toUpperCase()}</small>`; v.style.opacity = 1; clearTimeout(this._vt); this._vt = setTimeout(() => v.style.opacity = 0, 3200); }
  radio(name) { const r = $('radio'); r.innerHTML = name === 'OFF' ? 'RADIO OFF' : `${name}<small>${name.startsWith('SUN') ? 'SYNTHWAVE · SOLANA' : 'REGGAETON · DEMBOW'}</small>`; r.style.opacity = 1; clearTimeout(this._rt); this._rt = setTimeout(() => r.style.opacity = 0, 2500); }
  big(text, sub, color, dur = 3.5) {
    const b = $('big'); b.querySelector('.t').textContent = text; b.querySelector('.t').style.color = color; b.querySelector('.t').style.textShadow = `0 4px 0 rgba(0,0,0,.6), 0 0 30px ${color}55`; b.querySelector('.s').textContent = sub || ''; b.style.opacity = 1; clearTimeout(this._bt); this._bt = setTimeout(() => b.style.opacity = 0, dur * 1000);
  }
  feedPop(post) { const d = document.createElement('div'); d.innerHTML = `<b>@${post.user}</b> on Glimpse<br>${post.text}${post.event ? '<br><span style="color:#2ad4c4;font-weight:800">P to open phone</span>' : ''}`; $('feedPop').appendChild(d); setTimeout(() => d.remove(), 7000); while ($('feedPop').children.length > 2) $('feedPop').firstChild.remove(); }
  fade(on) { $('fade').style.opacity = on ? 1 : 0; }
  flashStars() { $('stars').animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], { duration: 600, iterations: 3 }); }
  progress(v, label) { const p = $('prog'); if (v === null) { p.style.display = 'none'; return; } p.style.display = 'block'; $('progT').textContent = label; p.querySelector('i').style.width = (v * 100) + '%'; }
  lockpick(state) {
    const l = $('lock'); if (!state) { l.style.display = 'none'; return; } l.style.display = 'block';
    const label = l.firstElementChild, zone = l.querySelector('.zone'), needle = l.querySelector('.needle');
    if (state.kind === 'hotwire') { label.innerHTML = 'Hotwiring: hold <b>F</b>'; zone.style.left = '0%'; zone.style.width = (Math.min(1, state.p) * 100) + '%'; needle.style.display = 'none'; return; }
    if (state.kind === 'clone') { const A = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' }; label.innerHTML = 'Key cloner: ' + state.seq.map((k, i) => `<b style="font-size:18px;opacity:${i < state.i ? 0.3 : 1}">${A[k]}</b>`).join(' ') + ' &nbsp;·&nbsp; <b>E</b> smash'; zone.style.left = '0%'; zone.style.width = (Math.max(0, state.t / 5) * 100) + '%'; needle.style.display = 'none'; return; }
    label.innerHTML = 'Slim Jim: press <b>F</b> in the green. <b>E</b> to smash the window.'; needle.style.display = 'block';
    zone.style.left = (state.z0 * 100) + '%'; zone.style.width = ((state.z1 - state.z0) * 100) + '%'; needle.style.left = (state.x * 100) + '%';
  }
  shop(html) { const s = $('shop'); if (html) { s.innerHTML = html; s.style.display = 'block'; } else s.style.display = 'none'; }
  reticle(mode) { const r = $('reticle'); r.style.display = mode ? 'block' : 'none'; r.className = 'hud ' + (mode === 'aim' ? 'aim' : mode === 'hit' ? 'aim hit' : ''); }
  update(dt) {
    const G = this.G, P = G.player(), ch = P.ch, W = G.wanted;
    $('whoName').textContent = P.name.toUpperCase(); $('maskTag').textContent = G.mask ? '· MASKED' : '';
    $('hp').firstChild.style.width = clamp(ch.health, 0, 100) + '%'; $('ar').firstChild.style.width = clamp(ch.armor, 0, 100) + '%'; $('fo').firstChild.style.width = clamp(G.focus, 0, 100) + '%';
    const h = Math.floor(G.hours) % 24, m = Math.floor((G.hours % 1) * 60);
    const clock = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; $('clock').textContent = `${clock} · ${G.weather ? G.weather.label() : ''}`; $('phClock').textContent = clock;
    // stars
    const flashOn = Math.floor(G.t * 3) % 2 === 0;
    const kinds = []; for (let i = 0; i < 6; i++) { if (i >= W.level) kinds.push('off'); else if (W.status === 'seen') kinds.push('solid'); else if (W.status === 'lost') kinds.push(flashOn ? 'solid' : 'hollow'); else if (W.status === 'search') kinds.push('red'); else kinds.push('hollow'); }
    const key = kinds.join(); if (key !== this.lastStars) { this.lastStars = key; kinds.forEach((k, i) => this.starSvgs[i].innerHTML = this.starSVG(k)); }
    $('stars').style.visibility = W.level > 0 ? 'visible' : 'hidden';
    const d = W.desc4; const tags = W.level ? [d.face && 'FACE', d.clothes && 'CLOTHES', d.vehicle && 'VEHICLE', d.weapon && 'WEAPON'].filter(Boolean) : [];
    $('desc').innerHTML = tags.map(t => `<span>${t}</span>`).join('');
    $('cash').innerHTML = `$${Math.floor(G.cash).toLocaleString()}<small>BANK $${Math.floor(G.bank).toLocaleString()}</small>`;
    const wn = { fists: 'FISTS', pistol: 'PISTOL', smg: 'SMG' }[G.weapon];
    $('weap').innerHTML = G.weapon === 'fists' ? 'FISTS' : `${wn}<b>${G.ammo[G.weapon]}</b>`;
    const pp = G.playerPos(); $('street').textContent = streetAt(pp.x, pp.z);
    const wp = G.waypoint; $('objDist').textContent = wp ? `${Math.round(Math.hypot(wp.x - pp.x, wp.z - pp.z))} m` : '';
    this.drawMinimap();
  }
  // breath bar while diving
  breath(f) {
    if (f == null) { if (this._br) this._br.style.display = 'none'; return; }
    if (!this._br) { const b = this._br = document.createElement('div'); b.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);width:180px;height:7px;border-radius:4px;background:rgba(0,0,0,.5);z-index:6;overflow:hidden'; b.innerHTML = '<i style="display:block;height:100%;background:#7fd8ff;border-radius:4px"></i>'; document.body.appendChild(b); }
    this._br.style.display = 'block'; this._br.firstChild.style.width = Math.round(f * 100) + '%'; this._br.firstChild.style.background = f < 0.25 ? '#ff6b6b' : '#7fd8ff';
  }
  blips() {
    const G = this.G, out = [];
    for (const p of G.world.pois) { const s = { store: ['$', '#29e7ff'], respray: ['■', '#ff7a1a'], clothes: ['♦', '#ff4f8b'], safe: ['⌂', '#ffcf5a'], garage: ['■', '#3dff9e'], hospital: ['+', '#ff5a5a'], police: ['★', '#4d8bff'] }[p.type]; if (s) out.push({ x: p.pos.x, z: p.pos.z, ch: s[0], c: s[1], small: true }); }
    for (const m of G.missions.blips()) out.push(m);
    if (G.wanted.level && !G.wanted.hidden) for (const b of G.wanted.hideSpots()) out.push(b);
    if (G.gunShop) out.push({ x: G.gunShop.door.x + G.gunShop.face.nx * 2, z: G.gunShop.door.z + G.gunShop.face.nz * 2, ch: '⌖', c: '#ff5a5a' });
    if (G.quests) for (const m of G.quests.blips()) out.push(m);
    if (G.activities) for (const m of G.activities.blips()) out.push(m);
    if (G.animals) for (const a of G.animals.pets) if (a.mode !== 'follow') out.push({ x: a.pos.x, z: a.pos.z, ch: '🐾', c: '#ff9a3c', small: true });
    for (const e of G.feed.blips()) out.push(e);
    if (G.life2) for (const b of G.life2.blips()) out.push(b);
    if (G.empire) for (const b of G.empire.blips()) out.push(b);
    if (G.life) { for (const st of G.life.stations) out.push({ x: st.x, z: st.z, ch: '⛽', c: '#ffc145' }); for (const b of G.life.stops) out.push({ x: b.x, z: b.z, ch: '🚌', c: '#29e7ff' }); }
    for (const v of G.npcs.policeCars) if (v.health > 0) out.push({ x: v.pos.x, z: v.pos.z, dot: true, c: Math.floor(G.t * 6) % 2 ? '#ff3030' : '#3060ff' });
    for (const c of G.npcs.cops) if (!c.ch.dead) out.push({ x: c.ch.pos.x, z: c.ch.pos.z, dot: true, c: '#ff3030', r: 3 });
    if (G.npcs.heli) out.push({ x: G.npcs.heli.g.position.x, z: G.npcs.heli.g.position.z, ch: '✚', c: '#ff5050' });
    const other = G.players[1 - G.cur]; out.push({ x: other.ch.pos.x, z: other.ch.pos.z, ch: other.name[0], c: '#2ad4c4' });
    if (G.waypoint) out.push({ x: G.waypoint.x, z: G.waypoint.z, ch: '◆', c: '#ff4fd8', edge: true });
    return out;
  }
  drawMinimap() {
    const G = this.G, g = this.mmx, W = this.mm.width, H = this.mm.height; const p = G.playerPos();
    const speed = G.inCar() ? Math.abs(G.inCar().speed) : 0; const zoom = (G.inCar() ? 1.5 - Math.min(speed / 50, 0.6) : 2.2) * 1.0;
    const rot = G.camYaw + Math.PI; // map up = camera forward
    g.save(); g.fillStyle = '#0f4c6a'; g.fillRect(0, 0, W, H);
    g.translate(W / 2, H * 0.62); g.rotate(rot); g.scale(zoom, zoom);
    g.drawImage(this.base, -(p.x - MAP.x0) * MAP.ppm, -(p.z - MAP.z0) * MAP.ppm);
    // search zone
    const Wd = G.wanted; if (Wd.level && Wd.status !== 'seen') { g.beginPath(); g.arc(Wd.center.x - p.x, Wd.center.z - p.z, Wd.radius, 0, 7); g.fillStyle = Wd.status === 'reported' ? 'rgba(255,200,80,.22)' : `rgba(255,40,40,${0.22 + 0.08 * Math.sin(G.t * 4)})`; g.fill(); g.strokeStyle = Wd.status === 'reported' ? 'rgba(255,200,80,.9)' : 'rgba(255,70,70,.95)'; g.lineWidth = 3.5 / zoom; g.stroke(); }
    // GPS route
    if (G.route && G.route.length) { g.beginPath(); g.moveTo(0, 0); for (const n of G.route) g.lineTo(n.x - p.x, n.z - p.z); g.strokeStyle = '#d64dff'; g.lineWidth = 6 / zoom * 1.4; g.lineJoin = 'round'; g.stroke(); }
    g.restore();
    // blips (unrotated glyphs)
    const cx = W / 2, cy = H * 0.62; const c = Math.cos(rot), s = Math.sin(rot);
    g.font = '700 20px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const b of this.blips()) {
      let dx = (b.x - p.x) * zoom, dz = (b.z - p.z) * zoom; let x = cx + dx * c - dz * s, y = cy + dx * s + dz * c;
      const inside = x > 10 && x < W - 10 && y > 10 && y < H - 10; if (!inside && !b.edge && !b.mission) continue;
      x = clamp(x, 12, W - 12); y = clamp(y, 12, H - 12);
      if (b.dot) { g.beginPath(); g.arc(x, y, (b.r || 5), 0, 7); g.fillStyle = b.c; g.fill(); continue; }
      g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.arc(x, y, b.small ? 11 : 14, 0, 7); g.fill();
      g.fillStyle = b.c; g.font = `800 ${b.small ? 15 : 19}px Inter`; g.fillText(b.ch, x, y + 1);
    }
    // player arrow
    g.save(); g.translate(cx, cy); const hdg = G.inCar() ? G.inCar().heading : G.player().ch.yaw; g.rotate(rot + Math.PI - hdg);
    g.beginPath(); g.moveTo(0, -11); g.lineTo(8, 9); g.lineTo(0, 4); g.lineTo(-8, 9); g.closePath(); g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2; g.fill(); g.stroke(); g.restore();

  }
  // ---------- full map ----------
  drawBigMap() {
    const cv = $('mapc'); const r = cv.getBoundingClientRect(); if (cv.width !== r.width * devicePixelRatio) { cv.width = r.width * devicePixelRatio; cv.height = r.height * devicePixelRatio; }
    const g = cv.getContext('2d'); const W = cv.width, H = cv.height; const z = this.mapZoom * devicePixelRatio;
    g.fillStyle = '#0a2533'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-this.mapPan.x, -this.mapPan.z);
    g.drawImage(this.base, MAP.x0, MAP.z0, this.base.width / MAP.ppm, this.base.height / MAP.ppm);
    const G = this.G, Wd = G.wanted;
    if (Wd.level && Wd.status !== 'seen') { g.beginPath(); g.arc(Wd.center.x, Wd.center.z, Wd.radius, 0, 7); g.fillStyle = 'rgba(255,50,50,.2)'; g.fill(); }
    if (G.route) { g.beginPath(); const p = G.playerPos(); g.moveTo(p.x, p.z); for (const n of G.route) g.lineTo(n.x, n.z); g.strokeStyle = '#d64dff'; g.lineWidth = 8; g.stroke(); }
    g.restore();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const toS = (x, zz) => [W / 2 + (x - this.mapPan.x) * z, H / 2 + (zz - this.mapPan.z) * z];
    for (const b of this.blips()) { const [x, y] = toS(b.x, b.z); if (b.dot) { g.beginPath(); g.arc(x, y, 5 * devicePixelRatio, 0, 7); g.fillStyle = b.c; g.fill(); continue; } g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.arc(x, y, 13 * devicePixelRatio, 0, 7); g.fill(); g.fillStyle = b.c; g.font = `800 ${16 * devicePixelRatio}px Inter`; g.fillText(b.ch, x, y + 1); }
    const p = G.playerPos(); const [px, py] = toS(p.x, p.z); g.save(); g.translate(px, py); g.rotate(Math.PI - (G.inCar() ? G.inCar().heading : G.player().ch.yaw)); g.beginPath(); g.moveTo(0, -14); g.lineTo(10, 11); g.lineTo(0, 5); g.lineTo(-10, 11); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.restore();
    g.font = `400 ${22 * devicePixelRatio}px Pacifico`; g.fillStyle = 'rgba(255,255,255,.6)';
    const labels = [['Ocean Drive', 680, -300], ['Downtown Solana', 30, -20], ['Little Port', -600, 0], ['Grassmarsh', -900, 300], ['Solana Beach', 790, 200], ['Coral Gardens', -200, 600], ['Palm Heights', -200, -620]];
    for (const [t, x, zz] of labels) { const [sx, sy] = toS(x, zz); g.fillText(t, sx, sy); }
  }
  mapToWorld(cx, cy) { const cv = $('mapc'); const r = cv.getBoundingClientRect(); const z = this.mapZoom; return { x: this.mapPan.x + (cx - r.width / 2) / z, z: this.mapPan.z + (cy - r.height / 2) / z }; }
}
