// CARAVAGGIO desktop launcher: serves the game from this folder and opens it in its own full-screen window,
// using your graphics card, with no tabs or extensions slowing it down. Needs Node.js (nodejs.org) and Chrome or Edge.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = fs.existsSync(path.join(HERE, '..', 'game', 'index.html')) ? path.join(HERE, '..', 'game') : path.join(HERE, '..', 'public');
const PORT = Number(process.env.CARAVAGGIO_PORT || 8140);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.svg': 'image/svg+xml', '.css': 'text/css' };

const server = http.createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(ROOT, rel));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); } // never serve anything outside the game folder
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});
server.listen(PORT, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${PORT}/index.html`;
  console.log(`CARAVAGGIO is running at ${url}\nClose the game window, then this window, to quit.`);
  const browsers = process.platform === 'win32'
    // Edge first on Windows: it ships dozens of natural neural voices, so every character in the city sounds like a person (set CARAVAGGIO_BROWSER=chrome to override)
    ? (process.env.CARAVAGGIO_BROWSER === 'chrome' ? [] : [process.env['ProgramFiles(x86)'] + '\\Microsoft\\Edge\\Application\\msedge.exe', process.env['ProgramFiles'] + '\\Microsoft\\Edge\\Application\\msedge.exe']).concat([process.env['ProgramFiles'] + '\\Google\\Chrome\\Application\\chrome.exe', process.env['ProgramFiles(x86)'] + '\\Google\\Chrome\\Application\\chrome.exe', process.env['LOCALAPPDATA'] + '\\Google\\Chrome\\Application\\chrome.exe', process.env['ProgramFiles(x86)'] + '\\Microsoft\\Edge\\Application\\msedge.exe'])
    : process.platform === 'darwin' ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'] : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/microsoft-edge'];
  const exe = browsers.find(b => b && fs.existsSync(b));
  const profile = path.join(HERE, '..', '.profile'); // its own profile: no extensions, saves kept with the game
  const flags = [`--app=${url}`, '--start-fullscreen', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--enable-zero-copy', '--force-high-performance-gpu', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required'];
  const t0 = Date.now();
  if (exe) { const p = spawn(exe, flags, { stdio: 'ignore' }); p.on('exit', () => { if (Date.now() - t0 > 15000) { console.log('Game window closed.'); process.exit(0); } else console.log(`If no game window appeared, open ${url} in your browser. Close this window to quit.`); }); }
  else { console.log('Chrome or Edge not found. Open this address in your browser:', url); }
});
server.on('error', e => { if (e.code === 'EADDRINUSE') { console.log(`Port ${PORT} is busy. Is the game already running? Set CARAVAGGIO_PORT to another number.`); } else console.error(e); });
