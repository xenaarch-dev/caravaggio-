import { plainText } from './voices.js';
import * as THREE from 'three';
import { roadCoord } from './config.js';

const $ = id => document.getElementById(id);

// ---------------- cast (original) ----------------
export const CAST = {
  FRIDA: { name: 'Frida Ortega', color: '#ff4f8b' },
  RAFA: { name: 'Rafa Quintero', color: '#2ad4c4' },
  TEO: { name: 'Teo Varga', color: '#ffc145' },
  STATIC: { name: 'Wendell "Static" Pike', color: '#b48cff' },
  MARISOL: { name: 'Marisol Duarte', color: '#ffffff' },
  BRANDT: { name: 'Det. Ana Brandt', color: '#4d8bff' },
  ARTEMISIA: { name: 'Artemisia Vela', color: '#e8c07a' },
  INES: { name: 'Ines Duarte', color: '#d9d2ff' },
  DAX: { name: 'Dax Moreau', color: '#5ad1ff' },
  CELESTE: { name: 'Celeste Vane', color: '#e0a6ff' },
  RADIO: { name: 'Police scanner', color: '#9aa4b2' },
};

// ---------------- in-engine cutscenes ----------------
export class Director {
  constructor(G) { this.G = G; this.active = null; }
  play(lines, opts = {}) {
    const G = this.G;
    if (this.active) { (this.queue = this.queue || []).push([lines, opts]); return; } // never drop a scene (and its onDone) because another one is playing
    const focus = opts.focus ? new THREE.Vector3(opts.focus.x, opts.focus.y ?? 1.4, opts.focus.z) : G.playerPos().clone().setY(1.4);
    this.active = { lines, i: 0, t: 0, focus, ang: opts.angle ?? G.camYaw + Math.PI * 0.8, radius: opts.radius ?? 7, height: opts.height ?? 2.2, onDone: opts.onDone, title: opts.title, wide: opts.wide };
    $('cine').classList.add('on'); G.hud.show(false); this.showLine();
    this.G.unlockPointer?.();
  }
  showLine() {
    const a = this.active, L = a.lines[a.i]; if (!L) return;
    const who = CAST[L[0]] || { name: L[0], color: '#fff' };
    $('sub').innerHTML = `<b style="color:${who.color}">${who.name}</b><span>${L[1]}</span>`;
    const idx = a.i; a.ended = false;
    a.voiced = !!this.G.voices?.narrate(L[0], L[1], () => { if (this.active === a && a.i === idx) a.ended = true; });
    a.dur = Math.max(2.6, L[1].length * 0.055);
  }
  update(rdt) {
    const a = this.active; if (!a) return false;
    const G = this.G; a.t += rdt;
    const total = a.lines.reduce((s, l) => s + Math.max(2.6, l[1].length * 0.055), 0);
    a.ang += rdt * (a.wide ? 0.06 : 0.12);
    const r = a.radius + (a.wide ? 40 : 0), h = a.height + (a.wide ? 18 : 0);
    const want = new THREE.Vector3(a.focus.x + Math.sin(a.ang) * r, a.focus.y + h, a.focus.z + Math.cos(a.ang) * r);
    const dir = want.clone().sub(a.focus); const len = dir.length(); dir.normalize();
    const hit = G.world.col.ray(a.focus, dir, len); const d = hit < len ? Math.max(1.5, hit - 0.6) : len;
    G.camera.position.copy(a.focus).addScaledVector(dir, d);
    G.camera.lookAt(a.focus); G.camera.fov = 45; G.camera.updateProjectionMatrix();
    a.lineT = (a.lineT || 0) + rdt;
    const skip = G.keysOnce.has('Space') || G.keysOnce.has('Enter') || G.mouse.lOnce;
    const ready = a.voiced ? (a.ended && a.lineT > 0.45) || a.lineT > a.dur * 2.2 + 2 : a.lineT > a.dur;
    if (ready || skip) { if (skip) try { G.voices?.synth?.cancel(); } catch (e) { } a.lineT = 0; a.i++; if (a.i >= a.lines.length || G.keysOnce.has('Escape')) return this.end(), true; this.showLine(); }
    return true;
  }
  end() {
    const a = this.active; this.active = null; $('cine').classList.remove('on'); $('sub').innerHTML = '';
    const G = this.G; G.hud.show(true); G.camYaw = G.player().car ? G.player().car.heading : G.camYaw; G.lockPointer?.();
    a?.onDone?.();
    if (!this.active && this.queue?.length) { const [l, o] = this.queue.shift(); this.play(l, o); }
  }
}

