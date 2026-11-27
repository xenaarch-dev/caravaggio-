// Dialogue: everyone speaks out loud. Lines play one after another (each waits for the voice to finish), the
// speaker's head moves while they talk, and subtitles run along the bottom of the screen like a film. Two channels:
//  - main: your conversations, phone calls, hangouts (never interrupted by street chatter)
//  - ambient: people talking near you (dropped when a main conversation starts, quieter with distance)
import { plainText } from './voices.js';

const COLORS = { Frida: '#ff6fa8', Rafa: '#5ab8ff' };

export class Dialogue {
  constructor(G) {
    this.G = G; this.cur = null; this.amb = null; this.q = []; this.log = [];
    this.el = document.createElement('div'); this.el.id = 'subs';
    this.el.style.cssText = 'position:fixed;left:50%;bottom:64px;transform:translateX(-50%);max-width:min(860px,80vw);text-align:center;color:#fff;font:600 19px/1.4 Inter,Arial,sans-serif;text-shadow:0 2px 6px #000,0 0 2px #000;pointer-events:none;z-index:38;transition:opacity .2s;opacity:0';
    document.body.appendChild(this.el);
  }
  // lines: [{ ch?, name?, cast?, text }]. ch speaks with their own voice; cast = a story character key (phone calls).
  play(lines, opts = {}) {
    const c = { lines: (lines || []).filter(l => l && l.text), i: -1, opts, t: 0, est: 0, done: false };
    if (!c.lines.length) { opts.onDone?.(false); return null; }
    if (opts.prio === 'ambient') { if (this.cur || this.amb || this.G.director?.active) return null; this.amb = c; this.next(c); return c; }
    if (this.amb) this.stop(this.amb);
    if (this.cur) { if (opts.interrupt) this.finish(this.cur, true); else { this.q.push(c); return c; } }
    this.cur = c; this.next(c); return c;
  }
  // one line from someone in the street (shop staff, passers-by): ambient unless urgent
  line(ch, text, o = {}) {
    if (!ch || !text) return;
    const G = this.G, cam = G.camera.position, d = Math.hypot(ch.pos.x - cam.x, ch.pos.z - cam.z), max = o.maxDist || 14;
    if (d > max * 1.5 || this.cur) return;
    if (o.urgent && this.amb) this.stop(this.amb);
    this.play([{ ch, text }], { prio: 'ambient', maxDist: max });
  }
  busy() { return !!this.cur; }
  speakerName(L) {
    if (L.name) return L.name; const G = this.G, ch = L.ch; if (!ch) return '';
    const pl = G.players?.find(p => p.ch === ch); if (pl) return pl.name;
    return ch.persona?.met ? ch.persona.name.split(' ')[0] : '';
  }
  next(c) {
    c.i++; c.t = 0; c.ended = false;
    if (c.i >= c.lines.length) { this.finish(c, false); return; }
    const G = this.G, L = c.lines[c.i], V = G.voices, text = plainText(L.text);
    let vol = 1;
    if (c.opts.prio === 'ambient' && L.ch) { const cam = G.camera.position, d = Math.hypot(L.ch.pos.x - cam.x, L.ch.pos.z - cam.z), max = c.opts.maxDist || 14; if (d > max * 1.5) { this.finish(c, true); return; } vol = Math.max(0.12, 1 - d / (max * 1.5)); c.dist = d; }
    if (c.opts.phone) vol *= 0.85;
    const prof = L.prof || (L.cast ? V?.castProfile(L.cast) : L.ch ? V?.profileOf(L.ch) : null);
    c.est = 0.45 + text.split(/\s+/).length * 0.34 / (prof?.rate || 1);
    if (L.ch) L.ch.talkT = c.est;
    const idx = c.i;
    const spoke = V && V.enabled && V.synth ? V.speakLine(text, prof || { f: false, pitch: 1, rate: 1, seed: 0.5 }, vol, () => { if (c.i === idx) c.ended = true; }) : false;
    c.voiced = !!spoke;
    // subtitles: always for main conversations, for street talk only when it's close
    const name = this.speakerName(L), col = COLORS[name] || (c.opts.phone && L.cast ? '#b6f0a0' : '#ffd36b');
    if (c.opts.prio !== 'ambient' || (c.dist ?? 0) < 12 || !c.voiced) {
      this.el.innerHTML = (name ? `<span style="color:${col}">${name}:</span> ` : '') + escapeHtml(text) + (c.opts.phone ? ' <span style="opacity:.6;font-size:14px">📞</span>' : '');
      this.el.style.opacity = c.opts.prio === 'ambient' ? '0.78' : '1'; c.subs = true;
    }
    this.log.push({ name, text, t: G.t }); if (this.log.length > 40) this.log.shift();
  }
  update(dt) {
    const G = this.G;
    if (this.amb && (G.director?.active || this.cur)) this.stop(this.amb);
    for (const c of [this.cur, this.amb]) {
      if (!c) continue; c.t += dt;
      const done = (c.ended && c.t > 0.3) || c.t > c.est * 1.8 + 1.5 || (!c.voiced && c.t > c.est + 0.35);
      if (done) { if (c.subs) { this.el.style.opacity = '0'; c.subs = false; } c.gap = (c.gap || 0) + dt; if (c.gap > 0.18) { c.gap = 0; this.next(c); } }
    }
    if (this.cur && G.keysOnce.has('Enter')) this.skip();
  }
  skip() { const c = this.cur; if (!c) return; try { this.G.voices?.synth?.cancel(); } catch (e) { } c.ended = true; c.t = 99; }
  stop(c) { if (!c) return; if (c === this.amb) { this.amb = null; if (c.voiced && !c.ended) try { this.G.voices?.synth?.cancel(); } catch (e) { } } if (c.subs) this.el.style.opacity = '0'; c.done = true; }
  finish(c, interrupted) {
    if (c.done) return; c.done = true; if (c.subs) this.el.style.opacity = '0';
    if (c === this.amb) { this.amb = null; return; }
    if (c === this.cur) {
      this.cur = null; if (interrupted) try { this.G.voices?.synth?.cancel(); } catch (e) { }
      try { c.opts.onDone?.(interrupted); } catch (e) { console.warn(e); }
      if (!this.cur && this.q.length) { this.cur = this.q.shift(); this.next(this.cur); }
    }
  }
  cancelAll() { this.q = []; if (this.cur) this.finish(this.cur, true); if (this.amb) this.stop(this.amb); }
}
function escapeHtml(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
