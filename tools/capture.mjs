// CARAVAGGIO trailer capture: drives the real game in Chrome on a GPU machine with a virtual clock, so every clip
// is perfectly smooth (fixed 30 fps game time) no matter how long each frame takes to render and save.
// Usage: node capture.mjs [--only=name,name] [--url=http://127.0.0.1:8137/index.html] [--w=1920 --h=1080]
// Output: out/<clip>.mjpeg (one JPEG per frame, concatenated) and out/still_<name>.png
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const arg = (k, d) => { const a = process.argv.find(x => x.startsWith(`--${k}=`)); return a ? a.split('=').slice(1).join('=') : d; };
const URL = arg('url', 'http://127.0.0.1:8137/index.html'), W = +arg('w', 1920), H = +arg('h', 1080), FPS = 30;
const ONLY = arg('only', '').split(',').filter(Boolean);
const CHROME = arg('chrome', process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome');
const OUT = path.resolve('out'); fs.mkdirSync(OUT, { recursive: true });
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', defaultViewport: { width: W, height: H },
  args: [`--window-size=${W},${H}`, '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=' + (process.platform === 'win32' ? 'd3d11' : 'swiftshader'), '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const page = await browser.newPage();
page.on('pageerror', e => log('PAGEERROR', (e.message || '').slice(0, 300)));
page.on('console', m => { if (m.type() === 'error') log('console.error', m.text().slice(0, 700)); });
// virtual clock: once __cap.start() runs, rAF callbacks and performance.now only advance when we step
await page.evaluateOnNewDocument(() => {
  const realRAF = window.requestAnimationFrame.bind(window), realNow = performance.now.bind(performance); let vt = 0, q = [];
  window.__cap = { on: false, start() { vt = realNow(); this.on = true; }, step(ms) { vt += ms; const cbs = q; q = []; for (const f of cbs) { try { f(vt); } catch (e) { console.error(String(e.stack || e).slice(0, 600)); } } } };
  window.requestAnimationFrame = f => { if (window.__cap.on) { q.push(f); return 1; } return realRAF(t => { if (window.__cap.on) q.push(f); else f(t); }); };
  performance.now = () => (window.__cap.on ? vt : realNow());
});
const cdp = await page.createCDPSession();
const ev = (fn, ...a) => page.evaluate(fn, ...a);
const step = (n = 1, render = true) => ev((n, r, ms) => { G.noRender = !r; for (let i = 0; i < n; i++) __cap.step(ms); G.noRender = false; }, n, render, 1000 / FPS);
async function shot(file, fmt = 'jpeg') { const r = await cdp.send('Page.captureScreenshot', { format: fmt, quality: fmt === 'jpeg' ? 92 : undefined, fromSurface: true }); const b = Buffer.from(r.data, 'base64'); if (file) fs.writeFileSync(file, b); return b; }

log('loading', URL);
await page.goto(URL, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => { const b = document.getElementById('play'); return b && !b.disabled; }, { timeout: 300000 });
log('renderer', await ev(() => { const gl = document.createElement('canvas').getContext('webgl2'); const x = gl && gl.getExtension('WEBGL_debug_renderer_info'); return x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'unknown'; }));
await shot(path.join(OUT, 'still_title.png'), 'png');
await ev(() => { G.tutorial.done = true; G.save.tutorial = true; G.missions.done.add('prologue'); });
await page.click('#play');
await page.waitForFunction(() => window.G && G.state === 'play', { timeout: 120000 });
await ev(() => { __cap.start(); });
await ev(() => { window.__cine = false; setInterval(() => { if (G.director.active && !window.__cine) G.director.end(); }, 30); });
await ev(() => { localStorage.clear(); G.tutorial?.skip?.(); if (G.director.active) G.director.end(); const b = document.getElementById('gfx'); for (let k = 0; k < 3 && !/ULTRA/.test(b.textContent); k++) b.click(); G.wanted.level = 0; G.voices && (G.voices.enabled = false); });
await ev(() => { const st = document.createElement('style'); st.textContent = 'body.capclean > :not(#c):not(#cine):not(#sub):not(#credits):not(#fade){visibility:hidden!important}'; document.head.appendChild(st); });
await ev(() => { G.damagePlayer = () => {}; const hide = () => { for (const m of [...(G.missions.startMarkers || []), ...(G.quests?.markers || [])]) m.scale.setScalar(0.0001); }; hide(); setInterval(hide, 500); });
await step(90, false);

// ---------------------------------------------------------------- shared helpers installed in the page
await ev(() => {
  const V = G.playerPos().constructor;
  window.CAP = {
    V, lerp: (a, b, t) => a + (b - a) * t, ease: t => t * t * (3 - 2 * t),
    path(a, b, look, look2) { G.camOverride = (cam) => { const t = CAP.ease(Math.min(1, CAP.t / CAP.n)); cam.position.set(CAP.lerp(a[0], b[0], t), CAP.lerp(a[1], b[1], t), CAP.lerp(a[2], b[2], t)); const l = look2 || look; cam.lookAt(CAP.lerp(look[0], l[0], t), CAP.lerp(look[1], l[1], t), CAP.lerp(look[2], l[2], t)); cam.fov = 50; cam.updateProjectionMatrix(); }; },
    orbit(fn, r, h, a0, speed, fov = 48) { G.camOverride = (cam) => { const c = fn(); const a = a0 + CAP.t / 30 * speed; cam.position.set(c.x + Math.sin(a) * r, h, c.z + Math.cos(a) * r); cam.lookAt(c.x, c.y ?? 1.3, c.z); cam.fov = fov; cam.updateProjectionMatrix(); }; },
    twoShot(a, b, side = 1, dist = 3.4, h = 1.75) { G.camOverride = (cam) => { const A = a(), B = b(); const mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2, dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz) || 1; const px = -dz / d * side, pz = dx / d * side; const k = CAP.t / 30 * 0.03; cam.position.set(mx + px * dist - dx / d * (0.8 + k), h, mz + pz * dist - dz / d * (0.8 + k)); cam.lookAt(mx, 1.45, mz); cam.fov = 42; cam.updateProjectionMatrix(); }; },
    clean(on) { document.body.classList.toggle('capclean', on); G.hud.show(!on); },
    reset() { G.camOverride = null; CAP.clean(false); G.keys.clear(); G.mouse.l = G.mouse.r = false; G.playerChar().root.visible = true; },
    pc: () => G.playerChar(),
  };
});

// ---------------------------------------------------------------- the shot list
const PED_M = `(window.__PED_LIST || []).filter(p => p.g === 'm').map(p => p.id)`;
const CLIPS = [
  { name: 'aerial_sunset', frames: 240, still: 150, hours: 18.55, setup: () => { G.hours = 18.55; CAP.clean(true); const p = G.playerChar(); p.pos.set(717, 0, 200); CAP.path([790, 30, 260], [745, 18, -40], [680, 4, 120], [690, 6, -200]); } },
  { name: 'drive_ocean', frames: 270, still: 160, hours: 18.7, setup: () => {
      G.hours = 18.7; for (const o of G.vehicles) if (o.mode === 'ai' && Math.abs(o.pos.x - 717) < 9 && o.pos.z < 400 && o.pos.z > -500) o.pos.x += 30;  const v = new G.VehicleClass('mako', G.scene, 0xff4f8b); v.pos.set(717, 0, 380); v.heading = Math.PI; v.role = 'player'; v.mode = 'parked'; G.vehicles.push(v);
      v.damage = () => {}; G._test.enterCar(v); G.camYaw = Math.PI; G.camPitch = 0.12; G.keys.add('KeyW'); CAP.car = v; } },
  { name: 'night_ocean_drive', frames: 240, still: 140, hours: 20.25, pre: () => { if (G.inCar()) G.exitCar(true); }, setup: () => { CAP.clean(true); const p = G.playerChar(); p.pos.set(708, 0, 60); CAP.path([712, 30, 320], [709, 16, 60], [722, 4, 120], [724, 3, -140]); } },
  { name: 'diner_life', frames: 270, still: 200, warm: 420, hours: 19.4, setup: () => {
      G.hours = 19.4; const u = G.interiors.units.find(x => x.name === "Hopper's Diner"); CAP.u = u; const p = G.playerChar(); p.pos.set(u.door.x + u.face.nx * 1.5, 0, u.door.z + u.face.nz * 1.5); },
    late: () => { const u = CAP.u, p = G.playerChar(); p.pos.set(u.door.x + u.face.nx * 3, 0, u.door.z + u.face.nz * 3); p.yaw = Math.atan2(-u.face.nx, -u.face.nz); G.camYaw = p.yaw; G.camPitch = 0.15; },
    at: { 0: () => G.keys.add('KeyW'), 64: () => G.keys.delete('KeyW'), 120: () => { G.camYaw += 0.0; G.keys.add('ArrowLeft'); }, 150: () => G.keys.delete('ArrowLeft') } },
  { name: 'talk_to_anyone', frames: 240, still: 150, hours: 17.6, setup: () => {
      G.hours = 17.6; const pc = G.playerChar(); pc.pos.set(717 - 9, 0, 120);
      const ped = G.npcs.peds.filter(p => !p.ch.dead && G.CharacterClass && p.ch.kind.startsWith('ped')).sort((a, b) => a.ch.pos.distanceTo(pc.pos) - b.ch.pos.distanceTo(pc.pos))[0] || G.npcs.peds[0];
      ped.ch.pos.set(pc.pos.x + 1.4, 0, pc.pos.z + 0.3); ped.ai.mode = 'wander'; ped.fleeT = 0; const P = G.social.persona(ped.ch); P.trait = 'flirty'; P.opinion = 66; P.met = false; CAP.ped = ped;
      pc.yaw = Math.atan2(ped.ch.pos.x - pc.pos.x, ped.ch.pos.z - pc.pos.z); G.social.open({ ch: ped.ch, ped, job: 'pedestrian' });
      CAP.twoShot(() => pc.pos, () => ped.ch.pos, 1, 4.0, 1.8); },
    at: { 60: () => G.keysOnce.add('Digit2'), 130: () => G.keysOnce.add('Digit4'), 200: () => G.keysOnce.add('Digit1') } },
  { name: 'personalities', frames: 270, still: 110, hours: 16.8, pre: () => { G.social.close(); }, setup: () => {
      G.hours = 16.8; const pc = G.playerChar(); pc.pos.set(-150, 0, 72); G.setWeapon('fists');
      const peds = G.npcs.peds.filter(p => !p.ch.dead && p !== CAP.ped && p.ch.kind.startsWith('ped')).slice(0, 6); const roles = ['tough', 'gossip', 'gossip', 'nervous', 'nervous', 'kind'];
      const spots = [[1.8, 0], [-3, -7], [3.5, -8], [-6, -5], [6, -5], [0, -10]];
      peds.forEach((p, k) => { const P = G.social.persona(p.ch); P.trait = roles[k]; p.ai.mode = 'idle'; p.fleeT = 0; p.ch.pos.set(pc.pos.x + spots[k][0], 0, pc.pos.z + spots[k][1]); p.talkFreeze = k ? 1.5 : 0; p.ch.yaw = Math.atan2(pc.pos.x - p.ch.pos.x, pc.pos.z - p.ch.pos.z); });
      CAP.tough = peds[0]; pc.yaw = Math.atan2(peds[0].ch.pos.x - pc.pos.x, peds[0].ch.pos.z - pc.pos.z); G.social.open({ ch: peds[0].ch, ped: peds[0], job: 'pedestrian' });
      CAP.twoShot(() => pc.pos, () => CAP.tough.ch.pos, 1, 6.5, 2.4); },
    at: { 34: () => G.keysOnce.add('Digit5'), 40: () => { const pc = G.playerChar(); G.npcs.scare(pc.pos, 30); } } },
  { name: 'story_cutscene', frames: 330, still: 150, hours: 17.4, every: () => { const pc = G.playerChar(); pc.yaw = +(new URLSearchParams(location.search).get('fy') ?? 0.35 + Math.PI); }, pre: () => { G.social.close(); CAP.tough && (CAP.tough.ai.mode = 'wander'); G.wanted.level = 0; for (const p of G.npcs.peds) { p.fleeT = 0; } }, setup: () => {
      CAP.clean(true); const M = G.missions; ['prologue', 'hot', 'late', 'golden', 'static', 'van', 'dorado', 'coralway', 'receipts', 'galleria'].forEach(id => M.done.add(id)); M.update(0.016);
      const pc = G.playerChar(); pc.pos.set(700, 0, -46); G.social.callPartner(true); const c = G.social.companions[0]; c.ch.pos.set(pc.pos.x + 1.1, 0, pc.pos.z + 0.2); c.ch.attachWeapon(null);
      pc.yaw = 0.35; c.ch.yaw = -0.25; CAP.partner = c; G.setWeapon('fists');
      const d = M.defs.find(x => x.id === 'lowtide'); window.__cine = true;
      G.director.play(d.intro.slice(1, 5), { focus: { x: pc.pos.x + 0.55, y: 1.45, z: pc.pos.z + 0.1 }, angle: Math.PI + 0.1, radius: 4.8, height: 0.3 }); },
    late: () => { const c = CAP.partner; if (c) { c.ch.pos.set(G.playerChar().pos.x + 1.1, 0, G.playerChar().pos.z + 0.2); c.ch.yaw = -0.25; } } },
  { name: 'star_cay_fight', frames: 330, still: 200, warm: 40, hours: 19.85, pre: () => { window.__cine = false; if (G.director.active) G.director.end(); }, setup: () => {
      const M = G.missions; const d = M.defs.find(x => x.id === 'lowtide'); const intro = d.intro; d.intro = null; M.active = null; M.start(d); d.intro = intro;
      const lt = M.active; CAP.lt = lt; lt.stage = 1; const pc = G.playerChar(); pc.pos.set(lt.site.center.x - 6, 0, lt.site.center.z - 34); pc.yaw = 0;
      const mk = (window.__PED_LIST || []).filter(p => p.g === 'm').map(p => p.id)[4] || 'male';
      G.save.contacts.push({ id: 'cap_marcus', name: 'Marcus Okafor', trait: 'tough', job: 'pedestrian', kind: mk, tint: 0xffffff, opinion: 82 }); G.social.call(G.save.contacts[G.save.contacts.length - 1]);
      G.setWeapon('smg'); },
    late: () => { G.hours = 19.9; const lt = CAP.lt, pc = G.playerChar(); const P = pc.pos; G.social.companions.forEach((c, k) => { c.ch.pos.set(P.x + (k ? -2.2 : 2.2), 0, P.z - 0.8); c.ch.root.visible = true; });
      lt.guards.forEach((g, k) => { g.alert = true; g.ch.pos.set(P.x - 14 + (k % 5) * 7 + Math.random() * 2, 0, P.z + 20 + Math.floor(k / 5) * 6); }); lt.jamT = 0; lt.jamOver = true;
      CAP.path([P.x - 10, 2.4, P.z - 7], [P.x + 9, 2.8, P.z - 6], [P.x, 1.3, P.z + 9], [P.x + 1, 1.3, P.z + 12]); } },
  { name: 'pet_cat', frames: 300, still: 210, hours: 17.2, setup: () => {
      const pc = G.playerChar(); pc.pos.set(-150, 0, 72); G.setWeapon('fists'); pc.root.visible = true;
      const A = G.animals; let cat = A.list.find(x => x.kind === 'cat' && !x.adopted); if (!cat) { cat = A.spawnStray(pc.pos); } if (cat.kind !== 'cat') { const C = cat.constructor; cat.remove(); A.list.splice(A.list.indexOf(cat), 1); cat = new C(G.scene, 'cat'); A.list.push(cat); }
      cat.pos.set(pc.pos.x + 1.1, 0, pc.pos.z + 0.2); cat.mode = 'wander'; cat.bond = 5; cat.yaw = -Math.PI / 2; CAP.cat = cat; pc.yaw = Math.PI / 2;
      CAP.twoShot(() => pc.pos, () => CAP.cat.pos, 1, 3.4, 1.5); },
    at: { 20: () => G.keysOnce.add('KeyE'), 75: () => G.keysOnce.add('KeyE'), 130: () => G.keysOnce.add('KeyE'), 150: () => G.keysOnce.add('KeyE'), 260: () => G.keysOnce.add('KeyY') } },
  { name: 'finale_diner', frames: 330, still: 230, pre: () => { const M = G.missions; if (M.active) { M.active.cleanup?.(); M.active = null; } M.done.add('lowtide'); for (const c of [...G.social.companions]) G.social.dismiss(c); G.wanted.level = 0; }, setup: () => {
      CAP.clean(true); const M = G.missions; const d = M.defs.find(x => x.id === 'homecoming'); const u = d.unit; const pc = G.playerChar(); pc.pos.set(u.door.x + u.face.nx * 2, 0, u.door.z + u.face.nz * 2); window.__cine = true; M.start(d); CAP.hc = M.active; },
    warm: 120, late: () => { const u = CAP.hc.u, pc = G.playerChar(); pc.pos.set(u.I.service.x - u.I.inward.x * 2.6, 0, u.I.service.z - u.I.inward.z * 2.6); } },
];

for (const c of CLIPS) {
  if (ONLY.length && !ONLY.includes(c.name)) { continue; }
  log('clip', c.name);
  await ev(() => CAP.reset());
  if (c.pre) await ev(`(${c.pre.toString()})()`);
  await ev(`CAP.t = 0; CAP.n = ${c.frames}; (${c.setup.toString()})()`);
  await step(c.warm ?? 20, false);
  if (c.late) { await ev(`(${c.late.toString()})()`); await step(8, false); }
  const fd = fs.openSync(path.join(OUT, c.name + '.mjpeg'), 'w');
  const t0 = Date.now();
  for (let i = 0; i < c.frames; i++) {
    if (c.at && c.at[i]) await ev(`(${c.at[i].toString()})()`);
    if (c.every) await ev(`(${c.every.toString()})()`);
    await ev((i, h) => { CAP.t = i; if (h != null) G.hours = h + i / 30 / 120; }, i, c.hours ?? null); await step(1, true);
    const buf = await shot(null, 'jpeg'); fs.writeSync(fd, buf);
    if (i === c.still) await shot(path.join(OUT, `still_${c.name}.png`), 'png');
  }
  fs.closeSync(fd); log('  done', c.frames, 'frames in', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}

if (!ONLY.length || ONLY.includes('finale_diner')) {
  for (let k = 0; k < 40; k++) { if (await ev(() => !!document.getElementById('credits'))) break; await step(60, false); }
  await new Promise(r => setTimeout(r, 7000)); await step(2); await shot(path.join(OUT, 'still_credits.png'), 'png');
}
// stills: phone apps, map, credits
if (!ONLY.length || ONLY.includes('stills')) {
  await step(30, false);
  await ev(() => { window.__cine = false; if (G.director.active) G.director.end(); document.getElementById('credits')?.remove(); const M = G.missions; if (M.active) { M.active.cleanup?.(); M.active = null; } CAP.reset(); G.hours = 18.9; G.hud.show(true); const pc = G.playerChar(); pc.pos.set(717 - 8, 0, -100); pc.root.visible = true; G._test.togglePhone(true); G._test.openApp(7); }); await step(6); await shot(path.join(OUT, 'still_phone_story.png'), 'png');
  await ev(() => G._test.openApp(6)); await step(4); await shot(path.join(OUT, 'still_phone_contacts.png'), 'png');
  await ev(() => G._test.togglePhone(false)); await step(4);
  await ev(() => G.keysOnce.add('KeyM')); await step(4); await shot(path.join(OUT, 'still_map.png'), 'png'); await ev(() => G.keysOnce.add('KeyM')); await step(4);
}
log('all done'); await browser.close();
