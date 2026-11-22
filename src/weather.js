import * as THREE from 'three';
import { shared } from './world.js';
import { lerp, rand, pick } from './config.js';

// Dynamic weather: clear, cloudy, rain, tropical storm (with lightning) and wet roads.
const STATES = { clear: { cloud: 0.05, rain: 0 }, cloudy: { cloud: 0.6, rain: 0 }, rain: { cloud: 0.85, rain: 0.6 }, storm: { cloud: 1, rain: 1 } };
export class Weather {
  constructor(scene) {
    const Nd = 5000; this.N = Nd; this.box = { r: 45, h: 30 };
    const pos = new Float32Array(Nd * 6); this.drops = new Float32Array(Nd * 3);
    for (let i = 0; i < Nd; i++) { this.drops[i * 3] = rand(-45, 45); this.drops[i * 3 + 1] = rand(0, 30); this.drops[i * 3 + 2] = rand(-45, 45); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.mat = new THREE.LineBasicMaterial({ color: 0xb8c8d8, transparent: true, opacity: 0, depthWrite: false });
    this.lines = new THREE.LineSegments(g, this.mat); this.lines.frustumCulled = false; scene.add(this.lines);
    this.state = 'clear'; this.cloud = 0.05; this.rain = 0; this.wet = 0; this.flash = 0; this.timer = rand(240, 420); this.boltT = 5;
    this.forced = null;
  }
  set(state) { this.state = state; this.timer = rand(240, 480); }
  update(dt, cam, audio) {
    this.timer -= dt;
    if (this.timer <= 0 && !this.forced) { const r = Math.random(); this.set(r < 0.55 ? 'clear' : r < 0.75 ? 'cloudy' : r < 0.93 ? 'rain' : 'storm'); }
    const T = STATES[this.forced || this.state];
    this.cloud = lerp(this.cloud, T.cloud, 1 - Math.exp(-0.08 * dt));
    this.rain = lerp(this.rain, T.rain, 1 - Math.exp(-0.15 * dt));
    this.wet = this.rain > 0.15 ? Math.min(1, this.wet + dt * 0.05) : Math.max(0, this.wet - dt * 0.008);
    shared.uWet.value = this.wet; shared.uCloud.value = this.cloud;
    // drops
    const p = this.lines.geometry.attributes.position.array, d = this.drops, n = Math.floor(this.N * Math.min(1, this.rain * 1.2));
    const fall = 26 * dt, wind = 4 * dt;
    for (let i = 0; i < this.N; i++) {
      let x = d[i * 3], y = d[i * 3 + 1], z = d[i * 3 + 2];
      y -= fall; x += wind; if (y < 0) { y += this.box.h; x = rand(-45, 45); z = rand(-45, 45); }
      if (x > 45) x -= 90;
      d[i * 3] = x; d[i * 3 + 1] = y; d[i * 3 + 2] = z;
      const o = i * 6;
      if (i < n) { const wx = cam.x + x, wy = cam.y - 12 + y, wz = cam.z + z; p[o] = wx; p[o + 1] = wy; p[o + 2] = wz; p[o + 3] = wx + 0.12; p[o + 4] = wy + 0.9; p[o + 5] = wz; }
      else { p[o] = p[o + 1] = p[o + 2] = p[o + 3] = p[o + 4] = p[o + 5] = 0; }
    }
    this.lines.geometry.attributes.position.needsUpdate = true;
    this.mat.opacity = 0.32 * Math.min(1, this.rain * 1.5);
    // lightning
    this.flash = Math.max(0, this.flash - dt * 3);
    if ((this.forced || this.state) === 'storm' && this.rain > 0.6) { this.boltT -= dt; if (this.boltT <= 0) { this.boltT = rand(4, 14); this.flash = 1; if (audio?.ctx) setTimeout(() => audio.thunder?.(), rand(400, 2500)); } }
    if (audio) audio.rainLevel?.(this.rain);
  }
  label() { return { clear: 'Clear', cloudy: 'Overcast', rain: 'Rain', storm: 'Tropical storm' }[this.forced || this.state]; }
}
