// Real-time playtest on a GPU: plays like a person (real keyboard, real clock) from a fresh start and saves
// screenshots plus camera/player numbers after each action, so controls and feel can be checked by eye.
// Usage: node playtest.mjs [--url=http://127.0.0.1:8137/index.html]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith(`--${k}=`)); return a ? a.split('=').slice(1).join('=') : d; };
const URL = arg('url', 'http://127.0.0.1:8137/index.html');
const CHROME = arg('chrome', process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome');
const OUT = path.resolve(arg('out', 'playtest')); fs.mkdirSync(OUT, { recursive: true });
const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync(path.join(OUT, 'log.txt'), s + '\n'); };
fs.writeFileSync(path.join(OUT, 'log.txt'), '');
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', defaultViewport: { width: 1280, height: 720 },
  args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=' + (process.platform === 'win32' ? 'd3d11' : 'swiftshader'), '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const page = await browser.newPage();
page.on('pageerror', e => log('PAGEERROR', (e.message || '').slice(0, 300)));
await page.goto(URL, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => { const b = document.getElementById('play'); return b && !b.disabled; }, { timeout: 300000 });
await page.click('#play');
await page.waitForFunction(() => window.G && G.state === 'play', { timeout: 120000 });
await new Promise(r => setTimeout(r, 4000));
const ev = (fn, ...a) => page.evaluate(fn, ...a);
const state = () => ev(() => { const p = G.playerPos(), ch = G.playerChar(), c = G._camObj, d = new p.constructor(); c.getWorldDirection(d); const face = { x: Math.sin(ch.yaw), z: Math.cos(ch.yaw) };
  const toPl = { x: p.x - c.position.x, z: p.z - c.position.z }, L = Math.hypot(toPl.x, toPl.z) || 1;
  return { pos: [+p.x.toFixed(2), +p.z.toFixed(2)], camDist: +L.toFixed(2), camLooksAtPlayer: +((toPl.x * d.x + toPl.z * d.z) / L).toFixed(2), playerFacesAwayFromCam: +((face.x * d.x + face.z * d.z) / Math.hypot(d.x, d.z)).toFixed(2), fps: G.fps || 0, scale: G.dynScale, cine: !!G.director.active, inside: G.interiors?.inside?.name || null, tut: G.tutorial?.active ? G.tutorial.i : null }; });
let n = 0;
const snap = async (label) => { const s = await state(); n++; const f = `${String(n).padStart(2, '0')}_${label}.png`; await page.screenshot({ path: path.join(OUT, f) }); log(f, JSON.stringify(s)); return s; };
const hold = async (key, ms) => { await page.keyboard.down(key); await new Promise(r => setTimeout(r, ms)); await page.keyboard.up(key); await new Promise(r => setTimeout(r, 250)); };
const look = async (dx, dy = 0) => { await ev((dx, dy) => { G.mouse.dx += dx; G.mouse.dy += dy; }, dx, dy); await new Promise(r => setTimeout(r, 400)); };
log('renderer', await ev(() => { const gl = document.createElement('canvas').getContext('webgl2'); const x = gl && gl.getExtension('WEBGL_debug_renderer_info'); return x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : '?'; }));
await snap('spawn');
await hold('KeyW', 1500); await snap('after_W');
await hold('KeyS', 1500); await snap('after_S');
await hold('KeyA', 1200); await snap('after_A');
await hold('KeyD', 1200); await snap('after_D');
await look(700); await snap('looked_right');
await hold('KeyW', 1500); await snap('after_W_2');
await look(-1300); await snap('looked_left');
await hold('KeyW', 1500); await snap('after_W_3');
await hold('KeyW', 400); await page.keyboard.down('ShiftLeft'); await hold('KeyW', 2500); await page.keyboard.up('ShiftLeft'); await snap('sprint');
// talk to a resident (local AI if Ollama is running)
const talk = await ev(async () => { const A = G.agents; if (!A?.ready) return { err: 'agents not ready' }; await A.checkLLM(); const a = A.list.find(x => !x.inside) || A.list[0]; const pc = G.playerChar(); a.inside = false; a.ch.root.visible = true; a.path = []; a.ch.pos.set(pc.pos.x + 1.3, 0, pc.pos.z); G.social.open({ ch: a.ch, agent: a, job: 'agent' }); const t0 = performance.now(); const reply = await A.ask(a.ch, 'Hey! What are you up to today?'); G.social.reply(reply); G.social.render(); return { who: a.ch.persona.name, llm: A.llm.ok, model: A.llm.model, secs: +((performance.now() - t0) / 1000).toFixed(1), reply }; });
log('talk', JSON.stringify(talk)); await new Promise(r => setTimeout(r, 600)); await snap('talk_resident');
const res = await ev(() => G.agents.list.map(a => `${a.ch.persona.name}: ${a.inside ? 'inside, ' : ''}${G.agents.status(a.ch)}`)); log('residents', JSON.stringify(res));
log('done'); await browser.close();
