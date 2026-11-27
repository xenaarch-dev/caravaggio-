import * as THREE from 'three';
import { roadCoord, nearestRoadIndex, mulberry, rand, pick, clamp, lerp, BEACH_X } from './config.js';
import { ISLANDS, waterDepth, onDeck } from './terrain.js';
import { roadFace } from './cityplus.js';
import { makeMarker } from './missions.js';
import { HATS, GLASSES, BAGS, setAccessories } from './characters.js';
import { crossStreet } from './hud.js';

const $ = id => document.getElementById(id);
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

const EATERIES = [
  { name: 'Café Monet', kind: 'cafe', c: '#9fe3d8', font: 'Pacifico' }, { name: 'Vermeer Coffee', kind: 'cafe', c: '#ffc145', font: 'Bungee' },
  { name: "Hopper's Diner", kind: 'diner', c: '#ff4f8b', font: 'Monoton' }, { name: 'Bistro Matisse', kind: 'restaurant', c: '#ff9a3c', font: 'Pacifico' },
  { name: 'Klimt Kitchen', kind: 'restaurant', c: '#ffd27a', font: 'Bungee' }, { name: 'Seurat Smoothies', kind: 'cafe', c: '#3dff9e', font: 'Pacifico' },
  { name: 'Pollock Pizza', kind: 'restaurant', c: '#e8402a', font: 'Anton' }, { name: "Ortega's", kind: 'diner', c: '#29e7ff', font: 'Pacifico' },
  { name: 'Rothko Ramen', kind: 'restaurant', c: '#b48cff', font: 'Bungee' }, { name: 'Café Cassatt', kind: 'cafe', c: '#f6b6c8', font: 'Pacifico' },
];
const FISH = [['Snook', 3, 12, 40], ['Mangrove snapper', 1, 4, 25], ['Mahi-mahi', 5, 18, 70], ['Tarpon', 15, 60, 150], ['Grouper', 6, 30, 90], ['Barracuda', 4, 20, 60], ['Pompano', 1, 3, 30], ['Old boot', 0.5, 1, 1]];
const TOPS = [0xffffff, 0xff4f8b, 0x2ad4c4, 0xffc145, 0x5b6cff, 0x7fd36b, 0x111317, 0xe8402a, 0xc3b6f2, 0xf9e2c8];

