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
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 300)); });
page.on('pageerror', e => errors.push('pageerror: ' + (e.stack || e.message).slice(0, 600)));
page.on('requestfailed', r => errors.push('requestfailed: ' + r.url().replace(/^.*?:\d+/, '')));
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
async function fast(ms) { await ev(() => { G.noRender = true; }); await sleep(ms); await ev(() => { G.noRender = false; }); }

// ---------------------------------------------------------------- boot
await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded' });
await scenario('boot', async () => {
  await page.waitForFunction(() => { const b = document.getElementById('play'); return b && (!b.disabled || /FAIL/i.test(b.textContent)); }, { timeout: 180000 });
  if (await ev(() => /FAIL/i.test(document.getElementById('play').textContent))) return { fail: 'loader reported failure' };
  await page.click('#play'); await sleep(6000);
  await ev(() => { G.tutorial?.skip?.(); setInterval(() => { if (G.director?.active) G.director.end(); }, 100); });
  const st = await ev(() => ({ hp: G.playerChar().health, units: G.interiors?.units.length || 0, peds: G.npcs.peds.length, cars: G.vehicles.length }));
  if (st.hp <= 0) return { fail: 'player dead at start' };
  if (st.units < 900) return { fail: 'interiors missing: ' + st.units };
  return { info: `units ${st.units}, peds ${st.peds}, cars ${st.cars}` };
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
      const pc = G.playerChar(), n = u.face; pc.pos.set(u.door.x + n.nx * 3, 0, u.door.z + n.nz * 3);
      await new Promise(r => setTimeout(r, 900));
      if (!I.open.includes(u)) return { err: 'did not open' };
      // doorway must be walkable both ways, and the interior must route back to the door
      const col = G.world.col; let blocked = null;
      for (let s = 2.5; s >= -2.5; s -= 0.25) { const q = { x: u.door.x - n.nx * s, z: u.door.z - n.nz * s }; const h = col.circle(q, 0.35); if (h) { blocked = s.toFixed(2) + ' ' + h.box.tag; break; } }
      if (blocked) return { err: 'doorway blocked at ' + blocked };
      pc.pos.set(u.door.x - n.nx * 1.5, 0, u.door.z - n.nz * 1.5); await new Promise(r => setTimeout(r, 400));
      if (I.inside !== u) return { err: 'not detected inside' };
      if (u.life && u.life.nav) { const deep = { x: u.door.x - n.nx * u.D * 0.7, z: u.door.z - n.nz * u.D * 0.7 }; const L = I.life; const a = { ch: { pos: deep }, path: [] }; L.go(u, a, I.life && u.I.entryIn); if (!a.path.length) return { err: 'no path back to door' }; }
      pc.pos.set(u.door.x + n.nx * 25, 0, u.door.z + n.nz * 25); await new Promise(r => setTimeout(r, 600));
      if (I.open.includes(u)) return { err: 'did not close after leaving' };
      if (u.b.box && u.b.box.h <= 0 && !I.open.some(o => o.b === u.b)) return { err: 'building collision not restored' };
      return { ok: true };
    }, k);
    if (r.err) bad.push(k + ': ' + r.err);
  }
  return bad.length ? { fail: bad.join('; ') } : { info: kinds.length + ' kinds entered and exited' };
});

await scenario('interior-simulation', async () => {
  await ev(async () => { G.hours = 12.8; const I = G.interiors; const u = I.units.find(x => x.kind === 'eatery' && x.sub === 'diner') || I.units.find(x => x.kind === 'eatery'); const pc = G.playerChar(), n = u.face; pc.pos.set(u.door.x + n.nx * 3, 0, u.door.z + n.nz * 3); await new Promise(r => setTimeout(r, 900)); pc.pos.set(u.door.x - n.nx * 2, 0, u.door.z - n.nz * 2); window.__simU = u; });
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
    return new Promise(res => setTimeout(() => { R.render = o; R.info.autoReset = true; res(info); }, 1200)); });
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