// ---------------- prologue tutorial ----------------
export class Tutorial {
  constructor(G) {
    this.G = G; this.active = false; this.i = 0; this.done = !!G.save.tutorial;
    const G2 = G;
    this.steps = [
      { t: 'Look around with the <b>mouse</b>.', check: s => (s.look = (s.look || 0) + Math.abs(G2._lookDelta || 0)) > 3 },
      { t: 'Walk with <b>W A S D</b>.', check: s => (s.walk = (s.walk || 0) + (G2.playerChar().speedAnim > 1 ? G2.dt : 0)) > 1.5 },
      { t: 'Hold <b>Shift</b> to sprint.', check: () => G2.playerChar().speedAnim > 5.5 },
      { t: 'Press <b>Space</b> to jump.', check: () => !G2.playerChar().onGround },
      { t: 'Your pink <b>Marlin</b> is parked out front. Walk up and press <b>F</b> to get in.', check: () => !!G2.inCar(), wp: () => G2.lastCar && { x: G2.lastCar.pos.x, z: G2.lastCar.pos.z } },
      { t: '<b>W</b> to drive, <b>S</b> to brake or reverse, <b>A D</b> to steer, <b>Space</b> for the handbrake. Follow the purple GPS line to the marker.', check: s => s.near, setup: s => { s.target = { x: roadCoord(6) + 3, z: roadCoord(3) }; }, wp: s => s.target, tick: (s) => { const p = G2.playerPos(); s.near = Math.hypot(p.x - s.target.x, p.z - s.target.z) < 12; } },
      { t: 'Press <b>R</b> to change the radio station.', check: s => s.radio, tick: s => { if (G2.keysOnce.has('KeyR')) s.radio = true; } },
      { t: 'Press <b>F</b> to get out.', check: () => !G2.inCar() },
      { t: 'Press <b>P</b> to open your phone. Check <b>Glimpse</b> for live events and <b>Jobs</b> for the story. Close it with <b>P</b>.', check: s => s.phone && !G2.phoneOpen(), tick: s => { if (G2.phoneOpen()) s.phone = true; } },
      { t: 'Press <b>M</b> for the map. Click anywhere to drop a waypoint, then <b>M</b> to close.', check: s => s.map && G2.state === 'play', tick: s => { if (G2.state === 'map') s.map = true; } },
      { t: 'Hold <b>Tab</b> for the weapon wheel and pick the pistol, or press <b>2</b>.', check: () => G2.weapon === 'pistol' && (G2._wheelUsed || G2._pickedWeapon) },
      { t: 'Hold <b>right mouse</b> to aim. Shooting in public gets you reported, so we will skip the fireworks.', check: () => G2.mouse.r },
      { t: 'Press <b>H</b> to put on a mask. Cameras and witnesses cannot ID your face while it is on.', check: () => G2.mask },
      { t: 'Press <b>C</b> to switch to <b>Rafa</b>.', check: () => G2.cur === 0 },
    ];
  }
  start() { this.active = true; this.i = 0; this.state = {}; this.steps[0].setup?.(this.state); $('tut').style.display = 'block'; this.render(); }
  render() {
    $('tut').innerHTML = `<div class="th">PROLOGUE · SOLANA CITY</div>` + this.steps.map((s, k) => `<div class="ts ${k < this.i ? 'ok' : k === this.i ? 'now' : ''}">${k < this.i ? '✓' : k === this.i ? '▸' : '·'} ${k === this.i ? s.t : plainText(s.t).slice(0, 46) + (s.t.length > 46 ? '…' : '')}</div>`).slice(Math.max(0, this.i - 2), this.i + 3).join('') + `<div class="tk">Pause menu → Skip tutorial</div>`;
  }
  skip() { this.finish(true); }
  update() {
    if (!this.active) return;
    const s = this.steps[this.i]; s.tick?.(this.state);
    if (s.wp) { const w = s.wp(this.state); if (w) this.G.waypoint = w; }
    if (s.check(this.state)) {
      this.G.audio.click(); this.i++; this.state = {}; if (this.i >= this.steps.length) return this.finish(false);
      this.steps[this.i].setup?.(this.state); this.render();
    }
  }
  finish(skipped) {
    this.active = false; this.done = true; $('tut').style.display = 'none'; this.G.waypoint = null;
    this.G.save.tutorial = true; this.G.missions.done.add('prologue'); this.G.persist();
    if (!skipped) { this.G.cash += 500; this.G.audio.passed(); this.G.hud.big('MISSION PASSED', 'Prologue · +$500', '#ffc145', 4); }
    setTimeout(() => this.G.director.play([
      ['RAFA', 'So that is the plan? A few jobs, buy back your mom\'s diner, and we disappear to the Keys?'],
      ['FRIDA', 'Marisol Duarte bought every block on Coral Way with money that never saw a bank. We take some of it back.'],
      ['RAFA', 'Teo has work for me. Big buyer at the docks.'],
      ['FRIDA', 'And I know a Kwik Stop that keeps its till fat on Fridays. Check your phone. Jobs are on the map.'],
    ], { onDone: () => this.G.hud.note('Yellow blips on the map are story jobs. R and F jobs belong to Rafa and Frida.', 7) }), skipped ? 300 : 4200);
  }
}
