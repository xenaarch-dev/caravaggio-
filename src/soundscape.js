// Soundscape: the mix and the spaces. Adds a mastering chain (glue compression + limiter), convolution reverb
// that changes with where you are (street, room, mall hall), interior beds (room tone, crowd murmur, cutlery,
// fridge hum, washers, venue music through ceiling speakers), door chimes, register, footsteps by surface,
// a day/night city layer (birds, crickets, distant horns and sirens) and layered gunshots with real tails.
const rnd = (a, b) => a + Math.random() * (b - a);

function impulse(ctx, secs, decay, bright = 1) {
  const n = Math.floor(ctx.sampleRate * secs), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; const w = (Math.random() * 2 - 1); lp += (w - lp) * (0.15 + 0.6 * bright * (1 - t)); d[i] = lp * Math.pow(1 - t, decay) * (i < 40 ? i / 40 : 1); } }
  return b;
}

export class Soundscape {
  constructor(audio) { this.A = audio; this.ready = false; this.space = 'street'; this.stepAcc = 0; this.nextBird = 0; this.nextHorn = 8; this.nextClink = 0; this.venue = null; }
  init() {
    const A = this.A, ctx = A.ctx; if (!ctx || this.ready) return; this.ready = true;
    // ---- mastering: master -> glue comp -> limiter -> out
    A.master.disconnect();
    const glue = ctx.createDynamicsCompressor(); glue.threshold.value = -20; glue.knee.value = 12; glue.ratio.value = 3; glue.attack.value = 0.012; glue.release.value = 0.25;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -2.5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.08;
    const air = ctx.createBiquadFilter(); air.type = 'highshelf'; air.frequency.value = 9000; air.gain.value = 1.5;
    A.master.connect(glue); glue.connect(air); air.connect(lim); lim.connect(ctx.destination);
    // ---- reverb sends
    this.verbs = { street: impulse(ctx, 1.4, 3.2, 0.7), room: impulse(ctx, 0.55, 2.6, 0.9), hall: impulse(ctx, 2.6, 2.2, 0.8) };
    this.conv = ctx.createConvolver(); this.conv.buffer = this.verbs.street; this.wet = ctx.createGain(); this.wet.gain.value = 0.18;
    this.send = ctx.createGain(); this.send.gain.value = 1; this.send.connect(this.conv); this.conv.connect(this.wet); this.wet.connect(A.master);
    A.sfx.connect(this.send);
    // ---- music through venue speakers: radio bus gets a filter we can close down indoors
    A.music.disconnect(); this.musicF = ctx.createBiquadFilter(); this.musicF.type = 'lowpass'; this.musicF.frequency.value = 20000; A.music.connect(this.musicF); this.musicF.connect(A.master); this.musicF.connect(this.send);
    // ---- interior beds
    const loop = (type, f, q) => { const s = ctx.createBufferSource(); s.buffer = A.noise; s.loop = true; s.loopStart = Math.random(); const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(A.sfx); s.start(); return { fl, g }; };
    this.roomTone = loop('lowpass', 220, 0.6);
    this.murmur = loop('bandpass', 620, 0.9); this.murmur2 = loop('bandpass', 1150, 1.4);
    this.murLfo = ctx.createOscillator(); this.murLfo.frequency.value = 0.31; const ml = ctx.createGain(); ml.gain.value = 0; this.murLfo.connect(ml); ml.connect(this.murmur.g.gain); this.murLfoAmt = ml; this.murLfo.start();
    this.hum = ctx.createOscillator(); this.hum.frequency.value = 60; this.humG = ctx.createGain(); this.humG.gain.value = 0; const h2 = ctx.createOscillator(); h2.frequency.value = 120; h2.connect(this.humG); this.hum.connect(this.humG); this.humG.connect(A.sfx); this.hum.start(); h2.start();
    this.washer = loop('lowpass', 110, 2); this.washLfo = ctx.createOscillator(); this.washLfo.frequency.value = 1.6; const wl = ctx.createGain(); wl.gain.value = 0; this.washLfo.connect(wl); wl.connect(this.washer.g.gain); this.washAmt = wl; this.washLfo.start();
    // ---- city layer
    this.cityBed = loop('lowpass', 520, 0.5);
    this.crickets = ctx.createOscillator(); this.crickets.frequency.value = 4400; this.crG = ctx.createGain(); this.crG.gain.value = 0; const crAm = ctx.createOscillator(); crAm.type = 'square'; crAm.frequency.value = 22; const crAmG = ctx.createGain(); crAmG.gain.value = 0; crAm.connect(crAmG); crAmG.connect(this.crG.gain); this.crAmG = crAmG; this.crickets.connect(this.crG); this.crG.connect(A.sfx); this.crickets.start(); crAm.start();
  }
  // short helpers on the shared engine
  ping(f, dur, vol, t = 0, type = 'sine', dest) { const A = this.A, c = A.ctx; if (!c) return; const t0 = t || c.currentTime, o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t0); const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.connect(g); g.connect(dest || A.sfx); o.start(t0); o.stop(t0 + dur + 0.05); }
  noiseHit(type, f, dur, vol, q = 1, t = 0, detune = 0) { this.A.burst(type, f * (1 + (Math.random() - 0.5) * detune), dur, vol, q, this.A.sfx, t); }

  doorChime() { const c = this.A.ctx; if (!c) return; const t = c.currentTime; this.ping(1318, 1.2, 0.12, t); this.ping(2637, 0.8, 0.04, t); this.ping(1760, 1.4, 0.1, t + 0.18); this.ping(3520, 0.9, 0.03, t + 0.18); }
  doorHouse() { const c = this.A.ctx; if (!c) return; const t = c.currentTime; this.noiseHit('bandpass', 700, 0.35, 0.18, 6, t); this.noiseHit('lowpass', 180, 0.12, 0.35, 1, t + 0.32); }
  register() { const c = this.A.ctx; if (!c) return; const t = c.currentTime; this.noiseHit('highpass', 3500, 0.05, 0.25, 1, t); this.ping(2093, 0.5, 0.14, t + 0.05, 'triangle'); this.ping(2637, 0.7, 0.12, t + 0.12, 'triangle'); this.noiseHit('lowpass', 400, 0.15, 0.3, 1, t + 0.14); }
  clink() { const f = rnd(2800, 5200); this.ping(f, rnd(0.15, 0.4), rnd(0.015, 0.04), 0, 'sine'); if (Math.random() < 0.4) this.ping(f * 1.52, 0.2, 0.012); }
  footstep(surface, vol = 1) {
    const s = surface || 'street', v = 0.016 * vol; // quieter: steps sit under the city, not on top of it
    if (s === 'tile') { this.noiseHit('highpass', 1800, 0.05, v * 1.1, 0.8, 0, 0.3); this.noiseHit('lowpass', 300, 0.06, v * 0.6, 1, 0, 0.3); }
    else if (s === 'wood') { this.noiseHit('lowpass', 420, 0.09, v * 1.4, 1.5, 0, 0.3); this.noiseHit('bandpass', 1200, 0.04, v * 0.4, 2, 0, 0.3); }
    else if (s === 'carpet') this.noiseHit('lowpass', 260, 0.08, v * 0.7, 0.7, 0, 0.3);
    else if (s === 'sand') this.noiseHit('bandpass', 900, 0.12, v * 0.8, 0.6, 0, 0.4);
    else { this.noiseHit('bandpass', 1500, 0.06, v * 0.9, 0.7, 0, 0.35); this.noiseHit('lowpass', 220, 0.07, v * 0.7, 1, 0, 0.3); }
  }
  gunshot(dist = 0, smg = false) {
    const A = this.A, c = A.ctx; if (!c) return; const t = c.currentTime, v = Math.max(0.05, 1 - dist / 140);
    this.noiseHit('highpass', 6000, 0.012, 0.8 * v, 0.7, t);
    this.noiseHit('lowpass', smg ? 2400 : 3000, smg ? 0.12 : 0.2, 1.0 * v, 0.9, t);
    this.ping(smg ? 120 : 95, smg ? 0.16 : 0.28, 0.9 * v, t, 'sine'); A.tone('sine', smg ? 120 : 95, 34, smg ? 0.16 : 0.28, 0.7 * v, A.sfx, t);
    this.noiseHit('bandpass', 900, 0.35, 0.25 * v, 0.8, t + 0.02);
    if (dist < 8 && Math.random() < 0.8) { const tt = t + rnd(0.35, 0.6); this.ping(rnd(4200, 5600), 0.12, 0.05, tt, 'triangle'); this.ping(rnd(3600, 4800), 0.1, 0.035, tt + 0.09, 'triangle'); }
  }
  // per frame: st = { indoor, space, venue, crowd, night, rain, speed, onFoot, moved, surface, beach }
  update(st, dt) {
    if (!this.ready) return; const A = this.A, c = A.ctx, t = c.currentTime;
    // reverb space
    const space = st.space || 'street'; if (space !== this.space) { this.space = space; this.conv.buffer = this.verbs[space] || this.verbs.street; }
    this.wet.gain.setTargetAtTime(space === 'hall' ? 0.32 : space === 'room' ? 0.2 : 0.14, t, 0.3);
    // interior beds
    const ind = st.indoor ? 1 : 0, crowd = Math.min(1, (st.crowd || 0) / 8), v = st.venue;
    this.roomTone.g.gain.setTargetAtTime(0.025 * ind, t, 0.4);
    const mur = ind * (0.012 + 0.05 * crowd) * (v === 'mall' ? 1.6 : 1);
    this.murmur.g.gain.setTargetAtTime(mur, t, 0.6); this.murLfoAmt.gain.setTargetAtTime(mur * 0.5, t, 0.6); this.murmur2.g.gain.setTargetAtTime(mur * 0.45, t, 0.6);
    this.humG.gain.setTargetAtTime(ind && (v === 'store' || v === 'market' || v === 'pharmacy') ? 0.012 : 0, t, 0.4);
    const wash = ind && v === 'laundry' ? 0.07 : 0; this.washer.g.gain.setTargetAtTime(wash, t, 0.5); this.washAmt.gain.setTargetAtTime(wash * 0.6, t, 0.5);
    if (ind && ['eatery', 'food', 'bakery', 'bar'].includes(v) && crowd > 0) { this.nextClink -= dt; if (this.nextClink <= 0) { this.nextClink = rnd(0.6, 3.2) / (0.4 + crowd); this.clink(); } }
    // venue music: radio through small ceiling speakers in cafés, bars, boutiques and the mall
    const venueMusic = ind && ['eatery', 'bar', 'clothes', 'mall', 'bakery', 'surf', 'sneakers', 'salon', 'barber'].includes(v);
    if (venueMusic) { if (!A.station) { A.station = v === 'bar' || v === 'barber' ? 2 : 1; this.venueStation = true; } A.music.gain.setTargetAtTime(v === 'mall' ? 0.12 : 0.16, t, 0.5); this.musicF.frequency.setTargetAtTime(v === 'mall' ? 2400 : 1600, t, 0.4); }
    else { if (this.venueStation && !st.inCar) { A.station = 0; this.venueStation = false; } this.musicF.frequency.setTargetAtTime(st.inCar ? 20000 : 1600, t, 0.4); }
    // city layer (muffled indoors)
    const out = 1 - ind * 0.8, day = 1 - (st.night || 0);
    this.cityBed.g.gain.setTargetAtTime(0.028 * out * (0.5 + 0.5 * day) * (1 - (st.beach || 0) * 0.6), t, 1);
    this.crG.gain.setTargetAtTime(0, t, 1); this.crAmG.gain.setTargetAtTime(0.006 * (st.night || 0) * out * (1 - (st.rain || 0)), t, 1.5);
    this.nextBird -= dt; if (this.nextBird <= 0) { this.nextBird = rnd(2.5, 9); if (day > 0.5 && !st.rain && out > 0.5) this.bird(out * day); }
    this.nextHorn -= dt; if (this.nextHorn <= 0) { this.nextHorn = rnd(14, 40); this.distantCity(out); }
    // footsteps
    if (st.onFoot && st.moved > 0) { this.stepAcc += st.moved; const stride = st.running ? 1.15 : 0.72; if (this.stepAcc > stride) { this.stepAcc = 0; this.footstep(st.surface, st.running ? 1.3 : 1); } }
  }
  bird(vol) { const c = this.A.ctx, t = c.currentTime, base = rnd(2600, 4200), n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const o = c.createOscillator(); o.type = 'sine'; const tt = t + i * rnd(0.08, 0.16); o.frequency.setValueAtTime(base, tt); o.frequency.exponentialRampToValueAtTime(base * rnd(1.2, 1.7), tt + 0.06); const g = c.createGain(); g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.02 * vol, tt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.09); o.connect(g); g.connect(this.A.sfx); o.start(tt); o.stop(tt + 0.12); } }
  distantCity(out) { const A = this.A, c = A.ctx, t = c.currentTime, r = Math.random(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; const g = c.createGain(); g.gain.value = 0.5 * out; lp.connect(g); g.connect(A.sfx); g.connect(this.send);
    if (r < 0.6) { A.tone('sawtooth', 380, 0, 0.4, 0.06, lp, t); A.tone('sawtooth', 470, 0, 0.4, 0.05, lp, t); }
    else { for (let i = 0; i < 6; i++) A.tone('square', 700 + (i % 2) * 260, 0, 0.42, 0.025, lp, t + i * 0.45); } }
}
