// CARAVAGGIO QA: boots the game headless, plays scripted scenarios and fails on any page error or broken invariant.
// Usage: node test/qa.mjs [--quick] [--only=name,name]   (CHROME_PATH overrides the browser binary)
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('public');
const args = process.argv.slice(2);
const QUICK = args.includes('--quick');
const ONLY = (args.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.css': 'text/css', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };

// ---- tiny static server (path traversal safe)
const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  const file = path.normalize(path.join(ROOT, url === '/' ? 'index.html' : url));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(data); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--window-size=1280,720', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720 });
if (process.env.QA_THROTTLE) await page.emulateCPUThrottling(Number(process.env.QA_THROTTLE)); // simulate a slow CI machine
const errors = [];
page.on('console', m => { if (m.type() === 'error' && !/ERR_CONNECTION_REFUSED/.test(m.text())) errors.push('console: ' + m.text().slice(0, 300)); });
page.on('pageerror', e => errors.push('pageerror: ' + (e.stack || e.message).slice(0, 600)));
page.on('requestfailed', r => { if (!r.url().includes(':11434/')) errors.push('requestfailed: ' + r.url().replace(/^.*?:\d+/, '')); }); // the optional local AI (Ollama) probe may find nothing
page.on('response', r => { if (r.status() >= 400) errors.push('http ' + r.status() + ': ' + r.url().replace(/^.*?:\d+/, '')); });

const results = [];
const t0 = Date.now();
async function scenario(name, fn) {
  if (ONLY.length && !ONLY.includes(name)) return;
  const before = errors.length, s = Date.now();
  let ok = true, detail = '';
  try { const r = await fn(); if (r && r.fail) { ok = false; detail = r.fail; } else detail = r && r.info ? r.info : ''; }
  catch (e) { ok = false; detail = 'threw: ' + (e.message || e).toString().slice(0, 400); }
  const errs = errors.slice(before);
  if (errs.length) { ok = false; detail += (detail ? ' | ' : '') + errs.slice(0, 5).join(' || '); }
  results.push({ name, ok, ms: Date.now() - s, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(26)} ${((Date.now() - s) / 1000).toFixed(1)}s  ${detail}`);
}
const ev = (fn, ...a) => page.evaluate(fn, ...a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
// run game time fast: rendering off, simulation on
async function fast(ms) { // advance ms of GAME time (rendering off), whatever the machine speed
  const t0 = await ev(() => { G.noRender = true; return G.t; }); const wall = Date.now();
  while (Date.now() - wall < 120000) { const t = await ev(() => G.t); if (t - t0 >= ms / 1000) break; await sleep(200); }
  await ev(() => { G.noRender = false; }); }
// poll a page condition until true (generous for slow CI renderers)
async function until(fn, ms = 30000, arg) { const wall = Date.now(); while (Date.now() - wall < ms) { if (await ev(fn, arg)) return true; await sleep(250); } return false; }

// ---------------------------------------------------------------- boot
await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
await scenario('boot', async () => {
  await page.waitForFunction(() => { const b = document.getElementById('play'); return b && (!b.disabled || /FAIL/i.test(b.textContent)); }, { timeout: 180000 });
  if (await ev(() => /FAIL/i.test(document.getElementById('play').textContent))) return { fail: 'loader reported failure' };
  await page.click('#play'); await until(() => G.state === 'play', 60000); await fast(2000);
  await ev(() => { G.tutorial?.skip?.(); setInterval(() => { if (G.director?.active) G.director.end(); }, 100); });
  const st = await ev(() => ({ hp: G.playerChar().health, units: G.interiors?.units.length || 0, peds: G.npcs.peds.length, cars: G.vehicles.length }));
  if (st.hp <= 0) return { fail: 'player dead at start' };
  if (st.units < 900) return { fail: 'interiors missing: ' + st.units };
  return { info: `units ${st.units}, peds ${st.peds}, cars ${st.cars}` };
});

// ---------------------------------------------------------------- WASD must move relative to what you see on screen
await scenario('controls-direction', async () => {
  const out = {};
  for (const [key, axis] of [['KeyW', 'fwd'], ['KeyS', 'back'], ['KeyD', 'right'], ['KeyA', 'left']]) {
    const s = await ev(() => { const p = G.playerPos(), f = new p.constructor(); G._camObj.getWorldDirection(f); f.y = 0; f.normalize(); return { x: p.x, z: p.z, fx: f.x, fz: f.z }; });
    await page.keyboard.down(key); await fast(700); await page.keyboard.up(key); await fast(200);
    out[axis] = await ev((s) => {
      const p = G.playerPos(), dx = p.x - s.x, dz = p.z - s.z, L = Math.hypot(dx, dz) || 1;
      const cam = G._camObj; const f = { x: s.fx, z: s.fz }; const r = { x: -f.z, z: f.x }; // the view you had when you pressed the key
      const ch = G.playerChar(); const facesAway = +(Math.sin(ch.yaw) * f.x + Math.cos(ch.yaw) * f.z).toFixed(2);
      return { facesAway, moved: +L.toFixed(2), fwd: +((dx * f.x + dz * f.z) / L).toFixed(2), right: +((dx * r.x + dz * r.z) / L).toFixed(2), inside: G.interiors?.inside?.name || null, camToPlayer: +Math.hypot(cam.position.x - p.x, cam.position.z - p.z).toFixed(2) };
    }, s);
  }
  // even if the camera ends up in front of the player looking back at them, W must go into the screen
  await ev(() => { G.camOverride = (cam) => { const p = G.playerPos(); cam.position.set(p.x + Math.sin(G.camYaw) * 4, 2, p.z + Math.cos(G.camYaw) * 4); cam.lookAt(p.x, 1.2, p.z); }; });
  await fast(100); const s2 = await ev(() => ({ x: G.playerPos().x, z: G.playerPos().z }));
  await page.keyboard.down('KeyW'); await fast(700); await page.keyboard.up('KeyW');
  out.flipped = await ev((s) => { const p = G.playerPos(), dx = p.x - s.x, dz = p.z - s.z, L = Math.hypot(dx, dz) || 1; const f = new p.constructor(); G._camObj.getWorldDirection(f); f.y = 0; f.normalize(); G.camOverride = null; return { fwd: +((dx * f.x + dz * f.z) / L).toFixed(2) }; }, s2);
  const bad = [];
  if (!(out.fwd.fwd > 0.7)) bad.push('W ' + JSON.stringify(out.fwd)); if (!(out.back.fwd < -0.7)) bad.push('S ' + JSON.stringify(out.back));
  if (!(out.back.facesAway > 0.7)) bad.push('S should step back still facing away from the camera ' + JSON.stringify(out.back));
  if (!(out.right.right > 0.7)) bad.push('D ' + JSON.stringify(out.right)); if (!(out.flipped.fwd > 0.7)) bad.push('W with camera in front ' + JSON.stringify(out.flipped)); if (!(out.left.right < -0.7)) bad.push('A ' + JSON.stringify(out.left));
  return bad.length ? { fail: bad.join(' | ') } : { info: `W fwd ${out.fwd.fwd}, S ${out.back.fwd}, D right ${out.right.right}, A ${out.left.right} ${JSON.stringify(out.fwd)}` };
});

await scenario('walk-and-sprint', async () => {
  const a = await ev(() => G.playerPos().clone());
  await page.keyboard.down('KeyW'); await page.keyboard.down('ShiftLeft'); await fast(3000); await page.keyboard.up('ShiftLeft'); await page.keyboard.up('KeyW');
  const r = await ev(a => ({ d: Math.hypot(G.playerPos().x - a.x, G.playerPos().z - a.z), sprint: G.life.canSprint(), nan: !isFinite(G.playerPos().x) }), a);
  if (r.nan) return { fail: 'player position NaN' };
  if (!r.sprint) return { fail: 'sprint blocked' };
  if (r.d < 2) return { fail: 'player barely moved: ' + r.d.toFixed(2) };
  return { info: 'moved ' + r.d.toFixed(1) + ' m' };
});

await scenario('swim', async () => {
  const r = await ev(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)); if (G.inCar()) G.exitCar(true); await wait(300); const pc = G.playerChar(), W = G.wanted;
    const gwait = async sec => { const t0 = G.t; while (G.t - t0 < sec) await wait(30); };
    pc.pos.set(960, 0, -200); G.camYaw = Math.PI / 2; for (let k = 0; k < 100 && !pc.swimming; k++) { pc.pos.set(960, 0, -200); await gwait(0.1); } if (!pc.swimming) return { err: 'not swimming in the sea at x=960' };
    G.noRender = true; const x0 = pc.pos.clone(), t0 = G.t; G.keys.add('KeyW'); G.keys.add('ShiftLeft'); await gwait(1.5); G.keys.delete('ShiftLeft'); const fast = Math.hypot(pc.pos.x - x0.x, pc.pos.z - x0.z) / Math.max(0.1, G.t - t0);
    G.keys.delete('KeyW'); const y0 = pc.pos.y; G.keys.add('KeyQ'); await gwait(1.5); const dived = pc.diving, y1 = pc.pos.y, br = pc.breath; G.keys.delete('KeyQ'); await gwait(0.6); G.noRender = false;
    if (fast < 6) return { err: 'sprint swim too slow: ' + fast.toFixed(1) + ' m/s' }; if (!dived || y1 > y0 - 0.8 || br >= 30) return { err: `dive did not work (diving ${dived}, y ${y0.toFixed(2)} -> ${y1.toFixed(2)}, breath ${br})` };
    pc.pos.set(-200, 0, 40); await gwait(0.4); return { info: `crawl ${fast.toFixed(1)} m/s, dove ${(y0 - y1).toFixed(1)} m, breath ${br.toFixed(1)}s` };
  });
  return r.err ? { fail: r.err } : { info: r.info };
});

await scenario('hands', async () => {
  const r = await ev(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), H = G.hands, log = []; const until = async (f, ms = 8000) => { G.noRender = true; const g0 = G.t; try { while (G.t - g0 < ms / 1000) { if (f()) return true; await wait(40); } return false; } finally { G.noRender = false; } };
    if (!H) return { err: 'no hands system' }; if (G.inCar()) G.exitCar(true); await until(() => !G.inCar(), 2000); while (G.director.active) { G.keysOnce.add('Space'); await wait(80); }
    const pc = G.playerChar(); H.slots = [null, null, null, null, null]; H.sel = null;
    const bar = document.getElementById('hotbar'); if (!bar || bar.children.length !== 10) return { err: 'hotbar does not have 10 slots' }; if (!/\$/.test(bar.children[8].textContent) || !/bank/.test(bar.children[9].textContent)) return { err: 'slots 9/10 do not show cash and bank' };
    await until(() => H.world.length >= 3, 15000); if (H.world.length < 3) return { err: 'no items lying around (' + H.world.length + ')' }; log.push(H.world.length + ' items nearby');
    // pick up a can, drink it
    H.drop('can', pc.pos); for (let k = 0; k < 20 && H.holding() !== 'can'; k++) { G.keysOnce.add('KeyE'); await until(() => H.holding() === 'can', 300); } if (H.holding() !== 'can') return { err: 'E did not pick up the can' };
    pc.health = 50; G.mouse.rOnce = true; await until(() => !H.holding(), 2000); if (pc.health < 60) return { err: 'drinking did not heal' }; log.push('picked up and drank a soda');
    // throw a ball: it flies and lands somewhere else
    H.add('ball'); const p0 = pc.pos.clone(); G.mouse.lOnce = true; await until(() => H.flying.length > 0, 1000); if (!H.flying.length) return { err: 'left click did not throw' };
    await until(() => H.flying.length === 0, 8000); const ball = H.world[H.world.length - 1]; const dist = Math.hypot(ball.m.position.x - p0.x, ball.m.position.z - p0.z); if (dist < 3) return { err: 'ball did not travel (' + dist.toFixed(1) + ' m)' }; log.push('threw a ball ' + dist.toFixed(0) + ' m');
    // a bottle smashes
    H.add('bottle'); G.mouse.lOnce = true; await until(() => H.flying.length > 0, 1000); const before = H.world.filter(w => w.kind === 'bottle' && w.dropped).length; await until(() => H.flying.length === 0, 8000); if (H.world.filter(w => w.kind === 'bottle' && w.dropped).length !== before) return { err: 'bottle did not smash' }; log.push('bottle smashed');
    // drop with Z, slot keys, gift
    H.add('brick'); G.keysOnce.add('KeyZ'); await until(() => !H.holding(), 1500); if (H.holding()) return { err: 'Z did not drop' };
    H.add('flowers'); H.deselect(); G.keysOnce.add('Digit' + (H.slots.indexOf('flowers') + 4)); await until(() => H.holding() === 'flowers', 1500); if (H.holding() !== 'flowers') return { err: 'number key did not select the item' };
    const P = { id: 'x', name: 'Test', trait: 'kind', opinion: 50 }; const g = H.giveTo(P); if (!g || g.value < 10 || H.holding()) return { err: 'gift failed' }; log.push('drop, select, gift');
    return { log };
  });
  return r.err ? { fail: r.err } : { info: r.log.join(' > ') };
});

await scenario('shops', async () => {
  const r = await ev(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), log = []; const until = async (f, ms = 15000) => { G.noRender = true; const g0 = G.t; try { while (G.t - g0 < ms / 1000) { if (f()) return true; await wait(40); } return false; } finally { G.noRender = false; } };
    if (G.inCar()) G.exitCar(true); const u = G.gunShop; if (!u || u.kind !== 'guns') return { err: 'no gun shop' }; log.push('gun shop: ' + u.name);
    const pc = G.playerChar(); pc.pos.set(u.door.x + u.face.nx * 2, 0, u.door.z + u.face.nz * 2); if (!await until(() => u.I && G.interiors.open.includes(u))) return { err: 'gun shop interior did not load' };
    pc.pos.set(u.I.service.x - u.I.inward.x * 1.0, 0, u.I.service.z - u.I.inward.z * 1.0); await until(() => G.interiors.inside === u, 4000);
    G.cash = Math.max(G.cash, 5000); const a0 = G.ammo.pistol || 0; G.hands.slots = ['ball', null, null, null, null]; G.hands.sel = null;
    await until(() => false, 300); G.keysOnce.add('Digit4'); await until(() => (G.ammo.pistol || 0) > a0, 3000);
    if ((G.ammo.pistol || 0) <= a0) return { err: 'buying pistol ammo at the counter failed' }; if (G.hands.sel != null) return { err: 'counter key also selected a hand slot' }; log.push('bought ammo, slot untouched');
    if (G.quests.lines.length < 5) return { err: 'side quest lines: ' + G.quests.lines.length }; log.push(G.quests.lines.length + ' side quest lines');
    // closet: buying an outfit keeps it
    const A = G.activities; A.orig = A.current(); A.draft = { ...A.orig, tint: 0x335577 }; A.wardrobe = true; A.buy(); if (!((G.save.closet || [])[G.cur] || []).length) return { err: 'bought outfit not kept in closet' }; log.push('closet keeps outfits');
    pc.pos.set(u.door.x + u.face.nx * 6, 0, u.door.z + u.face.nz * 6); return { log };
  });
  return r.err ? { fail: r.err } : { info: r.log.join(' > ') };
});

await scenario('gamepad', async () => {
  const r = await ev(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)); if (G.inCar()) G.exitCar(true); await wait(300); while (G.director.active) { G.keysOnce.add('Space'); await wait(80); }
    const btn = () => ({ pressed: false, value: 0 }); const pad = { connected: true, id: 'Xbox Wireless Controller (STANDARD GAMEPAD)', axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) };
    const orig = navigator.getGamepads; navigator.getGamepads = () => [pad];
    try {
      const pc = G.playerChar(); const p0 = pc.pos.clone(); const cam = new pc.pos.constructor(); G._camObj.getWorldDirection(cam); cam.y = 0; cam.normalize();
      const gwait = async sec => { const t1 = G.t; while (G.t - t1 < sec) await wait(20); };
      pad.axes[1] = -1; G.noRender = true; await gwait(1.2); pad.axes[1] = 0; G.noRender = false; await gwait(0.2);
      const d = pc.pos.clone().sub(p0); d.y = 0; const fwd = d.length() > 0.5 ? (d.x * cam.x + d.z * cam.z) / d.length() : 0;
      if (d.length() < 2 || fwd < 0.8) return { err: `left stick did not walk forward (moved ${d.length().toFixed(1)} m, fwd ${fwd.toFixed(2)})` };
      pad.buttons[9] = { pressed: true, value: 1 }; await gwait(0.15); pad.buttons[9] = btn(); await gwait(0.15); if (G.state !== 'pause') return { err: 'Menu button did not pause' };
      pad.buttons[9] = { pressed: true, value: 1 }; await gwait(0.15); pad.buttons[9] = btn(); await gwait(0.15); if (G.state !== 'play') return { err: 'Menu button did not resume' };
      return { info: `stick walked ${d.length().toFixed(1)} m forward, Menu pauses and resumes` };
    } finally { navigator.getGamepads = orig; G.pad.release(); if (G.state === 'pause') G._pause(false); }
  });
  return r.err ? { fail: r.err } : { info: r.info };
});

await scenario('vehicle-facing', async () => {
  const r = await ev(() => { const bad = []; for (const id of ['sedan', 'police']) { const v = new G.VehicleClass(id === 'police' ? 'police' : 'marlin', G.scene, 0x3366cc); if (v.assetId !== id) v.applyAsset(id); if (v.assetId === id) { const body = v.visual.children.find(c => c.type !== 'Mesh' || c.children.length); if (!body || Math.abs(Math.abs(body.rotation.y) - Math.PI) > 0.01) bad.push(id); const fr = v.wheels.filter(w => w.front); if (v.wheels.length && (!fr.length || fr.some(w => w.g.position.z < 0))) bad.push(id + ' wheels'); } v.remove?.(); } return bad; });
  return r.length ? { fail: 'backwards models: ' + r.join(', ') } : { info: 'sedan and police turned nose-first, front wheels steer' };
});

await scenario('drive', async () => {
  const ok = await ev(() => { const p = G.playerPos(); const v = G.vehicles.filter(v => v.mode !== 'ai' || true).sort((a, b) => a.pos.distanceTo(p) - b.pos.distanceTo(p))[0]; if (!v) return false; G._test.enterCar(v); return !!G.inCar(); });
  if (!ok) return { fail: 'could not enter a car' };
  await page.keyboard.down('KeyW'); await fast(3500); await page.keyboard.up('KeyW');
  const r = await ev(() => { const v = G.inCar(); return { sp: v ? Math.abs(v.speed) : 0, nan: v ? !isFinite(v.pos.x) : true }; });
  await page.keyboard.press('KeyF'); await sleep(600);
  if (r.nan) return { fail: 'car position NaN' };
  return { info: 'speed ' + r.sp.toFixed(1) };
});

await scenario('combat-street', async () => {
  const r = await ev(() => {
    const pc = G.playerChar(); const ped = G.npcs.peds.find(p => !p.ch.dead && p.ch.pos.distanceTo(pc.pos) < 60) || G.npcs.peds.find(p => !p.ch.dead);
    if (!ped) return { skip: true };
    ped.ch.health -= 200; ped.ch.die(new (G.playerPos().constructor)(1, 0, 0)); G.wanted.crime('murder', ped.ch.pos, { weapon: true });
    return { dead: ped.ch.dead, wl: G.wanted.level };
  });
  if (r.skip) return { info: 'no peds nearby' };
  await fast(1500); await ev(() => { G.wanted.clear?.(); G.wanted.level = 0; });
  return r.dead ? { info: 'ped killed, wanted ' + r.wl } : { fail: 'ped did not die' };
});

// ---------------------------------------------------------------- interiors
await scenario('police', async () => {
  const r = await ev(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), W = G.wanted, log = []; const until = async (f, ms = 20000) => { G.noRender = true; const g0 = G.t; try { while (G.t - g0 < ms / 1000) { if (f()) return true; await wait(50); } return false; } finally { G.noRender = false; } };
    if (G.inCar()) G.exitCar(true); W.reset(); const d0 = G.diff, p = G.playerPos();
    // escalation is paced and capped
    const pol0 = G.save.police; G.save.police = 'normal';
    G.diff = 'normal'; for (let k = 0; k < 8; k++) W.crime('copAssault', p, { forceReport: true, weapon: true });
    if (W.level > 3) return { err: 'eight crimes in a row jumped straight to ' + W.level + ' stars' }; log.push('8 crimes at once -> ' + W.level + '*');
    for (let k = 0; k < 10; k++) { W.lastEsc = -99; W.crime('copAssault', p, { forceReport: true }); } if (W.level > 5) return { err: 'normal mode went past 5 stars' };
    G.diff = 'relaxed'; W.update(0.016); if (W.level > 3) return { err: 'easy mode allows ' + W.level + ' stars' }; log.push('caps 5 / easy 3');
    // police presence: FEW caps low and climbs slowly; OFF keeps them at the station
    G.save.police = 'few'; G.diff = 'normal'; W.reset(); for (let k = 0; k < 10; k++) W.crime('copAssault', p, { forceReport: true, weapon: true });
    if (W.level > 2) return { err: 'FEW police: ten crimes in a row gave ' + W.level + ' stars' };
    W.lastRaise = -99; for (let k = 0; k < 10; k++) { W.lastRaise = -99; W.crime('copAssault', p, { forceReport: true }); } if (W.level > 3) return { err: 'FEW police went past 3 stars' };
    G.save.police = 'off'; W.reset(); W.crime('copAssault', p, { forceReport: true }); if (W.level) return { err: 'POLICE OFF still raised stars' }; log.push('few caps 3, off stays home');
    G.save.police = 'few'; G.diff = 'relaxed';
    // few, slow cops that stay out of the sea
    W.level = 3; W.status = 'seen'; await until(() => false, 20000);
    const cars = G.npcs.policeCars.filter(v => v.health > 0).length; if (cars > 2) return { err: 'easy mode at 3 stars sent ' + cars + ' cars' };
    const fast = G.npcs.policeCars.filter(v => v.speed > 14).length; if (fast) return { err: 'police car over the easy speed limit' }; log.push(`easy 3*: ${cars} cars, max ${Math.max(0, ...G.npcs.policeCars.map(v => v.speed)).toFixed(1)} m/s`);
    const v = G.npcs.policeCars[0] || G.npcs.spawnPoliceCar(p);
    if (v) { const pc = G.playerChar(); pc.pos.set(900, 0, -100); v.pos.set(770, 0, -100); v.heading = Math.PI / 2; v.ai.path = []; await until(() => false, 8000); if (v.health > 0 && !v.sunk && G.world && (window.__isWater ? window.__isWater(v.pos.x, v.pos.z) : false)) return { err: 'police car drove into the sea (x ' + v.pos.x.toFixed(0) + ')' }; log.push('stops at the shore x=' + v.pos.x.toFixed(0)); pc.pos.set(p.x, 0, p.z); }
    // hiding in a building clears the heat
    W.reset(); G.diff = 'normal'; W.level = 2; W.status = 'search'; W.center = { x: p.x, z: p.z }; W.radius = 200; W.unseenT = 30;
    for (const c of G.npcs.cops) c.ch.remove(); G.npcs.cops.length = 0; for (const c of G.npcs.policeCars) c.health = 0;
    const u = G.interiors.units.find(u => u.kind === 'store' || u.kind === 'eatery'); const pc = G.playerChar(); pc.pos.set(u.door.x + u.face.nx * 2, 0, u.door.z + u.face.nz * 2);
    await until(() => u.I && G.interiors.open.includes(u), 8000); pc.pos.set(u.I.service.x - u.I.inward.x * 2, 0, u.I.service.z - u.I.inward.z * 2);
    if (!await until(() => W.hidden, 4000)) return { err: 'hiding inside did not register' };
    if (!await until(() => W.level === 0, 40000)) return { err: 'hiding did not shake the cops' }; log.push('hid inside ' + u.name);
    // hide spots on the map, and ducking down in a parked car
    W.reset(); W.level = 2; W.status = 'search'; W.center = { x: pc.pos.x, z: pc.pos.z }; W.radius = 200; W.unseenT = 30; if (G.interiors.inside) { pc.pos.set(u.door.x + u.face.nx * 6, 0, u.door.z + u.face.nz * 6); await until(() => !G.interiors.inside, 5000); }
    G.hours = 14; await until(() => !W.hidden && G.hud.blips().some(b => b.ch === 'H'), 6000);
    if (!G.hud.blips().some(b => b.ch === 'H')) return { err: 'no hide spots on the map while wanted (hidden ' + W.hidden + ', inside ' + !!G.interiors.inside + ')' };
    { const car = new G.VehicleClass('marlin', G.scene, 0x888888); car.pos.set(pc.pos.x + 3, 0, pc.pos.z); car.mode = 'parked'; G.vehicles.push(car); G._test.enterCar(car); await until(() => G.inCar() === car, 3000); car.vel.set(0, 0);
      if (!await until(() => W.ducked && W.hidden, 8000)) return { err: 'ducking down in a parked car did not hide you' }; log.push('H spots + ducked in car'); G.exitCar(true); await until(() => !G.inCar(), 3000); W.reset(); }
    // stealing a car with nobody close: nothing happens
    for (const q of G.npcs.peds) if (Math.hypot(q.ch.pos.x - pc.pos.x, q.ch.pos.z - pc.pos.z) < 20) q.ch.pos.x += 40;
    W.crime('theft', pc.pos); if (W.level) return { err: 'unwitnessed car theft brought cops' };
    // midnight clears search heat
    W.level = 2; W.status = 'search'; G.hours = 23.9; G.daily.lastH = 23.9; await until(() => G.hours < 1 && G.hours > 0.01, 20000); G.daily.update(0.01);
    if (W.level) return { err: 'midnight shift change did not clear the heat' }; log.push('theft unwitnessed, midnight clears');
    G.diff = d0; G.save.police = pol0; return { log };
  });
  await ev(async () => { const W = G.wanted; W.reset(); G.diff = G.diff || 'relaxed'; if (G.save.police !== 'few') G.save.police = 'few'; if (G.inCar()) G.exitCar(true); const pc = G.playerChar(); if (G.interiors.inside) pc.pos.set(-200, 0, 40); G.diff = 'relaxed'; });
  return r.err ? { fail: r.err } : { info: r.log.join(' > ') };
});

await scenario('interiors-build-all-kinds', async () => {
  const r = await ev((quick) => {
    const I = G.interiors, out = { built: 0, bad: [] }; const kinds = {};
    for (const u of I.units) (kinds[u.kind] = kinds[u.kind] || []).push(u);
    const sample = []; for (const k in kinds) { const l = kinds[k]; for (let i = 0; i < Math.min(l.length, quick ? 1 : 3); i++) sample.push(l[Math.floor(i * l.length / Math.min(l.length, quick ? 1 : 3))]); }
    for (const u of sample) {
      try {
        const Ix = I.build(u); out.built++;
        let nan = false; Ix.group.traverse(o => { if (o.geometry) { const a = o.geometry.attributes.position.array; for (let i = 0; i < a.length; i += 97) if (!isFinite(a[i])) { nan = true; break; } } });
        if (nan) out.bad.push(u.kind + ':' + u.id + ' NaN geometry');
        if (!Ix.boxes.length) out.bad.push(u.kind + ':' + u.id + ' no collision');
        if (u.kind !== 'house' && u.kind !== 'safe' && !Ix.service && !['laundry', 'yoga', 'police'].includes(u.kind)) out.bad.push(u.kind + ':' + u.id + ' no service point');
        for (const b of Ix.boxes) G.world.col.boxes && (b.h = 0);
        Ix.group.traverse(o => o.geometry && o.geometry.dispose());
      } catch (e) { out.bad.push(u.kind + ':' + u.id + ' ' + e.message); }
    }
    return out;
  }, QUICK);
  return r.bad.length ? { fail: r.bad.slice(0, 6).join('; ') } : { info: r.built + ' interiors built' };
});

await scenario('interiors-enter-and-exit', async () => {
  const kinds = QUICK ? ['house', 'store', 'eatery'] : ['house', 'store', 'eatery', 'bar', 'food', 'mall', 'hospital', 'police', 'safe', 'clothes', 'laundry', 'salon', 'records'];
  const bad = [];
  for (const k of kinds) {
    const r = await ev(async (k) => {
      const I = G.interiors; const u = I.units.find(x => x.kind === k); if (!u) return { skip: true };
      const until = async (f, ms = 30000) => { const t = performance.now(); while (performance.now() - t < ms) { if (f()) return true; await new Promise(r => setTimeout(r, 150)); } return false; };
      const pc = G.playerChar(), n = u.face; pc.pos.set(u.door.x + n.nx * 3, 0, u.door.z + n.nz * 3);
      await until(() => I.open.includes(u));
      if (!I.open.includes(u)) return { err: 'did not open' };
      // doorway must be walkable both ways, and the interior must route back to the door
      const col = G.world.col; let blocked = null;
      for (let s = 2.5; s >= -2.5; s -= 0.25) { const q = { x: u.door.x - n.nx * s, z: u.door.z - n.nz * s }; const h = col.circle(q, 0.35); if (h) { blocked = s.toFixed(2) + ' ' + h.box.tag; break; } }
      if (blocked) return { err: 'doorway blocked at ' + blocked };
      pc.pos.set(u.door.x - n.nx * 1.5, 0, u.door.z - n.nz * 1.5); await until(() => I.inside === u);
      if (I.inside !== u) return { err: 'not detected inside' };
      if (u.life && u.life.nav) { const deep = { x: u.door.x - n.nx * u.D * 0.7, z: u.door.z - n.nz * u.D * 0.7 }; const L = I.life; const a = { ch: { pos: deep }, path: [] }; L.go(u, a, I.life && u.I.entryIn); if (!a.path.length) return { err: 'no path back to door' }; }
      pc.pos.set(u.door.x + n.nx * 25, 0, u.door.z + n.nz * 25); await until(() => !I.open.includes(u));
      if (I.open.includes(u)) return { err: 'did not close after leaving' };
      if (u.b.box && u.b.box.h <= 0 && !I.open.some(o => o.b === u.b)) return { err: 'building collision not restored' };
      return { ok: true };
    }, k);
    if (r.err) bad.push(k + ': ' + r.err);
  }
  return bad.length ? { fail: bad.join('; ') } : { info: kinds.length + ' kinds entered and exited' };
});

await scenario('interior-simulation', async () => {
  await ev(async () => { G.hours = 12.8; const I = G.interiors; const u = I.units.find(x => x.kind === 'eatery' && x.sub === 'diner') || I.units.find(x => x.kind === 'eatery'); const pc = G.playerChar(), n = u.face; pc.pos.set(u.door.x + n.nx * 3, 0, u.door.z + n.nz * 3); const t = performance.now(); while (!u.life && performance.now() - t < 30000) await new Promise(r => setTimeout(r, 150)); pc.pos.set(u.door.x - n.nx * 2, 0, u.door.z - n.nz * 2); window.__simU = u; });
  const seen = new Set(); let stuck = null;
  for (let i = 0; i < (QUICK ? 4 : 8); i++) {
    await fast(5000);
    const st = await ev(() => { const L = window.__simU.life; if (!L) return null; return L.actors.map(a => ({ s: a.role + ':' + a.state, nan: !isFinite(a.ch.pos.x), walk: a.path.length, id: a.ch.root.id })); });
    if (!st) return { fail: 'simulation not running' };
    for (const a of st) { seen.add(a.s); if (a.nan) stuck = 'actor NaN position'; }
  }
  if (stuck) return { fail: stuck };
  const need = ['customer:sit']; const miss = need.filter(s => ![...seen].includes(s));
  if (miss.length) return { fail: 'never saw ' + miss.join(',') + ' (saw ' + [...seen].join(' ') + ')' };
  return { info: 'states: ' + [...seen].join(' ') };
});

await scenario('interior-combat', async () => {
  const r = await ev(async () => {
    const u = window.__simU; if (!u || !u.life) return { err: 'no running interior' };
    const T = G.interiors.targets(); if (!T.length) return { err: 'no targets exposed' };
    const victim = T.find(a => a.role === 'customer' && !a.ch.dead) || T.find(a => !a.ch.dead);
    victim.ch.health = -1; victim.ch.die(new (G.playerPos().constructor)(1, 0, 0));
    { const g0 = G.t, w0 = performance.now(); while (G.t - g0 < 1 && performance.now() - w0 < 60000) await new Promise(r => setTimeout(r, 150)); }
    const L = u.life; const fleeing = L.actors.filter(a => !a.ch.dead && (a.state === 'leave' || a.state === 'cower')).length;
    return { panic: L.panic, fleeing, seatsFreed: !u.I.seats.some(s => s.busy === victim) };
  });
  if (r.err) return { fail: r.err };
  if (!r.panic) return { fail: 'no panic after a killing' };
  if (!r.seatsFreed) return { fail: 'dead customer still holds a seat' };
  return { info: r.fleeing + ' people fled or took cover' };
});

await scenario('voices', async () => {
  const r = await ev(() => { const V = G.voices; if (!V) return { err: 'voice system missing' };
    const pc = G.playerChar(); let thrown = null;
    try { V.say(pc, 'Testing, one two.'); V.narrate('frida', 'Hey.'); V.line('greet', 'eatery'); V.line('chat'); } catch (e) { thrown = e.message; }
    const banks = ['greet', 'order', 'thanks', 'chat', 'panic', 'witness', 'resident'].filter(b => !V.line(b, 'eatery'));
    return { thrown, banks, synth: !!V.synth };
  });
  if (r.err || r.thrown) return { fail: r.err || r.thrown };
  if (r.banks.length) return { fail: 'empty line banks: ' + r.banks };
  return { info: 'speech engine ' + (r.synth ? 'available' : 'absent, bubbles only') };
});

await scenario('street-to-shop', async () => {
  let r; for (let attempt = 0; attempt < 2; attempt++) { r = await ev(async (attempt) => {
    const u = window.__simU; if (!u || !u.life) return { err: 'no running interior' };
    u.life.panic = false; u.life.open = true;
    // put a pedestrian on the sidewalk in clear view of the door and ask for a customer
    const curb = G.interiors.life.curb(u), I = u.I; const p = G.npcs.peds.filter(q => !q.ch.dead && !q.cop)[attempt] || null;
    if (!p) return { info: 'no pedestrians to recruit' };
    p.fleeT = 0; p.errand = null; p.ai = { mode: 'wander' }; p.style = 'walk';
    p.ch.pos.set(curb.x - I.inward.x * 1.5 + I.tangent.x * 18, 0, curb.z - I.inward.z * 1.5 + I.tangent.z * 18);
    const ok = G.npcs.recruit(u, curb); if (!ok) return { err: 'recruit refused a clear pedestrian' };
    const before = u.life.actors.length; G.noRender = true; const g0 = G.t, w0 = performance.now(); while (G.t - g0 < 25 && performance.now() - w0 < 120000 && !u.life.actors.some(a => a.ch === p.ch)) await new Promise(r => setTimeout(r, 200)); G.noRender = false;
    const adopted = u.life.actors.some(a => a.ch === p.ch);
    const atDoor = Math.hypot(p.ch.pos.x - curb.x, p.ch.pos.z - curb.z) < 1.6;
    return adopted || atDoor || p.ai.mode !== 'errand' ? { info: adopted ? 'pedestrian walked in and became a customer' : atDoor ? 'pedestrian reached the shop door (shop full)' : 'errand ended (' + p.ai.mode + ')' } : { err: 'pedestrian never arrived, still ' + Math.hypot(p.ch.pos.x - curb.x, p.ch.pos.z - curb.z).toFixed(1) + ' m away; fleeT ' + p.fleeT + ' inList ' + G.npcs.peds.includes(p) + ' wanted ' + G.wanted.level + ' panic ' + u.life.panic };
  }, attempt); if (!r.err) break; }
  return r.err ? { fail: r.err } : { info: r.info };
});

await scenario('audio', async () => {
  const r = await ev(() => { const A = G.audio; if (!A.ctx) A.init(); const S = A.scape; if (!S || !S.ready) return { err: 'soundscape not initialised' };
    let thrown = null; try { S.doorChime(); S.doorHouse(); S.register(); S.clink(); for (const f of ['street', 'tile', 'wood', 'carpet', 'sand']) S.footstep(f); S.gunshot(3, false); S.gunshot(40, true); S.bird(1); S.distantCity(1);
      S.update({ indoor: true, space: 'hall', venue: 'mall', crowd: 6, night: 0.2, onFoot: true, moved: 0.8, surface: 'tile' }, 0.016); S.update({ indoor: false, space: 'street', night: 1, onFoot: true, moved: 0.8 }, 0.016); } catch (e) { thrown = e.message; }
    return { thrown, state: A.ctx.state, nodes: !!(S.conv && S.musicF && S.murmur) };
  });
  if (r.err || r.thrown) return { fail: r.err || r.thrown };
  return r.nodes ? { info: 'mix chain, reverb, beds ok (context ' + r.state + ')' } : { fail: 'audio graph incomplete' };
});

await scenario('chapter-2', async () => {
  const r = await ev(async () => {
    const M = G.missions, wait = ms => new Promise(r => setTimeout(r, ms)), log = []; const until = async (f, ms = 40000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 150000) { if (f()) return true; if (G.director.active) G.keysOnce.add('Space'); await wait(60); } return false; } finally { G.noRender = false; } };
    G.wanted.level = 0; ['prologue', 'hot', 'late', 'golden', 'static', 'van', 'dorado'].forEach(id => M.done.add(id));
    M.update(0.016); const def = id => M.defs.find(d => d.id === id);
    if (!def('coralway') || !def('receipts') || !def('galleria')) return { err: 'chapter 2 missions not registered' };
    const pc = G.playerChar(), go = (u, d) => pc.pos.set(u.door.x - u.face.nx * d, 0, u.door.z - u.face.nz * d), front = u => pc.pos.set(u.door.x + u.face.nx * 3, 0, u.door.z + u.face.nz * 3);
    // 1. Coffee at Hopper's
    M.active = null; M.start(def('coralway')); await until(() => !!M.active); const cw = M.active; if (!cw) return { err: 'coralway did not start' };
    front(cw.u); await until(() => cw.u.I && G.interiors.open.includes(cw.u)); const svc = cw.u.I.service; pc.pos.set(svc.x, 0, svc.z); await until(() => M.done.has('coralway'));
    if (!M.done.has('coralway')) return { err: 'coralway did not pass (stage ' + cw.stage + ')' }; log.push('coralway');
    // 2. Paper Trail
    M.active = null; M.start(def('receipts')); await until(() => !!M.active); const pt = M.active; if (!pt || pt.shops.length !== 3) return { err: 'paper trail shops: ' + (pt ? pt.shops.length : 'none') };
    for (const u of pt.shops) { front(u); await until(() => u.I && G.interiors.open.includes(u)); const s2 = u.I.service; pc.pos.set(s2.x, 0, s2.z); await until(() => G.interiors.inside === u); G.keys.add('KeyE'); G.noRender = true; await until(() => pt.done.has(u), 90000); G.noRender = false; G.keys.delete('KeyE'); if (!pt.done.has(u)) return { err: 'could not read books at ' + u.name + ' (inside ' + (G.interiors.inside && G.interiors.inside.name) + ')' }; G.wanted.level = 0; }
    pc.pos.set(pt.safe.pos.x, 0, pt.safe.pos.z); await until(() => M.done.has('receipts')); if (!M.done.has('receipts')) return { err: 'paper trail did not pass at the safehouse' }; log.push('receipts');
    // 3. Opening Night
    M.active = null; M.start(def('galleria')); await until(() => !!M.active); const on = M.active; if (!on) return { err: 'galleria did not start' };
    front(on.u); await until(() => on.stage >= 1); if (on.stage < 1) return { err: 'Artemisia not spawned' };
    pc.pos.set(on.art.pos.x - on.u.I.inward.x * 1.2, 0, on.art.pos.z - on.u.I.inward.z * 1.2); await until(() => on.stage === 2);
    if (on.stage !== 2) return { err: 'confrontation did not trigger' };
    for (let k = 0; k < 120 && !M.done.has('galleria'); k++) { const a = on.art; pc.pos.set(a.pos.x + 0.5, 0, a.pos.z); G.keysOnce.add('KeyE'); await wait(250); }
    if (!M.done.has('galleria')) return { err: 'could not tackle Artemisia' }; log.push('galleria');
    G.wanted.level = 0; return { log };
  });
  return r.err ? { fail: r.err } : { info: 'played through: ' + r.log.join(' > ') };
});

// ---------------------------------------------------------------- people: talk, opinions, friends, backup, personalities
await scenario('social', async () => {
  const r = await ev(async () => {
    const S = G.social, wait = ms => new Promise(r => setTimeout(r, ms)); const until = async (f, ms = 15000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 120000) { if (f()) return true; await wait(60); } return false; } finally { G.noRender = false; } };
    if (!S) return { err: 'no social system' };
    G.wanted.level = 0; const pc = G.playerChar(); let ped = G.npcs.peds.find(p => !p.ch.dead && p.ai.mode !== 'sunbathe' && p.fleeT <= 0) || G.npcs.spawnPed(pc.pos); if (!ped) return { err: 'no ped' }; ped.fleeT = 0; ped.ai.mode = 'wander';
    for (let k = 0; k < 20 && !S.talk; k++) { ped.talkFreeze = 5; pc.pos.set(ped.ch.pos.x + 1.2, 0, ped.ch.pos.z); await wait(150); G.keysOnce.add('KeyG'); await wait(250); }
    if (!S.talk) return { err: 'G did not open a conversation (in car ' + !!G.inCar() + ', nearest ' + !!S.nearest() + ')' };
    const P = S.talk.P; if (!P.name || !P.trait) return { err: 'no persona' };
    const o0 = P.opinion; for (let k = 0; k < 6 && P.opinion <= o0; k++) { if (!S.talk) { ped.talkFreeze = 5; pc.pos.set(ped.ch.pos.x + 1.2, 0, ped.ch.pos.z); G.keysOnce.add('KeyG'); await until(() => !!S.talk, 3000); } await until(() => S.talk && !S.talk.busy, 30000); G.keysOnce.add('Digit1'); await until(() => P.opinion > o0, 30000); }
    const weapon0 = G.weapon; if (P.trait !== 'grumpy' && P.opinion <= o0) return { err: 'chatting did not change opinion (' + P.trait + ')' };
    if (G.weapon !== weapon0) return { err: 'reply keys switched weapons' };
    P.opinion = 80; for (let k = 0; k < 5 && !S.contacts.some(c => c.id === P.id); k++) { if (!S.talk) { ped.talkFreeze = 5; pc.pos.set(ped.ch.pos.x + 1.2, 0, ped.ch.pos.z); G.keysOnce.add('KeyG'); await until(() => !!S.talk, 3000); } await until(() => S.talk && !S.talk.busy, 30000); G.keysOnce.add('Digit4'); await until(() => S.contacts.some(c => c.id === P.id), 30000); }
    if (!S.contacts.some(c => c.id === P.id)) return { err: 'number not added at opinion 80' };
    await until(() => !S.talk || !S.talk.busy, 30000); G.keysOnce.add('KeyG'); await until(() => !S.talk);
    const c = S.contacts.find(c => c.id === P.id); S.call(c); if (!S.companions.length) return { err: 'contact did not come' };
    const comp = S.companions[0]; if (!await until(() => Math.hypot(comp.ch.pos.x - pc.pos.x, comp.ch.pos.z - pc.pos.z) < 4, 20000)) return { err: 'companion did not catch up: d=' + Math.hypot(comp.ch.pos.x - pc.pos.x, comp.ch.pos.z - pc.pos.z).toFixed(1) + ' vis ' + comp.ch.root.visible + ' t ' + G.t.toFixed(1) };
    S.callPartner(true); if (!S.partnerActive()) return { err: 'partner did not join' };
    [...S.companions].forEach(x => S.dismiss(x)); if (S.companions.length) return { err: 'dismiss failed' };
    // personalities: a tough one squares up, a gossip films, everyone else runs
    const peds = G.npcs.peds.filter(p => !p.ch.dead).slice(0, 6); const roles = ['tough', 'gossip', 'nervous'];
    peds.slice(0, 3).forEach((p, k) => { S.persona(p.ch).trait = roles[k]; p.ai.mode = 'wander'; p.fleeT = 0; p.ch.pos.set(pc.pos.x + 8 + k * 2, 0, pc.pos.z + 3); });
    const was = G.weapon; G.weapon = 'fists'; G.npcs.scare(pc.pos, 30); G.weapon = was;
    const modes = peds.slice(0, 3).map(p => p.ai.mode + (p.fleeT > 0 ? '+flee' : ''));
    if (peds[0].ai.mode !== 'confront') return { err: 'tough ped did not confront: ' + modes };
    if (peds[1].ai.mode !== 'film') return { err: 'gossip did not film: ' + modes };
    if (!(peds[2].fleeT > 0)) return { err: 'nervous ped did not flee: ' + modes };
    const f0 = { x: peds[2].ch.pos.x, z: peds[2].ch.pos.z }; await until(() => Math.hypot(peds[2].ch.pos.x - f0.x, peds[2].ch.pos.z - f0.z) > 2, 3000); if (Math.hypot(peds[2].ch.pos.x - f0.x, peds[2].ch.pos.z - f0.z) <= 2) return { err: 'fleeing ped did not actually run' };
    peds.forEach(p => { p.ai.mode = 'wander'; p.fleeT = 0; });
    return { info: `${P.name} (${P.trait}) → friend, backup arrived, reactions ${modes.join(' / ')}` };
  });
  return r.err ? { fail: r.err } : { info: r.info };
});

// ---------------------------------------------------------------- pets: pet, roll over, adopt
await scenario('pets', async () => {
  const r = await ev(async () => {
    const A = G.animals, wait = ms => new Promise(r => setTimeout(r, ms)); const until = async (f, ms = 8000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 90000) { if (f()) return true; await wait(50); } return false; } finally { G.noRender = false; } };
    if (G.inCar()) G.exitCar(true); const pc = G.playerChar(); G.wanted.level = 0;
    let cat = A.list.find(a => a.kind === 'cat' && !a.adopted && !a.leash) || A.spawnStray(pc.pos); if (!cat) return { err: 'no stray to pet' };
    const kind = cat.kind; cat.bond = 0; cat.mode = 'wander'; cat.pos.set(pc.pos.x + 1.2, 0, pc.pos.z);
    G.keysOnce.add('KeyE'); if (!await until(() => cat.mode === 'pet')) return { err: 'E did not start petting' };
    if (!await until(() => G.petPose && G.petPose.lean > 0.5, 3000)) return { err: 'no petting pose on the player' };
    G.keysOnce.add('KeyY'); await until(() => false, 300); if (cat.adopted) return { err: 'adopted with no trust' };
    for (let k = 0; k < 3; k++) { cat.mode = 'wander'; cat.pos.set(pc.pos.x + 1.2, 0, pc.pos.z); G.keysOnce.add('KeyE'); await until(() => cat.mode === 'pet', 2000); }
    G.keysOnce.add('KeyE'); if (!await until(() => cat.mode === 'belly' && cat.roll > 0.6, 4000)) return { err: 'no roll over (mode ' + cat.mode + ', bond ' + cat.bond + ')' };
    G.keysOnce.add('KeyY'); if (!await until(() => cat.adopted)) return { err: 'Y did not adopt at bond ' + cat.bond };
    if (!(G.save.pets || []).some(p => p.name === cat.name)) return { err: 'adopted pet not saved' };
    await until(() => cat.mode === 'follow', 8000); if (cat.mode !== 'follow') return { err: 'adopted pet not following (' + cat.mode + ')' };
    return { info: `${cat.name} the ${kind}: petted, rolled over, adopted, following` };
  });
  return r.err ? { fail: r.err } : { info: r.info };
});

// ---------------------------------------------------------------- relaxed difficulty and the main story finale
await scenario('chapter-3', async () => {
  const r = await ev(async () => {
    const M = G.missions, wait = ms => new Promise(r => setTimeout(r, ms)), log = []; const until = async (f, ms = 40000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 150000) { if (f()) return true; if (G.director.active) G.keysOnce.add('Space'); await wait(60); } return false; } finally { G.noRender = false; } };
    if (G.diff !== 'relaxed') return { err: 'default difficulty is ' + G.diff };
    const pc = G.playerChar(); const a0 = pc.armor; pc.armor = 0; pc.health = 100; G.damagePlayer(10, pc.pos); if (Math.abs(pc.health - 95) > 0.01) return { err: 'relaxed damage not halved: ' + pc.health }; pc.health = 100; pc.armor = a0;
    G.wanted.level = 0; ['prologue', 'hot', 'late', 'golden', 'static', 'van', 'dorado', 'coralway', 'receipts', 'galleria'].forEach(id => M.done.add(id)); M.update(0.016);
    const def = id => M.defs.find(d => d.id === id); if (!def('lowtide') || !def('homecoming')) return { err: 'chapter 3 not registered' };
    if (G.story.next().id !== 'lowtide') return { err: 'tracker says next is ' + G.story.next().id };
    M.active = null; M.start(def('lowtide')); await until(() => !!M.active); const lt = M.active; if (!lt) return { err: 'low tide did not start' };
    if (!G.social.partnerActive()) return { err: 'partner not with you' };
    lt.stage = 1; pc.pos.set(lt.site.center.x, 0, lt.site.center.z - 30); await until(() => lt.stage >= 2); if (lt.guards.length < 8) { let ex = ''; try { lt.update(0.016); } catch (e) { ex = e.message + ' ' + (e.stack || '').split('\n')[1]; } return { err: 'guards: ' + lt.guards.length + ' stage ' + lt.stage + ' active ' + (M.active === lt) + ' ex ' + ex + ' help ' + G.hud._lastHelp }; }
    pc.pos.set(lt.site.safe.x, 0, lt.site.safe.z); G.keys.add('KeyE'); await until(() => lt.stage === 4 || !M.active, 30000); G.keys.delete('KeyE');
    if (lt.stage !== 4) return { err: 'safe not cracked (stage ' + lt.stage + ', ' + lt.crack.toFixed(1) + 's)' };
    log.push('safe cracked'); await until(() => !G.director.active && G.wanted.level > 0, 20000); G.wanted.level = 0; await until(() => M.done.has('lowtide'));
    if (!M.done.has('lowtide')) return { err: 'low tide did not pass' }; log.push('lowtide');
    await until(() => !G.director.active, 20000);
    G.save.contacts.push({ id: 'qa1', name: 'Qa Friend', trait: 'kind', job: 'pedestrian', kind: (window.__PED_LIST || [{ id: 'male' }])[0].id, tint: 0xffffff, opinion: 90 }, { id: 'qa2', name: 'Qa Robot', trait: 'tough', job: 'pedestrian', kind: 'male', tint: 0xffffff, opinion: 75 });
    M.active = null; M.start(def('homecoming')); await until(() => !!M.active); const hc = M.active; const u = hc.u;
    pc.pos.set(u.door.x + u.face.nx * 3, 0, u.door.z + u.face.nz * 3); await until(() => u.I && G.interiors.open.includes(u)); pc.pos.set(u.I.service.x - u.I.inward.x * 2, 0, u.I.service.z - u.I.inward.z * 2);
    await until(() => M.done.has('homecoming'), 60000); if (!M.done.has('homecoming')) return { err: 'finale did not finish (stage ' + hc.stage + ')' };
    const cr = document.getElementById('credits'); if (!cr) return { err: 'no credits' }; cr.remove(); log.push('homecoming + credits');
    await until(() => false, 3000);
    G.wanted.level = 0; return { log };
  });
  return r.err ? { fail: r.err } : { info: 'played through: ' + r.log.join(' > ') };
});

// ---------------------------------------------------------------- Act 4: hire, supply run, lunch rush, defend; empire income
await scenario('chapter-4', async () => {
  const r = await ev(async () => {
    const M = G.missions, E = G.empire, S = G.social, wait = ms => new Promise(r => setTimeout(r, ms)), log = []; const until = async (f, ms = 40000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 150000) { if (f()) return true; if (G.director.active) G.keysOnce.add('Space'); await wait(60); } return false; } finally { G.noRender = false; } };
    G.wanted.level = 0; if (G.inCar()) G.exitCar(true); ['prologue', 'hot', 'late', 'golden', 'static', 'van', 'dorado', 'coralway', 'receipts', 'galleria', 'lowtide', 'homecoming'].forEach(id => M.done.add(id)); M.update(0.016);
    const def = id => M.defs.find(d => d.id === id); if (!def('reopening') || !def('uninvited')) return { err: 'act 4 not registered' };
    M.active = null; M.start(def('reopening')); await until(() => !!M.active); const ro = M.active; if (!ro) return { err: 'reopening did not start (cine ' + !!G.director.active + ', line ' + (G.director.active && G.director.active.i) + ', state ' + G.state + ', dead ' + G.playerChar().dead + ')' };
    if (!E.active() || !E.owned('diner')) return { err: 'empire not unlocked' };
    const pc = G.playerChar();
    for (let n = 0; n < 2; n++) {
      const ped = G.npcs.peds.find(p => !p.ch.dead && !Object.values(E.s.staff).flat().some(x => x.id === p.ch.persona?.id)) || G.npcs.spawnPed(pc.pos); ped.fleeT = 0; ped.ai.mode = 'wander';
      S.persona(ped.ch).opinion = 75;
      for (let k = 0; k < 10 && !S.talk; k++) { ped.talkFreeze = 5; pc.pos.set(ped.ch.pos.x + 1.2, 0, ped.ch.pos.z); G.keysOnce.add('KeyG'); await until(() => !!S.talk, 1500); }
      if (!S.talk) return { err: 'could not talk to a recruit' };
      S.talk.P.opinion = 75; S.render(); // whoever answered, make them a friend
      await until(() => S.talk && !S.talk.busy, 20000); if (S.talk) { S.talk.P.opinion = 75; S.render(); }
      const before = (E.s.staff.diner || []).length; G.keysOnce.add('Digit6'); await until(() => (E.s.staff.diner || []).length > before, 20000);
      if ((E.s.staff.diner || []).length <= before) return { err: 'job offer (6) did not hire' };
      await until(() => !S.talk || !S.talk.busy, 20000); G.keysOnce.add('KeyG'); await until(() => !S.talk, 2000);
    }
    log.push('hired ' + E.s.staff.diner.map(p => p.job).join('+'));
    if (!await until(() => ro.stage === 1 && E.run)) return { err: 'supply run did not start' };
    const m = E.market(), v = new G.VehicleClass('pelican', G.scene, 0xffffff); v.pos.set(m.x, 0, m.z); v.mode = 'parked'; G.vehicles.push(v); G._test.enterCar(v); await until(() => G.inCar() === v, 3000); v.pos.set(m.x, 0, m.z); v.speed = 0;
    if (!await until(() => { if (G.inCar() === v) { v.speed = 0; if (Math.hypot(v.pos.x - m.x, v.pos.z - m.z) > 4) v.pos.set(m.x, 0, m.z); } return E.run && E.run.stage === 1; }, 15000)) return { err: 'crates did not load (stage ' + (E.run && E.run.stage) + ', in car ' + (G.inCar() === v) + ', d ' + Math.hypot(v.pos.x - m.x, v.pos.z - m.z).toFixed(1) + ')' };
    const site = E.site('diner'); v.pos.set(site.x, 0, site.z); v.speed = 0;
    if (!await until(() => ro.stage === 2, 15000)) return { err: 'crates not delivered' }; G.exitCar(true); log.push('supply run');
    const u = ro.u; pc.pos.set(u.door.x + u.face.nx * 3, 0, u.door.z + u.face.nz * 3); await until(() => u.I && G.interiors.open.includes(u)); pc.pos.set(u.I.service.x - u.I.inward.x * 2, 0, u.I.service.z - u.I.inward.z * 2);
    if (!await until(() => M.done.has('reopening'), 90000)) return { err: 'lunch rush did not finish (' + ro.rush.toFixed(1) + 's, inside ' + (G.interiors.inside === u) + ')' }; log.push('reopening');
    const safe0 = E.s.safe.diner || 0; E.s.stock.diner = 60; E.hourTick(); if (!((E.s.safe.diner || 0) > safe0)) return { err: 'no income after an hour' }; log.push('income $' + Math.round(E.s.safe.diner - safe0) + '/h');
    await until(() => !G.director.active, 20000);
    const dmg = G.damagePlayer; G.damagePlayer = () => {}; pc.health = 100;
    pc.pos.set(site.x, 0, site.z); M.active = null; M.start(def('uninvited')); await until(() => !!M.active); if (!E.raid) return { err: 'raid did not start' };
    const alive = () => E.raid ? E.raid.guards.filter(g => !g.ch.dead && g.ch.health > 0) : [];
    for (let w = 0; w < 6 && !M.done.has('uninvited'); w++) { await until(() => M.done.has('uninvited') || alive().length > 0, 5000); for (const g of alive()) g.ch.health = 0; await until(() => M.done.has('uninvited') || alive().length > 0, 8000); }
    G.damagePlayer = dmg; if (!M.done.has('uninvited')) return { err: 'uninvited did not pass (wave ' + (E.raid && E.raid.wave) + ', dead ' + pc.dead + ', guards ' + (E.raid && JSON.stringify(E.raid.guards.map(g => [g.ch.health, g.ch.dead]))) + ', cine ' + !!G.director.active + ', active ' + (M.active && M.active.def.id) + ')' }; log.push('uninvited');
    // Quintero Motors: three orders delivered clean
    G.damagePlayer = () => {}; M.active = null; M.start(def('motors')); await until(() => !!M.active); const qm = M.active; if (!qm) return { err: 'motors did not start' };
    for (const key of ['taxi', 'caiman', 'pelican']) {
      const v = new G.VehicleClass(key, G.scene, 0xffffff); v.pos.set(qm.drop.x + 12, 0, qm.drop.z); v.mode = 'parked'; G.vehicles.push(v); G._test.enterCar(v);
      await until(() => G.inCar() === v, 3000); v.pos.set(qm.drop.x, 0, qm.drop.z); v.speed = 0; const k0 = qm.k;
      if (!await until(() => qm.k > k0 || M.done.has('motors'), 8000)) return { err: 'order ' + key + ' not accepted' };
    }
    if (!await until(() => M.done.has('motors'), 5000) || !E.owned('garage')) return { err: 'motors did not pass' }; log.push('motors');
    await until(() => !G.director.active, 20000); if (G.inCar()) G.exitCar(true);
    // Charter Season: boat to the pier in time
    M.active = null; M.start(def('charters')); await until(() => !!M.active); const cs = M.active; if (!cs) return { err: 'charters did not start' };
    const boat = new G.VehicleClass('tarpon', G.scene, 0xffffff); boat.pos.set(G.world.marina.x + 30, 0, G.world.marina.z); boat.mode = 'parked'; G.vehicles.push(boat); G._test.enterCar(boat);
    if (!await until(() => cs.stage === 1, 5000)) return { err: 'tourists did not board' };
    boat.pos.set(cs.pier.x, 0, cs.pier.z + 25); boat.speed = 0;
    if (!await until(() => M.done.has('charters'), 8000)) return { err: 'charter run did not finish' };
    if (!E.owned('charters')) return { err: 'charters not owned' }; log.push('charters');
    G.damagePlayer = dmg; if (G.inCar()) G.exitCar(true); G.wanted.level = 0;
    const L = G.progress.level(); log.push('level ' + L.lv + ', medals ' + Object.keys(G.save.progress.medals).length);
    return { log };
  });
  return r.err ? { fail: r.err } : { info: r.log.join(' > ') };
});

// ---------------------------------------------------------------- chapter 5: Word of Mouth (Act 4 finale) and Club Velvet (Act 5 opener)
await scenario('chapter-5', async () => {
  const r = await ev(async () => {
    const M = G.missions, E = G.empire, wait = ms => new Promise(r => setTimeout(r, ms)), log = []; const until = async (f, ms = 40000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 150000) { if (f()) return true; if (G.director.active) G.keysOnce.add('Space'); await wait(60); } return false; } finally { G.noRender = false; } };
    G.wanted.level = 0; if (G.inCar()) G.exitCar(true); await until(() => !G.director.active, 20000);
    ['prologue', 'hot', 'late', 'golden', 'static', 'van', 'dorado', 'coralway', 'receipts', 'galleria', 'lowtide', 'homecoming', 'reopening', 'uninvited', 'motors', 'charters'].forEach(id => M.done.add(id)); M.update(0.016);
    const def = id => M.defs.find(d => d.id === id); if (!def('wordofmouth') || !def('velvet')) return { err: 'act 4/5 missions not registered' };
    E.s.unlocked = true; ['diner', 'garage', 'charters'].forEach(id => { E.s.owned[id] = true; E.s.stock[id] = 60; });
    const dmg = G.damagePlayer; G.damagePlayer = () => {}; const pc = G.playerChar(); pc.health = 100;
    M.active = null; M.start(def('wordofmouth')); await until(() => !!M.active); const wm = M.active; if (!wm) return { err: 'word of mouth did not start' };
    E.s.staff.diner = [{ id: 'q1', name: 'Ana Cook', trait: 'kind', job: 'Cook' }, { id: 'q2', name: 'Ben Wait', trait: 'friendly', job: 'Waiter' }];
    E.s.staff.garage = [{ id: 'q3', name: 'Cruz Wrench', trait: 'tough', job: 'Mechanic' }]; E.s.staff.charters = [{ id: 'q4', name: 'Dora Sail', trait: 'hustler', job: 'Captain' }];
    if (!await until(() => wm.stage === 1, 5000)) return { err: 'staffing stage did not complete' }; log.push('staffed');
    for (const id of ['diner', 'garage', 'charters']) { E.s.morale[id] = 60; E.s.pepAt[id] = -99; const s = E.site(id); pc.pos.set(s.x, 0, s.z); await until(() => false, 300); for (let k = 0; k < 15 && E.morale(id) < 75; k++) { pc.pos.set(s.x, 0, s.z); G.keysOnce.add('KeyE'); await until(() => E.morale(id) >= 75, 400); } if (E.morale(id) < 75) return { err: 'thanking staff did not raise happiness at ' + id + ' (' + E.morale(id) + ')' }; }
    if (!await until(() => wm.stage === 2, 5000)) return { err: 'happiness stage did not complete' }; log.push('happy teams');
    E.s.stock.garage = 0; E.hourTick(); if (wm.hours !== 0) return { err: 'an empty business still counted an hour' }; E.s.stock.garage = 60;
    for (let h = 0; h < 12; h++) { for (const id of ['diner', 'garage', 'charters']) E.s.stock[id] = 60; E.hourTick(); }
    if (!await until(() => M.done.has('wordofmouth'), 5000)) return { err: 'word of mouth did not pass (' + wm.hours + 'h)' }; if (E.s.rep < 40) return { err: 'reputation not raised' }; log.push('word of mouth, rep ' + Math.round(E.s.rep));
    await until(() => !G.director.active, 20000);
    // Club Velvet
    const vd = def('velvet'); pc.pos.set(vd.start.x, 0, vd.start.z); M.active = null; M.start(vd); await until(() => !!M.active); const cv = M.active; if (!cv) return { err: 'velvet did not start' };
    if (cv.sabs.length !== 3) return { err: 'expected 3 saboteurs, got ' + cv.sabs.length };
    const s0 = cv.sabs[0]; pc.pos.set(s0.ch.pos.x + 1, 0, s0.ch.pos.z); await until(() => s0.state !== 'work', 2000); if (s0.state !== 'flee') return { err: 'saboteur did not run when spotted (' + s0.state + ')' };
    const p0 = { x: s0.ch.pos.x, z: s0.ch.pos.z }; await until(() => false, 1000); if (Math.hypot(s0.ch.pos.x - p0.x, s0.ch.pos.z - p0.z) < 2) return { err: 'fleeing saboteur did not move' };
    for (const s of cv.sabs) { for (let k = 0; k < 20 && s.state !== 'caught'; k++) { pc.pos.set(s.ch.pos.x + 1.2, 0, s.ch.pos.z); G.keysOnce.add('KeyE'); await until(() => s.state === 'caught', 400); } if (s.state !== 'caught') return { err: 'could not grab the ' + s.task + ' saboteur' }; }
    if (!await until(() => cv.stage === 1, 3000)) return { err: 'all clear did not trigger' }; if (!E.owned('club')) return { err: 'club not owned after all clear' }; log.push('saboteurs stopped');
    const u = cv.u; pc.pos.set(u.door.x + u.face.nx * 3, 0, u.door.z + u.face.nz * 3);
    if (!await until(() => u.I && G.interiors.open.includes(u), 15000)) return { err: 'club interior did not load' }; if (u.kind !== 'club') return { err: 'club unit not rebranded (' + u.kind + ')' };
    pc.pos.set(u.I.service.x - u.I.inward.x * 2, 0, u.I.service.z - u.I.inward.z * 2);
    if (!await until(() => M.done.has('velvet'), 20000)) return { err: 'velvet did not pass (inside ' + (G.interiors.inside === u) + ')' }; log.push('club velvet open');
    // a saboteur that finishes fails the mission
    M.done.delete('velvet'); pc.pos.set(vd.start.x, 0, vd.start.z); await until(() => !G.director.active, 20000); M.active = null; M.start(vd); await until(() => !!M.active); const cv2 = M.active; cv2.sabs[1].prog = 99.9; await until(() => !M.active, 3000);
    if (M.active || M.done.has('velvet')) return { err: 'finished sabotage did not fail the mission' }; M.done.add('velvet'); log.push('fail path ok');
    G.damagePlayer = dmg; return { log };
  });
  return r.err ? { fail: r.err } : { info: r.log.join(' > ') };
});

// ---------------------------------------------------------------- voices: spoken conversations, friendship depth, hangouts, phone calls
await scenario('voices-talk', async () => {
  const r = await ev(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), log = []; const until = async (f, ms = 30000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 120000) { if (f()) return true; if (G.director.active) G.keysOnce.add('Space'); await wait(50); } return false; } finally { G.noRender = false; } };
    if (G.inCar()) G.exitCar(true); G.wanted.level = 0; await until(() => !G.director.active, 15000); const M = G.missions; M.active = null;
    if (!G.dialogue || !G.convo || !G.daily) return { err: 'dialogue/convo/daily not wired' };
    await until(() => G.agents.ready, 20000); const pc = G.playerChar(), A = G.agents.list[0], ch = A.ch, P = ch.persona;
    const park = (a, x, z) => { a.inside = false; a.path = []; a.act = 'wander'; a.stayT = 999; a.ch.root.visible = true; a.ch.pos.set(x, 0, z); };
    park(A, pc.pos.x + 1.6, pc.pos.z); P.met = false; P.opinion = 45; await until(() => false, 200);
    const speakers = c => new Set(c.lines.map(l => l.ch === pc ? 'me' : l.ch === ch ? 'them' : l.cast || l.name || '?'));
    G.keysOnce.add('KeyG'); if (!await until(() => G.social.talk && G.dialogue.cur, 3000)) return { err: 'G did not start a spoken conversation' };
    const g = G.dialogue.cur; if (g.lines.length < 2 || speakers(g).size < 2) return { err: 'greeting was not a two-way exchange' }; log.push('greet ' + g.lines.length);
    await until(() => !G.social.talk.busy, 20000); if (!/Chat|Catch up/.test(G.social.panel.textContent)) return { err: 'menu did not come back after greeting' };
    const subs = document.getElementById('subs'); if (!subs) return { err: 'no subtitles element' };
    G.keysOnce.add('Digit1'); await until(() => G.social.talk.busy, 2000); const n0 = G.dialogue.cur?.lines.length || 0; const subSeen = subs.textContent.length > 0;
    await until(() => !G.social.talk.busy, 25000);
    P.opinion = 92; P.met = true; G.social.remember(P, { k: 'said', text: 'I am getting the diner back' });
    G.keysOnce.add('Digit1'); await until(() => G.social.talk.busy, 2000); const c4 = G.dialogue.cur, n4 = c4?.lines.length || 0;
    if (!(n4 > n0 && n4 >= 6)) return { err: `close friends should talk longer (stranger ${n0}, close ${n4})` };
    if (!subSeen) return { err: 'subtitles did not show' }; log.push(`chat stranger ${n0} vs close ${n4}`);
    await until(() => !G.social.talk.busy, 60000);
    if (!G.save.rel || !G.save.rel[P.id] || G.save.rel[P.id].mem.length < 1) return { err: 'relationship/memory not saved' };
    // hangout in person
    const busy8 = G.social.talk?.busy, cur8 = G.dialogue.cur?.lines.length; G.keysOnce.add('Digit8'); if (!await until(() => G.daily.hang, 15000)) return { err: 'hang out did not start (busy ' + busy8 + ', cur ' + cur8 + ', talk ' + !!G.social.talk + ', hours ' + G.hours.toFixed(1) + ', place ' + G.daily.pickPlace(P) + ', spot ' + JSON.stringify(G.daily.spotFor(G.daily.pickPlace(P))) + ')' };
    const h = G.daily.hang; if (!h.comp || !A.hang) return { err: 'friend is not coming along' }; const o0 = P.opinion;
    pc.pos.set(h.spot.x, 0, h.spot.z); ch.pos.set(h.spot.x + 1.5, 0, h.spot.z);
    if (!await until(() => h.state === 'talk', 5000)) return { err: 'hangout talk did not begin at the spot' };
    const hl = G.dialogue.cur?.lines.length || 0; if (hl < 8) return { err: 'hangout conversation too short: ' + hl };
    if (!await until(() => !G.daily.hang, 60000)) return { err: 'hangout did not finish' };
    if (P.opinion <= o0 || !(P.mem || []).some(m => m.k === 'hangout') || A.hang) return { err: 'hangout did not raise friendship / remember / release' }; log.push(`hangout ${hl} lines at ${h.spot.name}`);
    // residents talk to each other near you
    await until(() => !G.dialogue.cur, 10000);
    const B = A.friend; park(A, pc.pos.x + 5, pc.pos.z + 3); park(B, pc.pos.x + 6, pc.pos.z + 3); A.act = 'social'; B.act = 'social'; const lead = A.k < B.k ? A : B; lead.chatT = 0;
    if (!await until(() => G.dialogue.amb && G.dialogue.amb.lines.some(l => l.ch === A.ch) && G.dialogue.amb.lines.some(l => l.ch === B.ch), 6000)) return { err: 'friends did not talk to each other' };
    log.push('residents chat ' + G.dialogue.amb.lines.length); A.stayT = 0; B.stayT = 0; A.act = 'wander'; B.act = 'wander';
    // morning call from your partner
    G.dialogue.cancelAll(); G.save.calledDay = -1; G.hours = 8.4; G.daily.lastHi = 7; G.daily.call = null; G.daily.update(0.016);
    if (!G.daily.call) return { err: 'no morning call' }; G.keysOnce.add('KeyY'); await until(() => G.dialogue.cur, 3000);
    const mc = G.dialogue.cur; if (!mc || !mc.opts.phone || mc.lines.length < 6 || !mc.lines.some(l => l.cast === G.players[1 - G.cur].name)) return { err: 'morning call was not a spoken phone call from the partner' };
    log.push('morning call ' + mc.lines.length); await until(() => !G.dialogue.cur, 40000);
    // a friend invites you out
    G.hours = 12; park(A, pc.pos.x + 30, pc.pos.z); A.hang = false; G.daily.friendInvite(); if (!G.daily.call) return { err: 'no friend invite call (friends ' + G.daily.friends().length + ', A ' + A.act + ' tier ' + (P.opinion|0) + ')' }; G.keysOnce.add('KeyY');
    if (!await until(() => G.daily.hang, 20000)) return { err: 'accepting the invite did not set up a hangout' }; const hi = G.daily.hang; if (hi.present) return { err: 'invite hangout should meet at the spot' };
    log.push('invite: ' + hi.place + ' at ' + hi.spot.name); G.daily.end(); return { log };
  });
  return r.err ? { fail: r.err } : { info: r.log.join(' > ') };
});

// ---------------------------------------------------------------- agents: residents live their own lives
await scenario('agents', async () => {
  const r = await ev(async () => {
    const A = G.agents, wait = ms => new Promise(r => setTimeout(r, ms)); const until = async (f, ms = 8000) => { G.noRender = true; const g0 = G.t, t = performance.now(); try { while (G.t - g0 < ms / 1000 && performance.now() - t < 60000) { if (f()) return true; await wait(50); } return false; } finally { G.noRender = false; } };
    if (!A || !A.ready || A.list.length < 8) return { err: 'agents not ready: ' + (A && A.list.length) };
    const acts = A.list.map(a => a.act); const p0 = A.list.map(a => ({ x: a.ch.pos.x, z: a.ch.pos.z }));
    await until(() => false, 6000);
    const moved = A.list.filter((a, i) => Math.hypot(a.ch.pos.x - p0[i].x, a.ch.pos.z - p0[i].z) > 1 || a.inside).length;
    if (moved < 5) return { err: 'agents are not going anywhere (' + moved + ' moved)' };
    // talk to one and ask something (scripted reply when no local AI)
    const a = A.list.find(x => !x.inside) || A.list[0]; a.inside = false; a.ch.root.visible = true; const reply = await A.ask(a.ch, 'What is your job?');
    if (!reply || reply.length < 3) return { err: 'no reply from agent' };
    // the off-duty protagonist moves on their own
    const other = G.players[1 - G.cur]; const o0 = { x: other.ch.pos.x, z: other.ch.pos.z }; A.off && (A.off.stayT = 0); await until(() => Math.hypot(other.ch.pos.x - o0.x, other.ch.pos.z - o0.z) > 2, 12000);
    const om = Math.hypot(other.ch.pos.x - o0.x, other.ch.pos.z - o0.z);
    return { info: `${A.list.length} residents (${[...new Set(acts)].join(', ')}), ${moved} active, ${a.ch.persona.name} says "${reply.slice(0, 50)}", ${other.name} moved ${om.toFixed(0)} m on their own, local AI ${A.llm.ok ? 'on' : 'off'}` };
  });
  return r.err ? { fail: r.err } : { info: r.info };
});

// ---------------------------------------------------------------- save integrity (tampered storage must not crash the game)
await scenario('save-tamper-safe', async () => {
  const r = await ev(() => {
    const S = G._test.sanitize, bad = [];
    const evil = { cash: 1e308, bank: 'lots', hours: NaN, quality: '<script>', done: ['m1', { x: 1 }, '<img src=x onerror=alert(1)>'], trust: -50, stats: { strength: 'x', __proto__: { polluted: 1 }, followers: 5e12 }, pets: [{ kind: 'dog', breed: 'lab', name: '<b onmouseover=x>Rex</b>' }], outfits: [{ hat: '"><svg onload=1>' }], extra: 'ignored', body: [{ weight: 99 }] };
    const o = S(JSON.parse(JSON.stringify(evil)));
    if (o.cash !== 1e9) bad.push('cash ' + o.cash); if (o.bank !== undefined && typeof o.bank !== 'number') bad.push('bank type'); if ('quality' in o) bad.push('quality kept');
    if (JSON.stringify(o).match(/[<>]/)) bad.push('markup survived'); if (o.trust !== 0) bad.push('trust ' + o.trust); if (o.extra) bad.push('unknown key kept');
    if (o.body[0].weight !== 1) bad.push('body clamp'); if (({}).polluted) bad.push('prototype polluted'); if (o.stats.followers !== 1e9) bad.push('stats clamp');
    if (Object.keys(S('nonsense')).length || Object.keys(S(null)).length) bad.push('non-object accepted');
    // round trip through the real persist path
    G.cash = 1234; G.persist(); const back = JSON.parse(localStorage.getItem('caravaggio_v1')); if (back.cash !== 1234 || back.trust === undefined) bad.push('persist incomplete');
    return bad;
  });
  return r.length ? { fail: r.join('; ') } : { info: 'malicious save neutralised; full save round-trips' };
});

// ---------------------------------------------------------------- performance proxy (draw calls / triangles in a fixed view)
await scenario('render-budget', async () => {
  const r = await ev(() => { const R = G.renderer, o = R.render.bind(R); let info = null; R.info.autoReset = false;
    R.render = function (s, c) { R.info.reset(); o(s, c); if (s.isScene && !s.overrideMaterial && !(R.getRenderTarget() && R.getRenderTarget().isWebGLCubeRenderTarget) && !info) info = { calls: R.info.render.calls, tris: R.info.render.triangles }; };
    return new Promise(res => { const t0 = performance.now(); const chk = () => { if (info || performance.now() - t0 > 45000) { R.render = o; R.info.autoReset = true; res(info); } else setTimeout(chk, 200); }; chk(); }); });
  if (!r) return { fail: 'no frame rendered' };
  if (r.calls > 2200) return { fail: 'draw calls ' + r.calls };
  if (r.tris > 4.5e6) return { fail: 'triangles ' + r.tris };
  return { info: `calls ${r.calls}, tris ${(r.tris / 1e6).toFixed(2)}M` };
});

await browser.close(); server.close();
const failed = results.filter(r => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
fs.mkdirSync('test/out', { recursive: true }); fs.writeFileSync('test/out/qa.json', JSON.stringify({ results, errors }, null, 2));
process.exit(failed.length ? 1 : 0);
