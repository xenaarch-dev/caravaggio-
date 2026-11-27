// Progress: XP and levels, a medal for every mission (gold / silver / bronze from time and damage, like GTA's
// mission ratings), and achievements. Everything is saved and shown in the phone's Profile app.
const ACH = [
  ['first-wheels', 'First Wheels', 'Take a car', s => s.cars >= 1],
  ['masked', 'Masked', 'Rob a store', s => s.robberies >= 1],
  ['friendly-face', 'Friendly Face', 'Make 3 friends (numbers in Contacts)', (s, G) => (G.save.contacts || []).length >= 3],
  ['popular', 'Popular', 'Make 10 friends', (s, G) => (G.save.contacts || []).length >= 10],
  ['cat-person', 'Best Friend', 'Adopt a pet', (s, G) => (G.save.pets || []).length >= 1],
  ['belly-rubs', 'Belly Rubs', 'Give 10 belly rubs', (s, G) => (G.save.progress.bellyRubs || 0) >= 10],
  ['boss', 'The Boss', 'Hire 3 staff', (s, G) => Object.values(G.save.empire?.staff || {}).flat().length >= 3],
  ['entrepreneur', 'Entrepreneur', 'Own 2 businesses', (s, G) => Object.values(G.save.empire?.owned || {}).filter(Boolean).length >= 2],
  ['mogul', 'Mogul', 'Own all 4 businesses', (s, G) => Object.values(G.save.empire?.owned || {}).filter(Boolean).length >= 4],
  ['untouchable', 'Untouchable', 'Lose a 3-star wanted level', (s, G) => (G.save.progress.escapes3 || 0) >= 1],
  ['speed-demon', 'Speed Demon', 'Drive faster than 180 km/h', (s, G) => (G.save.progress.topSpeed || 0) >= 50],
  ['night-owl', 'Night Owl', 'Be out at 3 a.m.', (s, G) => !!G.save.progress.nightOwl],
  ['golden', 'Gold Standard', 'Earn 5 gold medals', (s, G) => Object.values(G.save.progress.medals || {}).filter(m => m >= 3).length >= 5],
  ['chapter-1', 'The Coral Way Job', 'Finish Act 1', (s, G) => G.missions.done.has('dorado')],
  ['story', 'Welcome Home', 'Finish the main story', (s, G) => G.missions.done.has('homecoming')],
  ['open', 'Open for Business', 'Reopen Hopper\'s', (s, G) => G.missions.done.has('reopening')],
];
export const MEDAL = ['', 'BRONZE', 'SILVER', 'GOLD'];
const MEDAL_COL = ['', '#cd7f32', '#c0c8d0', '#ffc145'];

