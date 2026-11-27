// Xbox-style controller (any standard gamepad). The pad drives the same inputs as keyboard and mouse,
// so every system works with it without changes.
//  Left stick move/steer · Right stick camera · RT shoot / accelerate · LT aim / brake & reverse
//  A jump / handbrake (answer calls) · B dive / leave a conversation (ignore calls) · X interact (E) · Y enter/exit car (F)
//  LB weapon wheel (hold) · RB talk (G) · LS click sprint · RS click switch Frida/Rafa (C)
//  D-pad: up phone, down mask, left/right cycle hand slots · View map · Menu pause
//  While talking: D-pad up 1 chat, right 2 compliment, down 8 hang out, left 9 give; X 3 favour, Y 4 number.
const DEAD = 0.18;
export class Gamepad {
  constructor(G) { this.G = G; this.held = new Set(); this.prev = []; this.connected = false; this.sprint = false; this.dive = false; this.mag = 1; this.slot = -1;
    addEventListener('gamepadconnected', e => { this.connected = true; G.hud?.note?.(`Controller connected: ${e.gamepad.id.split('(')[0].trim()}. Press Menu for the pause screen.`); const b = document.getElementById('padbtn'); if (b) { b.style.display = ''; b.textContent = 'CONTROLLER: CONNECTED'; } });
    addEventListener('gamepaddisconnected', () => { this.connected = false; this.release(); });
  }
  pad() { const list = navigator.getGamepads ? navigator.getGamepads() : []; for (const p of list) if (p && p.connected) return p; return null; }
  key(code, on) { const G = this.G; if (on) { if (!this.held.has(code)) { this.held.add(code); G.keys.add(code); G.keysOnce.add(code); } } else if (this.held.has(code)) { this.held.delete(code); G.keys.delete(code); } }
  release() { for (const c of this.held) this.G.keys.delete(c); this.held.clear(); this.G.mouse.l = false; this.G.mouse.r = false; this.mag = 1; this.sprint = false; this.dive = false; }
  poll(dt) {
    const G = this.G, p = this.pad(); if (!p) { if (this.held.size) this.release(); return; }
    this.connected = true;
    const b = i => !!p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.5), was = i => !!this.prev[i], edge = i => b(i) && !was(i);
    const ax = i => { const v = p.axes[i] || 0; return Math.abs(v) < DEAD ? 0 : (v - Math.sign(v) * DEAD) / (1 - DEAD); };
    const lx = ax(0), ly = ax(1), rx = ax(2), ry = ax(3);
    // menus: Menu pauses/resumes, View opens the map
    if (edge(9)) { if (G.state === 'play') G._pause?.(true); else if (G.state === 'pause') G._pause?.(false); else if (G.state === 'map') G._toggleMap?.(false); }
    if (edge(8) && (G.state === 'play' || G.state === 'map')) G._toggleMap?.(G.state !== 'map');
    if (G.state !== 'play') { this.save(p); if (this.held.size) this.release(); return; }
    const car = G.inCar(), talking = !!G.social?.talk, ringing = !!G.daily?.call;
    // movement
    this.key('KeyW', car ? b(7) : ly < -0.35); this.key('KeyS', car ? b(6) : ly > 0.35); this.key('KeyA', lx < -0.35); this.key('KeyD', lx > 0.35);
    this.mag = car ? 1 : Math.min(1, Math.max(0.45, Math.hypot(lx, ly)));
    if (edge(10)) this.sprint = !this.sprint; if (!car && Math.hypot(lx, ly) < 0.2) this.sprint = false;
    // camera
    const s = 900 * dt; G.mouse.dx += rx * s; G.mouse.dy += ry * s * 0.8;
    // triggers: on foot RT shoots, LT aims
    if (!car) { if (b(7) && !G.mouse.l) G.mouse.lOnce = true; G.mouse.l = b(7); if (b(6) && !G.mouse.r) G.mouse.rOnce = true; G.mouse.r = b(6); }
    // face buttons
    if (ringing) { this.key('KeyY', b(0)); this.key('KeyN', b(1)); }
    else if (talking) {
      this.key('Digit1', b(12)); this.key('Digit2', b(15)); this.key('Digit8', b(13)); this.key('Digit9', b(14)); this.key('Digit3', b(2)); this.key('Digit4', b(3)); this.key('KeyG', b(1) || b(5)); this.key('Enter', b(0));
    } else {
      this.key('Space', b(0)); this.dive = b(1); this.key('KeyE', b(2)); this.key('KeyF', b(3)); this.key('Tab', b(4)); this.key('KeyG', b(5)); this.key('KeyC', b(11));
      this.key('KeyP', b(12)); this.key('KeyH', b(13));
      if (edge(14) || edge(15)) { // cycle hand slots 1-8
        const H = G.hands, order = ['fists', 'pistol', 'smg'], cur = H?.holding() ? 3 + H.sel : Math.max(0, order.indexOf(G.weapon)), dir = edge(15) ? 1 : -1;
        for (let k = 1; k <= 8; k++) { const n = (cur + dir * k + 8) % 8; if (n < 3) { H?.deselect(); G.setWeapon?.(order[n]); break; } if (H?.slots[n - 3]) { H.select(n - 3); break; } }
      }
    }
    this.save(p);
  }
  save(p) { this.prev = p.buttons.map(x => x.pressed || x.value > 0.5); }
}