export class Activities {
  constructor(G) {
    this.G = G; const scene = G.scene, world = G.world;
    this.places = []; this.stats = Object.assign({ strength: 0, fish: 0, deliveries: 0, followers: 120, photos: 0, canvases: [] }, G.save.stats || {});
    G.stats = this.stats;
    // ---- eateries on street-facing buildings, spread across the city ----
    const rng = mulberry(91);
    const cand = world.buildings.filter(b => b.style === 0 && b.h < 24 && b.w > 10 && b.d > 10).map(b => ({ b, f: roadFace(b) })).filter(o => o.f);
    const used = [];
    for (const E of EATERIES) {
      let pickB = null;
      if (E.name === "Ortega's") pickB = cand.find(o => Math.abs(o.f.cx - roadCoord(6)) < 14 && !used.includes(o));
      for (let tries = 0; !pickB && tries < 200; tries++) { const o = cand[Math.floor(rng() * cand.length)]; if (!used.includes(o) && used.every(u => Math.hypot(u.b.x - o.b.x, u.b.z - o.b.z) > 160)) pickB = o; }
      if (!pickB) continue; used.push(pickB);
      const { b, f } = pickB; const fx = f.cx + f.nx * 0.2, fz = f.cz + f.nz * 0.2;
      const tex = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = 'rgba(10,10,14,.85)'; g.fillRect(0, 0, w, h); g.font = `${E.font === 'Pacifico' ? 120 : 110}px ${E.font}, cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = E.c; g.shadowBlur = 30; g.fillStyle = E.c; g.fillText(E.name, w / 2, h / 2 + 6, w - 40); });
      const sm = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); world.signs.push(sm);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), sm); sign.position.set(fx + f.nx * 0.05, 5.4, fz + f.nz * 0.05); sign.rotation.y = f.ang; scene.add(sign);
      // terrace: tables + umbrellas
      const tg = new THREE.Group();
      for (let k = -1; k <= 1; k++) {
        const tx = fx + f.nx * 2.8 + (f.axis === 'z' ? k * 2.6 : 0), tz = fz + f.nz * 2.8 + (f.axis === 'x' ? k * 2.6 : 0);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.5 })); top.position.set(tx, 0.75, tz);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 6), new THREE.MeshStandardMaterial({ color: 0x333333 })); leg.position.set(tx, 0.37, tz);
        const umb = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.5, 10, 1, true), new THREE.MeshStandardMaterial({ color: new THREE.Color(E.c), side: THREE.DoubleSide, roughness: 0.8 })); umb.position.set(tx, 2.4, tz); umb.castShadow = true;
        tg.add(top, leg, umb);
      }
      scene.add(tg);
      const pos = new THREE.Vector3(fx + f.nx * 1.5, 0, fz + f.nz * 1.5);
      this.places.push({ type: 'eat', ...E, pos, b, f, marker: makeMarker(scene, 0xffc145, 1.0, 1.4) }); this.places.at(-1).marker.position.copy(pos);
    }
    // ---- mall, gym, fishing pier ----
    const mall = world.pois.find(p => p.type === 'mall'); if (mall) { this.places.push({ type: 'mall', name: 'Galleria Solana', pos: mall.pos.clone(), marker: makeMarker(scene, 0xff4f8b, 1.4, 1.8) }); this.places.at(-1).marker.position.copy(mall.pos); }
    for (const p of world.pois) if (p.type === 'clothes') this.places.push({ type: 'mall', name: p.name, pos: p.pos.clone(), marker: null, small: true });
    this.gymPos = new THREE.Vector3(772, 0, 240);
    { const g = new THREE.Group(); const metal = new THREE.MeshStandardMaterial({ color: 0x8a939c, metalness: 0.7, roughness: 0.35 });
      for (const [x, z] of [[0, 0], [3, 0]]) { for (const sx of [-0.8, 0.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), metal); p.position.set(x + sx, 1.2, z); g.add(p); } const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.7, 6), metal); bar.rotation.z = Math.PI / 2; bar.position.set(x, 2.3, z); g.add(bar); }
      const bench = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.45, 1.4), new THREE.MeshStandardMaterial({ color: 0x222222 })); bench.position.set(-3, 0.22, 0); g.add(bench);
      const bb = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 6), metal); bb.rotation.z = Math.PI / 2; bb.position.set(-3, 1.0, 0.4); g.add(bb);
      for (const sx of [-0.85, 0.85]) { const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 14), new THREE.MeshStandardMaterial({ color: 0x111111 })); plate.rotation.z = Math.PI / 2; plate.position.set(-3 + sx, 1.0, 0.4); g.add(plate); }
      g.position.copy(this.gymPos); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(g); }
    this.places.push({ type: 'gym', name: 'Muscle Beach', pos: this.gymPos.clone().add(new THREE.Vector3(-1.5, 0, 2)), marker: makeMarker(scene, 0x3dff9e, 1.0, 1.4) }); this.places.at(-1).marker.position.copy(this.places.at(-1).pos);
    this.places.push({ type: 'fish', name: 'Solana Fishing Pier', pos: new THREE.Vector3(904, 0, -300), marker: makeMarker(scene, 0x29e7ff, 1.0, 1.4) }); this.places.at(-1).marker.position.copy(this.places.at(-1).pos);
    if (world.beachBar) { const p = { type: 'eat', name: 'Coconut Key Bar', kind: 'bar', pos: new THREE.Vector3(world.beachBar.x, 0, world.beachBar.z), marker: makeMarker(scene, 0xffc145, 1.0, 1.4) }; p.marker.position.copy(p.pos); this.places.push(p); }
    // ---- 24 hidden canvases (collectibles) ----
    this.canvases = [];
    const crng = mulberry(2424); const pal = [['#1b1b2f', '#e43f5a', '#f9d342'], ['#0f3057', '#00587a', '#e7e7de'], ['#2d132c', '#801336', '#ee4540'], ['#1e5128', '#d8e9a8', '#4e9f3d'], ['#f6e7d8', '#d83a56', '#2a0944']];
    for (let i = 0; i < 24; i++) {
      let x, z;
      for (let k = 0; k < 50; k++) {
        const r = crng();
        if (r < 0.7) { x = -700 + crng() * 1420; z = -700 + crng() * 1400; } else { const I = ISLANDS[Math.floor(crng() * ISLANDS.length)]; const a = crng() * 6.28, e = crng() * 0.7; x = I.x + Math.cos(a) * I.rx * e; z = I.z + Math.sin(a) * I.rz * e; }
        if (waterDepth(x, z) > 0) continue; if (world.col.near(x, z, 2).some(b => x > b.minx - 1.5 && x < b.maxx + 1.5 && z > b.minz - 1.5 && z < b.maxz + 1.5)) continue; break;
      }
      if (this.stats.canvases.includes(i)) continue;
      const P = pal[i % pal.length];
      const tex = canvasTex(256, 320, (g, w, h) => { g.fillStyle = P[0]; g.fillRect(0, 0, w, h); for (let k = 0; k < 40; k++) { g.strokeStyle = P[1 + (k % 2)]; g.globalAlpha = 0.6; g.lineWidth = 4 + Math.random() * 16; g.beginPath(); g.moveTo(Math.random() * w, Math.random() * h); g.bezierCurveTo(Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h); g.stroke(); } g.globalAlpha = 1; g.strokeStyle = '#c9a24a'; g.lineWidth = 22; g.strokeRect(0, 0, w, h); });
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.06), [new THREE.MeshStandardMaterial({ color: 0xc9a24a, metalness: 0.8, roughness: 0.3 }), new THREE.MeshStandardMaterial({ color: 0xc9a24a, metalness: 0.8, roughness: 0.3 }), new THREE.MeshStandardMaterial({ color: 0xc9a24a }), new THREE.MeshStandardMaterial({ color: 0xc9a24a }), new THREE.MeshBasicMaterial({ map: tex }), new THREE.MeshBasicMaterial({ map: tex })]);
      m.position.set(x, 1.3, z); scene.add(m); const glow = makeMarker(scene, 0xc9a24a, 0.7, 2.2); glow.position.set(x, 0, z);
      this.canvases.push({ id: i, m, glow, x, z });
    }
    // ---- photo mode ----
    this.photo = null; this.delivery = null; this.fish = null; this.gym = null; this.wardrobe = false;
    this.buildWardrobe();
  }
  persist() { this.G.save.stats = this.stats; this.G.persist(); }
  blips() {
    const out = [];
    for (const p of this.places) out.push({ x: p.pos.x, z: p.pos.z, ch: { eat: '☕', mall: '👜', gym: '💪', fish: '🎣' }[p.type] || '•', c: { eat: '#ffc145', mall: '#ff4f8b', gym: '#3dff9e', fish: '#29e7ff' }[p.type], small: true });
    if (this.delivery) out.push({ x: this.delivery.dest.x, z: this.delivery.dest.z, ch: '📦', c: '#ffc145', mission: true, edge: true });
    return out;
  }
  pay(cost) { const G = this.G; if (G.cash >= cost) { G.cash -= cost; return true; } if (G.bank >= cost) { G.bank -= cost; return true; } G.hud.note('Not enough money.'); return false; }
  // ---------------- wardrobe ----------------
  buildWardrobe() {
    const el = document.createElement('div'); el.id = 'wardrobe';
    el.innerHTML = `<div class="wd"><h2>WARDROBE</h2><div class="wsub" id="wdWho"></div>
      <div class="wrow"><b>Top</b><div id="wdTop" class="sw"></div></div>
      <div class="wrow"><b>Hat</b><div id="wdHat" class="opts"></div></div>
      <div class="wrow"><b>Hat colour</b><div id="wdHatC" class="sw"></div></div>
      <div class="wrow"><b>Glasses</b><div id="wdGl" class="opts"></div></div>
      <div class="wrow"><b>Bag</b><div id="wdBag" class="opts"></div></div>
      <div class="wfoot"><span id="wdCost">$0</span><button class="primary" id="wdBuy">BUY & WEAR</button><button class="ghost" id="wdClose">LEAVE</button></div></div>`;
    document.body.appendChild(el);
    const sw = (id, cols, key) => { $(id).innerHTML = cols.map(c => `<i data-v="${c}" style="background:#${c.toString(16).padStart(6, '0')}"></i>`).join(''); $(id).onclick = e => { const v = e.target.dataset.v; if (v) { this.draft[key] = +v; this.preview(); } }; };
    const op = (id, list, key) => { $(id).innerHTML = list.map(v => `<span data-v="${v}">${v}</span>`).join(''); $(id).onclick = e => { const v = e.target.dataset.v; if (v) { this.draft[key] = v; this.preview(); } }; };
    sw('wdTop', TOPS, 'tint'); sw('wdHatC', [0xffffff, 0x111111, 0xff4f8b, 0x2ad4c4, 0xf2d7a0, 0x1c3d6e, 0xe8402a, 0xffc145], 'hatColor');
    op('wdHat', HATS, 'hat'); op('wdGl', GLASSES, 'glasses'); op('wdBag', BAGS, 'bag');
    $('wdBuy').onclick = () => this.buy(); $('wdClose').onclick = () => this.closeWardrobe(true);
  }
  current() { const G = this.G; return Object.assign({ tint: G.cur ? 0xffffff : 0xc4c9d2, hat: 'none', hatColor: 0x111111, glasses: 'none', bag: 'none' }, (G.save.outfits || [])[G.cur] || {}); }
  applyOutfit(i) { const G = this.G, o = Object.assign({ tint: i ? 0xffffff : 0xc4c9d2, hat: 'none', glasses: 'none', bag: 'none' }, (G.save.outfits || [])[i] || {}); const ch = G.players[i].ch; ch.setTint(new THREE.Color(o.tint)); setAccessories(ch, o); }
  openWardrobe(name) { const G = this.G; this.wardrobe = true; this.draft = this.current(); this.orig = this.current(); $('wardrobe').style.display = 'flex'; $('wdWho').textContent = `${name} · ${G.player().name}`; G.unlockPointer(); this.preview(); }
  cost() { const o = this.orig, d = this.draft; let c = 0; if (d.tint !== o.tint) c += 120; if (d.hat !== o.hat || d.hatColor !== o.hatColor) c += d.hat === 'none' ? 0 : 60; if (d.glasses !== o.glasses) c += d.glasses === 'none' ? 0 : 90; if (d.bag !== o.bag) c += d.bag === 'none' ? 0 : 140; return c; }
  preview() {
    const ch = this.G.playerChar(); ch.setTint(new THREE.Color(this.draft.tint)); setAccessories(ch, this.draft); $('wdCost').textContent = '$' + this.cost();
    for (const [id, k] of [['wdHat', 'hat'], ['wdGl', 'glasses'], ['wdBag', 'bag']]) $(id).querySelectorAll('span').forEach(s => s.classList.toggle('on', s.dataset.v === this.draft[k]));
    for (const [id, k] of [['wdTop', 'tint'], ['wdHatC', 'hatColor']]) $(id).querySelectorAll('i').forEach(s => s.classList.toggle('on', +s.dataset.v === this.draft[k]));
  }
  buy() {
    const G = this.G, c = this.cost(); if (c > 0 && !this.pay(c)) return;
    G.save.outfits = G.save.outfits || []; G.save.outfits[G.cur] = { ...this.draft };
    const cl = (G.save.closet = G.save.closet || [[], []]); cl[G.cur] = cl[G.cur] || []; const key = JSON.stringify(this.draft); if (!cl[G.cur].some(o => JSON.stringify(o) === key)) { cl[G.cur].push({ ...this.draft }); if (cl[G.cur].length > 10) cl[G.cur].shift(); } // your closet keeps every look you buy
    G.persist(); G.audio.cash();
    if (c > 0) { G.wanted.desc.clothes = false; if (G.wanted.level && G.wanted.status !== 'seen') { G.wanted.level--; if (!G.wanted.level) G.wanted.reset(); G.hud.note('New look. Witnesses will not recognise you.'); } else G.hud.note('Looking good.'); }
    this.closeWardrobe(false);
  }
  closeWardrobe(revert) { this.wardrobe = false; $('wardrobe').style.display = 'none'; if (revert) this.applyOutfit(this.G.cur); this.G.lockPointer(); }
  // ---------------- photo mode (K) ----------------
  togglePhoto() {
    const G = this.G;
    if (this.photo) { this.photo = null; G.hud.show(true); $('photoUI').style.display = 'none'; return; }
    this.photo = { yaw: G.camYaw + Math.PI, pitch: 0.15, dist: 4, fov: 50 }; G.hud.show(false); $('photoUI').style.display = 'block';
  }
  updatePhoto(rdt) {
    const G = this.G, ph = this.photo, cam = G.camera, md = G.mouse;
    ph.yaw -= md.dx * 0.003; ph.pitch = clamp(ph.pitch + md.dy * 0.003, -0.4, 1.3); md.dx = md.dy = 0;
    if (G.keys.has('KeyW')) ph.dist = Math.max(1.2, ph.dist - rdt * 4); if (G.keys.has('KeyS')) ph.dist = Math.min(30, ph.dist + rdt * 6);
    if (G.keys.has('KeyQ')) ph.fov = Math.max(20, ph.fov - rdt * 20); if (G.keys.has('KeyE')) ph.fov = Math.min(80, ph.fov + rdt * 20);
    const t = G.playerPos().clone().setY(G.inCar() ? 1.2 : 1.4);
    cam.position.set(t.x + Math.sin(ph.yaw) * Math.cos(ph.pitch) * ph.dist, t.y + Math.sin(ph.pitch) * ph.dist, t.z + Math.cos(ph.yaw) * Math.cos(ph.pitch) * ph.dist); cam.lookAt(t); cam.fov = ph.fov; cam.updateProjectionMatrix();
    if (G.mouse.lOnce) this.snap();
  }
  snap() {
    const G = this.G; $('fade').style.transition = 'none'; $('fade').style.background = '#fff'; $('fade').style.opacity = 0.9; setTimeout(() => { $('fade').style.transition = 'opacity .5s'; $('fade').style.opacity = 0; setTimeout(() => $('fade').style.background = '#000', 500); }, 60);
    G.audio.tone('square', 2000, 800, 0.08, 0.15);
    const p = G.playerPos(); let score = 1; const tags = [];
    if (G.dusk > 0.4) { score += 2; tags.push('#goldenhour'); } if (G.night > 0.5) { score += 1; tags.push('#neonnights'); }
    if (p.x > BEACH_X - 30) { score += 1; tags.push('#solanabeach'); } if (p.x > 990) { score += 1.5; tags.push('#keyslife'); }
    const pets = G.animals.list.filter(a => Math.hypot(a.pos.x - p.x, a.pos.z - p.z) < 12).length; if (pets) { score += 2 * pets; tags.push('#petsofglimpse'); }
    if (G.wanted.level) { score += G.wanted.level; tags.push('#chase'); }
    if (G.weather.rain > 0.5) { score += 1; tags.push('#stormchaser'); }
    const gained = Math.round((20 + Math.random() * 60) * score); this.stats.followers += gained; this.stats.photos++; this.persist();
    const caption = pick(['Living my best life', 'No filter needed', 'Solana never misses', 'Main character energy', 'POV: you are in Palmira']) + ' ' + tags.join(' ');
    G.feed.posts.unshift({ user: G.player().name.toLowerCase() + '.ortega'.slice(0, G.cur ? 7 : 0), text: `📸 ${caption} <span style="color:#2ad4c4">+${gained} followers</span>`, time: G.clockStr(), event: null });
    G.hud.note(`Posted to Glimpse: +${gained} followers (${this.stats.followers.toLocaleString()} total)`);
    G.quests?.onEvent('photo', { x: p.x, z: p.z });
  }
  // ---------------- per-frame ----------------
  update(dt) {
    const G = this.G, p = G.playerPos(), K = G.keysOnce, onFoot = !G.inCar();
    for (const pl of this.places) if (pl.marker) { pl.marker.visible = Math.hypot(pl.pos.x - p.x, pl.pos.z - p.z) < 110; pl.marker.userData.mat.uniforms.uT.value = G.t; }
    for (const c of this.canvases) {
      if (c.got) continue; c.m.rotation.y += dt; c.m.position.y = 1.3 + Math.sin(G.t * 2 + c.x) * 0.1; c.glow.userData.mat.uniforms.uT.value = G.t;
      if (onFoot && Math.hypot(p.x - c.x, p.z - c.z) < 1.6) { c.got = true; G.scene.remove(c.m, c.glow); this.stats.canvases.push(c.id); G.cash += 500; G.audio.passed(); G.hud.big('LOST CANVAS', `${this.stats.canvases.length}/24 recovered · +$500`, '#c9a24a', 3); this.persist(); if (this.stats.canvases.length === 24) setTimeout(() => G.hud.big('THE COLLECTION', 'Every lost canvas found. Lena Morisot owes you a gallery wing.', '#c9a24a', 6), 3500); }
    }
    // delivery job
    if (this.delivery) {
      const d = this.delivery; d.t -= dt; const dist = Math.hypot(p.x - d.dest.x, p.z - d.dest.z);
      G.hud.objective(`<b>Glimpse Eats</b> · deliver to <em>${d.street}</em> · ${Math.max(0, d.t).toFixed(0)}s · ${Math.round(dist)} m`);
      G.waypoint = { x: d.dest.x, z: d.dest.z };
      if (dist < 6) { const tip = Math.max(0, Math.round(d.t * 2)); const payv = d.base + tip; G.cash += payv; G.audio.cash(); this.stats.deliveries++; this.persist(); G.hud.note(`Delivered! $${d.base} + $${tip} tip`); d.n++; if (d.n >= 5) { this.delivery = null; G.hud.objective(''); G.waypoint = null; G.hud.big('SHIFT DONE', '5 deliveries', '#ffc145', 3); } else this.newDelivery(d); }
      else if (d.t <= 0) { G.hud.note('Order cancelled. The customer left a one-star review.'); this.delivery = null; G.hud.objective(''); G.waypoint = null; }
    }
    // fishing
    if (this.fish) {
      const f = this.fish; f.t -= dt;
      if (f.phase === 'wait') { if (f.t <= 0) { f.phase = 'bite'; f.t = 0.95; G.audio.tone('sine', 900, 1400, 0.15, 0.2); } return 'Line is out... wait for a bite.'; }
      if (f.phase === 'bite') { if (K.has('KeyE')) { const F = pick(FISH); const w = +(rand(F[1], F[2])).toFixed(1); const price = Math.round(F[3] * (0.6 + w / F[2])); G.cash += price; this.stats.fish++; this.persist(); G.audio.cash(); G.hud.big(F[0] === 'Old boot' ? 'AN OLD BOOT' : F[0].toUpperCase(), F[0] === 'Old boot' ? 'Classic.' : `${w} kg · sold for $${price}`, '#29e7ff', 2.5); this.fish = null; return null; } if (f.t <= 0) { this.fish = null; G.hud.note('It got away.'); return null; } return '<b style="font-size:22px">!!! Press E now !!!</b>'; }
    }
    // gym
    if (this.gym) {
      const g = this.gym; g.t -= dt;
      if ((K.has('KeyA') && g.last !== 'A') || (K.has('KeyD') && g.last !== 'D')) { g.reps++; g.last = K.has('KeyA') ? 'A' : 'D'; G.audio.tone('triangle', 300 + g.reps * 4, 0, 0.05, 0.08); }
      G.hud.progress(clamp(g.reps / 60, 0, 1), `Reps ${g.reps}  ·  ${g.t.toFixed(1)}s  ·  alternate A / D`);
      if (g.t <= 0) { const gain = +(g.reps * 0.25).toFixed(1); this.stats.strength = Math.min(100, this.stats.strength + gain); G.life?.train(gain); this.persist(); G.hud.progress(null); G.hud.big('WORKOUT DONE', `${g.reps} reps · Strength ${Math.round(this.stats.strength)}/100`, '#3dff9e', 3); this.gym = null; }
      return null;
    }
    if (!onFoot) return null;
    // your closet: at a safehouse, O changes into any outfit you've bought, free
    { const u = G.interiors?.inside; if (u && u.kind === 'safe') { const cl = (G.save.closet || [])[G.cur] || []; if (K.has('KeyO') && cl.length) { this.closetI = ((this.closetI ?? -1) + 1) % cl.length; G.save.outfits = G.save.outfits || []; G.save.outfits[G.cur] = { ...cl[this.closetI] }; this.applyOutfit(G.cur); G.persist(); G.hud.note(`Changed into outfit ${this.closetI + 1} of ${cl.length}.`); } if (!this._closetHint || G.t - this._closetHint > 1) { this._closetHint = G.t; } this.closetHelp = cl.length ? `Press <b>O</b> to change clothes (${cl.length} outfit${cl.length > 1 ? 's' : ''} in your closet)` : 'Your closet is empty. Buy clothes at a boutique or the Galleria mall and they\'ll hang here.'; } else this.closetHelp = null; }
    // place interactions
    for (const pl of this.places) {
      if (Math.hypot(p.x - pl.pos.x, p.z - pl.pos.z) > (pl.small ? 2.2 : 1.8)) continue;
      if (pl.type === 'eat') {
        const bar = pl.kind === 'bar'; this.atCounter = G.t;
        { const c = G.life?.closedMsg(bar ? 'bar' : (/Diner/.test(pl.name) ? 'diner' : 'cafe'), pl.name); if (c) return c; }
        if (K.has('Digit4')) { if (this.pay(bar ? 9 : 5)) { G.life?.eat(0.008); G.playerChar().health = Math.min(100, G.playerChar().health + 15); G.focus = 100; G.audio.cash(); G.hud.note(bar ? 'Piña colada. Focus refilled.' : 'Cortadito. Focus refilled.'); } }
        if (K.has('Digit5')) { if (this.pay(24)) { G.life?.eat(0.05); G.hud.fade(true); setTimeout(() => { G.playerChar().health = 100; G.hours = (G.hours + 0.75) % 24; G.hud.fade(false); G.hud.note(`A long meal at ${pl.name}. Fully healed.`); }, 600); } }
        if (K.has('Digit6') && !this.delivery && !bar) { this.delivery = { n: 0, from: pl }; this.newDelivery(this.delivery); }
        return `<b>${pl.name}</b><br><b>4</b> ${bar ? 'Piña colada $9' : 'Cortadito $5'} · <b>5</b> Sit-down meal $24${bar ? '' : '<br><b>6</b> Start a Glimpse Eats delivery shift'}`;
      }
      if (pl.type === 'mall') { const c = G.life?.closedMsg(/Thread/.test(pl.name) ? 'clothes' : 'mall', pl.name); if (c) return c; }
      if (pl.type === 'mall') { if (K.has('KeyE')) this.openWardrobe(pl.name); return `<b>${pl.name}</b><br>Press <b>E</b> to shop for clothes, hats, glasses and bags.`; }
      if (pl.type === 'gym') { const c = G.life?.closedMsg('gym', 'Muscle Beach gym'); if (c) return c; }
      if (pl.type === 'gym') { if (K.has('KeyE')) this.gym = { t: 12, reps: 0, last: null }; return `<b>Muscle Beach</b> · Strength ${Math.round(this.stats.strength)}/100<br>Press <b>E</b> to work out. Strength boosts sprint speed and punches.`; }
      if (pl.type === 'fish') { if (K.has('KeyE')) { this.fish = { phase: 'wait', t: rand(2.5, 7) }; G.audio.tone('sine', 400, 200, 0.2, 0.1); } return `<b>Fishing Pier</b> · ${this.stats.fish} caught<br>Press <b>E</b> to cast. When it bites, press <b>E</b> again fast.`; }
    }
    return this.closetHelp || null;
  }
  newDelivery(d) {
    const G = this.G, p = G.playerPos();
    let dest; for (let k = 0; k < 30; k++) { const fr = pick(G.world.shopFronts || []) || { x: roadCoord(Math.floor(rand(0, 16))) + 9, z: roadCoord(Math.floor(rand(0, 16))) + 40 }; const dd = Math.hypot(fr.x - p.x, fr.z - p.z); if (dd > 250 && dd < 750) { dest = fr; break; } dest = fr; }
    const dist = Math.hypot(dest.x - p.x, dest.z - p.z);
    d.dest = { x: dest.x, z: dest.z }; d.t = 25 + dist / 9; d.base = Math.round(40 + dist * 0.12); d.street = crossStreet(dest.x, dest.z);
    G.hud.note(`Order #${Math.floor(rand(1000, 9999))}: ${pick(['2x cubano sandwich', 'sushi platter', 'acai bowl', 'family bucket of croquetas', 'iced cortadito x6', 'birthday cake'])}`);
  }
}