export class Progress {
  constructor(G) {
    this.G = G; const p = G.save.progress = G.save.progress && typeof G.save.progress === 'object' ? G.save.progress : {};
    p.xp = p.xp || 0; p.medals = p.medals || {}; p.ach = p.ach || {}; this.t = 0; this.mission = null; this.lastWanted = 0;
  }
  get p() { return this.G.save.progress; }
  static need(level) { return Math.round(800 * Math.pow(level, 1.35)); } // XP to go from level to level+1
  level() { let lv = 1, xp = this.p.xp; while (xp >= Progress.need(lv)) { xp -= Progress.need(lv); lv++; } return { lv, into: xp, need: Progress.need(lv) }; }
  addXP(n, why) {
    const before = this.level().lv; this.p.xp += Math.round(n); const after = this.level().lv;
    if (why) this.G.hud.note(`+${Math.round(n)} XP · ${why}`);
    if (after > before) { const bonus = after * 1000; this.G.cash += bonus; this.G.audio.passed?.(); this.G.hud.big(`LEVEL ${after}`, `Rank up! +$${bonus.toLocaleString()}`, '#5ab0ff', 4); }
    this.G.persist?.();
  }
  // missions: rate on time against par and on health lost
  onMissionStart(def) { this.mission = { id: def.id, t0: this.G.t, hurt: 0 }; }
  onHurt(amt) { if (this.mission) this.mission.hurt += amt; }
  onMissionPass(def, reward) {
    const m = this.mission && this.mission.id === def.id ? this.mission : { t0: this.G.t, hurt: 0 }; this.mission = null;
    const secs = this.G.t - m.t0, par = def.par || 360;
    const medal = secs <= par && m.hurt < 25 ? 3 : secs <= par * 1.6 && m.hurt < 70 ? 2 : 1;
    const best = Math.max(this.p.medals[def.id] || 0, medal); this.p.medals[def.id] = best;
    this.addXP(400 + reward / 15 + medal * 150);
    const mm = Math.floor(secs / 60), ss = String(Math.floor(secs % 60)).padStart(2, '0');
    setTimeout(() => this.G.hud.note(`<span style="color:${MEDAL_COL[medal]};font-weight:700">${'★'.repeat(medal)}${'☆'.repeat(3 - medal)} ${MEDAL[medal]}</span> · ${mm}:${ss} · damage taken ${Math.round(m.hurt)}`), 1200);
    return medal;
  }
  onMissionFail() { this.mission = null; }
  // per frame: cheap checks, once a second
  update(dt) {
    const G = this.G, p = this.p; this.t -= dt; if (this.t > 0) return; this.t = 1;
    const car = G.inCar(); if (car) p.topSpeed = Math.max(p.topSpeed || 0, Math.abs(car.speed));
    if (G.hours >= 3 && G.hours < 4 && !G.inside) p.nightOwl = true;
    const w = G.wanted?.level || 0; if (this.lastWanted >= 3 && w === 0 && G.state === 'play' && !G.playerChar()?.dead) { p.escapes3 = (p.escapes3 || 0) + 1; this.addXP(300, 'lost the cops'); } this.lastWanted = w;
    for (const [id, name, desc, test] of ACH) {
      if (p.ach[id]) continue;
      let ok = false; try { ok = test(G.profile?.stats || {}, G); } catch (e) { ok = false; }
      if (ok) { p.ach[id] = Date.now(); this.addXP(250); G.audio.passed?.(); G.hud.big('ACHIEVEMENT', `${name} · ${desc}`, '#3ecf6a', 3.5); break; }
    }
  }
  html() {
    const L = this.level(), p = this.p, done = Object.keys(p.ach).length;
    const medals = this.G.missions.defs.filter(d => p.medals[d.id]).map(d => `<div class="row"><span>${d.title}</span><b style="color:${MEDAL_COL[p.medals[d.id]]}">${'★'.repeat(p.medals[d.id])}${'☆'.repeat(3 - p.medals[d.id])}</b></div>`).join('');
    return `<div class="row"><span>Level</span><b>${L.lv}</b></div><div style="height:8px;background:#333;border-radius:4px;margin:4px 0 10px"><div style="height:8px;width:${Math.round(L.into / L.need * 100)}%;background:#5ab0ff;border-radius:4px"></div></div><div class="row"><span>XP</span><b>${L.into.toLocaleString()} / ${L.need.toLocaleString()}</b></div>`
      + `<div style="margin-top:10px;color:#ffc145;font-size:12px;letter-spacing:2px">MISSION MEDALS</div>${medals || '<p style="opacity:.7">Finish missions fast, without getting hurt, for gold.</p>'}`
      + `<div style="margin-top:10px;color:#3ecf6a;font-size:12px;letter-spacing:2px">ACHIEVEMENTS ${done}/${ACH.length}</div>` + ACH.map(([id, name, desc]) => `<div class="row" style="opacity:${p.ach[id] ? 1 : 0.45}"><span>${p.ach[id] ? '✓' : '○'} ${name}</span><b style="font-weight:400;font-size:11px">${desc}</b></div>`).join('');
  }
}
