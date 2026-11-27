// Procedural audio: engine, sirens, gunshots, crashes, ambient and two original radio stations
import { Soundscape } from './soundscape.js';
export class Audio {
  constructor() { this.ctx = null; this.station = 0; this.stations = ['OFF', 'SUNWAVE 98.7', 'LA PALMA 104.1']; }
  init() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = this.ctx = new C();
    this.master = ctx.createGain(); this.master.gain.value = 0.8; this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = 0.9; this.sfx.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = 0.0; this.music.connect(this.master);
    const len = ctx.sampleRate * 2; this.noise = ctx.createBuffer(1, len, ctx.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // engine
    this.eng = ctx.createOscillator(); this.eng.type = 'sawtooth'; this.eng2 = ctx.createOscillator(); this.eng2.type = 'square';
    this.engF = ctx.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 600;
    this.engG = ctx.createGain(); this.engG.gain.value = 0;
    this.eng.connect(this.engF); this.eng2.connect(this.engF); this.engF.connect(this.engG); this.engG.connect(this.sfx); this.eng.start(); this.eng2.start();
    // tire screech
    this.scr = this.loopNoise('bandpass', 2400, 6); this.scrG = this.scr.g;
    // siren
    this.sir = ctx.createOscillator(); this.sir.type = 'square'; this.sirG = ctx.createGain(); this.sirG.gain.value = 0; const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 1800;
    this.sir.connect(sf); sf.connect(this.sirG); this.sirG.connect(this.sfx); this.sir.start();
    // ambience: city hum + waves
    this.amb = this.loopNoise('lowpass', 380, 0.7); this.amb.g.gain.value = 0.05;
    this.waves = this.loopNoise('lowpass', 900, 0.5); this.waves.g.gain.value = 0;
    // heli
    this.heli = this.loopNoise('lowpass', 140, 1); this.heliLfo = ctx.createOscillator(); this.heliLfo.frequency.value = 14; const hl = this.heliAmt = ctx.createGain(); hl.gain.value = 0; this.heliLfo.connect(hl); hl.connect(this.heli.g.gain); this.heliLfo.start(); this.heliBase = 0;
    this.nextNote = ctx.currentTime + 0.1; this.step = 0;
    setInterval(() => this.schedule(), 25);
    this.scape = new Soundscape(this); try { this.scape.init(); } catch (e) { console.warn('soundscape', e); }
  }
  loopNoise(type, f, q) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const fl = this.ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = this.ctx.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.sfx); s.start(); return { s, fl, g };
  }
  burst(type, f, dur, vol, q = 1, dest = this.sfx, t0 = 0) {
    if (!this.ctx) return; const ctx = this.ctx, t = (t0 || ctx.currentTime);
    const s = ctx.createBufferSource(); s.buffer = this.noise; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  tone(type, f0, f1, dur, vol, dest = this.sfx, t0 = 0) {
    if (!this.ctx) return; const ctx = this.ctx, t = t0 || ctx.currentTime;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }
  gunshot(dist = 0, smg = false) { if (this.scape?.ready) return this.scape.gunshot(dist, smg); const v = Math.max(0.05, 1 - dist / 120); this.burst('lowpass', smg ? 2600 : 3200, 0.22, 0.9 * v); this.tone('sine', 140, 40, 0.15, 0.8 * v); this.burst('highpass', 5000, 0.05, 0.4 * v); }
  crash(vol) { this.burst('lowpass', 900, 0.5, Math.min(1, vol)); this.burst('bandpass', 3000, 0.25, Math.min(0.6, vol * 0.6), 2); this.tone('sine', 90, 30, 0.3, Math.min(1, vol)); }
  explosion() { this.burst('lowpass', 300, 2.2, 1.4); this.tone('sine', 80, 20, 1.5, 1.2); }
  click() { this.tone('square', 1200, 600, 0.05, 0.15); }
  cash() { this.tone('triangle', 1318, 0, 0.12, 0.25); this.tone('triangle', 1760, 0, 0.25, 0.2, this.sfx, this.ctx?.currentTime + 0.08); }
  punch() { this.burst('lowpass', 500, 0.12, 0.7); }
  alarm() { if (!this.ctx) return; for (let i = 0; i < 6; i++) this.tone('square', 900, 0, 0.18, 0.12, this.sfx, this.ctx.currentTime + i * 0.36); }
  thunder() { this.burst('lowpass', 160, 3.5, 0.24); this.tone('sine', 55, 25, 2.5, 0.15); }
  rainLevel(v) { if (!this.ctx) return; if (!this.rainN) { this.rainN = this.loopNoise('highpass', 2200, 0.3); } this.rainN.g.gain.setTargetAtTime(v * 0.011, this.ctx.currentTime, 0.5); }
  skid() { if (!this.ctx) return; const c = this.ctx, n = c.createBufferSource(), b = c.createBuffer(1, 8820, 44100), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); n.buffer = b; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 6; const g = c.createGain(); g.gain.value = 0.12; n.connect(f); f.connect(g); g.connect(c.destination); n.start(); }
  horn() { this.tone('sawtooth', 380, 0, 0.35, 0.18); this.tone('sawtooth', 470, 0, 0.35, 0.14); }
  passed() { if (!this.ctx) return; const t = this.ctx.currentTime;[523, 659, 784, 1046].forEach((f, i) => this.tone('triangle', f, 0, 0.6, 0.2, this.sfx, t + i * 0.12)); }
  wasted() { if (!this.ctx) return; this.tone('sine', 220, 55, 2.5, 0.5); this.burst('lowpass', 200, 2.5, 0.5); }
  update(st) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    const rpm = st.inCar ? 0.25 + Math.abs(st.speed) / 50 + (st.throttle ? 0.15 : 0) : 0;
    const gearRpm = st.inCar ? (rpm % 0.42) / 0.42 * 0.6 + 0.4 : 0;
    this.eng.frequency.setTargetAtTime(38 + gearRpm * 90 + Math.abs(st.speed) * 1.2, t, 0.05);
    this.eng2.frequency.setTargetAtTime((38 + gearRpm * 90) * 0.5, t, 0.05);
    this.engF.frequency.setTargetAtTime(300 + gearRpm * 1400 * (st.throttle ? 1 : 0.5), t, 0.08);
    this.engG.gain.setTargetAtTime(st.inCar ? 0.09 + (st.throttle ? 0.07 : 0) : 0, t, 0.1);
    this.scrG.gain.setTargetAtTime(st.inCar && st.slip > 4 ? Math.min(0.25, (st.slip - 4) * 0.05) : 0, t, 0.05);
    const sv = st.sirenDist < 200 ? (1 - st.sirenDist / 200) * 0.13 : 0;
    this.sirG.gain.setTargetAtTime(sv, t, 0.2);
    this.sir.frequency.setValueAtTime(650 + 350 * (0.5 + 0.5 * Math.sin(t * Math.PI * 1.1)) * (Math.floor(t * 0.4) % 2 ? 1 : 0.9), t);
    this.waves.g.gain.setTargetAtTime(st.beach * 0.12 * (0.6 + 0.4 * Math.sin(t * 0.7)), t, 0.4);
    this.amb.g.gain.setTargetAtTime(0.04 * (1 - st.beach), t, 1);
    this.heliBase = st.heliDist < 250 ? (1 - st.heliDist / 250) * 0.3 : 0;
    this.heli.g.gain.setTargetAtTime(this.heliBase, t, 0.2); this.heliAmt.gain.setTargetAtTime(this.heliBase * 0.8, t, 0.2);
    this.music.gain.setTargetAtTime(st.inCar && this.station ? 0.32 * (st.slowmo ? 0.4 : 1) : 0, t, 0.3);
  }
  // ---- radio sequencer ----
  schedule() {
    const ctx = this.ctx; if (!ctx || !this.station) { if (ctx) this.nextNote = Math.max(this.nextNote, ctx.currentTime + 0.05); return; }
    const bpm = this.station === 1 ? 100 : 94; const sp16 = 60 / bpm / 4;
    while (this.nextNote < ctx.currentTime + 0.12) { this.playStep(this.step, this.nextNote, sp16); this.nextNote += sp16; this.step = (this.step + 1) % 256; }
  }
  playStep(s, t, sp) {
    const st16 = s % 16, bar = Math.floor(s / 16) % 4, M = this.music;
    const nf = n => 440 * Math.pow(2, (n - 69) / 12);
    if (this.station === 1) { // synthwave
      const prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]][bar];
      if (st16 % 4 === 0) this.kick(t);
      if (st16 === 4 || st16 === 12) this.snare(t, 0.35);
      if (st16 % 2 === 1) this.burst('highpass', 8000, 0.04, 0.12, 1, M, t);
      if (st16 % 2 === 0) this.tone('sawtooth', nf(prog[0] - 24), 0, sp * 1.8, 0.16, M, t);
      const arp = prog[(st16) % 3] + (st16 % 6 > 2 ? 12 : 0); this.tone('square', nf(arp + 12), 0, sp * 0.9, 0.04, M, t);
      if (st16 === 0) for (const n of prog) this.pad(nf(n), sp * 16, t);
      if (s % 64 === 32 || s % 64 === 40) this.tone('triangle', nf(prog[2] + 24), 0, sp * 6, 0.06, M, t);
    } else { // dembow / reggaeton
      const prog = [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 61, 64]][bar];
      if (st16 % 4 === 0) this.kick(t, 0.9);
      if ([3, 6, 11, 14].includes(st16)) this.snare(t, 0.3, 1800);
      if (st16 % 2 === 0) this.burst('highpass', 7000, 0.03, 0.08, 1, M, t);
      if ([0, 3, 6, 8, 11, 14].includes(st16)) this.tone('sine', nf(prog[0] - 24), 0, sp * 2.2, 0.32, M, t);
      if ([0, 2, 3, 5, 7, 10, 12, 13].includes(st16) && bar % 2 === 0) this.pluck(nf(prog[(st16 * 7) % 3] + 12), t, sp);
      if (st16 === 0) for (const n of prog) this.pad(nf(n), sp * 16, t, 0.025);
    }
  }
  kick(t, v = 1) { this.tone('sine', 150, 42, 0.32, 0.6 * v, this.music, t); }
  snare(t, v, f = 2200) { this.burst('bandpass', f, 0.16, v, 0.8, this.music, t); this.tone('triangle', 220, 120, 0.08, v * 0.4, this.music, t); }
  pad(f, dur, t, vol = 0.035) {
    const ctx = this.ctx; for (const det of [-7, 7]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det;
      const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 1100;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.4); g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(fl); fl.connect(g); g.connect(this.music); o.start(t); o.stop(t + dur + 0.1);
    }
  }
  pluck(f, t, sp) { const o = this.ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f; const g = this.ctx.createGain(); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + sp * 2.5); o.connect(g); g.connect(this.music); o.start(t); o.stop(t + sp * 3); }
  nextStation() { this.station = (this.station + 1) % this.stations.length; return this.stations[this.station]; }
}
