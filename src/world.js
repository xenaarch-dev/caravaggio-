import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WATER_Y, ISLANDS, CAUSEWAY, BRIDGE2, DECKS, terrainGeometry, depthTexture, heightAt, inIsland } from './terrain.js';
import { S, N, ORIGIN, CITY_MIN, CITY_MAX, BEACH_X, SEA_X, SWAMP_X, D, districtOf, roadCoord, mulberry, PASTELS, NEON, clamp } from './config.js';

const NOISE_GLSL = `
float h12(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y);}
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){v+=a*vnoise(p);p*=2.03;a*=.5;} return v;}
`;

export const shared = { uTime: { value: 0 }, uNight: { value: 0 }, uDusk: { value: 0 }, uWet: { value: 0 }, uCloud: { value: 0 }, uFlash: { value: 0 }, uCut: { value: [new THREE.Vector4(1e6, 1e6, 1e6, 1e6), new THREE.Vector4(1e6, 1e6, 1e6, 1e6)] }, uCutH: { value: new THREE.Vector2(0, 0) } };

// ---------- collision ----------
export class Collision {
  constructor() { this.boxes = []; this.cell = 40; this.grid = new Map(); }
  add(minx, minz, maxx, maxz, h, tag) {
    const b = { minx, minz, maxx, maxz, h, tag, id: this.boxes.length }; this.boxes.push(b);
    const c = this.cell;
    for (let i = Math.floor(minx / c); i <= Math.floor(maxx / c); i++)
      for (let j = Math.floor(minz / c); j <= Math.floor(maxz / c); j++) {
        const k = i * 10007 + j; let l = this.grid.get(k); if (!l) this.grid.set(k, l = []); l.push(b);
      }
    return b;
  }
  near(x, z, r, out = []) {
    out.length = 0; const c = this.cell, seen = this._seen || (this._seen = new Set()); seen.clear();
    for (let i = Math.floor((x - r) / c); i <= Math.floor((x + r) / c); i++)
      for (let j = Math.floor((z - r) / c); j <= Math.floor((z + r) / c); j++) {
        const l = this.grid.get(i * 10007 + j); if (!l) continue;
        for (const b of l) if (!seen.has(b.id)) { seen.add(b.id); out.push(b); }
      }
    return out;
  }
  // push circle out of boxes; returns hit info
  circle(p, r, yLow = 0) {
    const list = this.near(p.x, p.z, r + 1, this._tmp || (this._tmp = []));
    let hit = null;
    for (const b of list) {
      if (b.h < yLow + 0.3) continue;
      const cx = clamp(p.x, b.minx, b.maxx), cz = clamp(p.z, b.minz, b.maxz);
      let dx = p.x - cx, dz = p.z - cz; const d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        let d = Math.sqrt(d2), nx, nz;
        if (d < 1e-4) { // inside: push along smallest axis
          const l = p.x - b.minx, rr = b.maxx - p.x, t = p.z - b.minz, bt = b.maxz - p.z; const m = Math.min(l, rr, t, bt);
          if (m === l) { nx = -1; nz = 0; d = -l; } else if (m === rr) { nx = 1; nz = 0; d = -rr; } else if (m === t) { nx = 0; nz = -1; d = -t; } else { nx = 0; nz = 1; d = -bt; }
        } else { nx = dx / d; nz = dz / d; }
        const depth = r - d; p.x += nx * depth; p.z += nz * depth;
        hit = { nx, nz, depth, box: b };
      }
    }
    return hit;
  }
  // 2D line of sight (true = clear)
  los(ax, az, bx, bz, minH = 2.5) {
    const mx = (ax + bx) / 2, mz = (az + bz) / 2, r = Math.hypot(bx - ax, bz - az) / 2;
    const list = this.near(mx, mz, r, this._tmp2 || (this._tmp2 = []));
    for (const b of list) { if (b.h < minH) continue; if (segAABB(ax, az, bx, bz, b)) return false; }
    return true;
  }
  // 3D ray -> distance or Infinity
  ray(o, d, maxD) {
    let best = maxD; const steps = Math.ceil(maxD / 30);
    const seen = new Set();
    for (let s = 0; s <= steps; s++) {
      const x = o.x + d.x * s * 30, z = o.z + d.z * s * 30;
      for (const b of this.near(x, z, 32, [])) {
        if (seen.has(b.id)) continue; seen.add(b.id);
        const t = rayBox(o, d, b); if (t < best) best = t;
      }
      if (best < s * 30) break;
    }
    return best;
  }
}
function segAABB(ax, az, bx, bz, b) {
  let t0 = 0, t1 = 1; const dx = bx - ax, dz = bz - az;
  const p = [-dx, dx, -dz, dz], q = [ax - b.minx, b.maxx - ax, az - b.minz, b.maxz - az];
  for (let i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-9) { if (q[i] < 0) return false; }
    else { const t = q[i] / p[i]; if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } }
  }
  return true;
}
function rayBox(o, d, b) {
  let tmin = 0, tmax = Infinity;
  const mins = [b.minx, 0, b.minz], maxs = [b.maxx, b.h, b.maxz], os = [o.x, o.y, o.z], ds = [d.x, d.y, d.z];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(ds[i]) < 1e-9) { if (os[i] < mins[i] || os[i] > maxs[i]) return Infinity; }
    else { let t1 = (mins[i] - os[i]) / ds[i], t2 = (maxs[i] - os[i]) / ds[i]; if (t1 > t2) [t1, t2] = [t2, t1]; tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) return Infinity; }
  }
  return tmin;
}

// ---------- canvas textures ----------
function canvasTex(w, h, draw, repeat = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}
export function neonSignTexture(text, color = '#ff2a8a', font = 'Pacifico') {
  return canvasTex(1024, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.font = `${font === 'Pacifico' ? 130 : 150}px ${font}, 'Brush Script MT', cursive`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = color; g.shadowBlur = 40; g.fillStyle = color;
    for (let i = 0; i < 3; i++) g.fillText(text, w / 2, h / 2 + 8);
    g.shadowBlur = 8; g.fillStyle = '#fff'; g.fillText(text, w / 2, h / 2 + 8);
  });
}

// ---------- world ----------
export function buildWorld(scene, renderer, assets) {
  const col = new Collision();
  const rng = mulberry(1987);
  const R = (a = 0, b = 1) => a + rng() * (b - a);
  const world = { col, pois: [], parkingSpots: [], signs: [], scene };

  // ---- sky, sun, env ----
  const sky = new Sky(); sky.scale.setScalar(9000);
  const su = sky.material.uniforms;
  su.turbidity.value = 7; su.rayleigh.value = 2.2; su.mieCoefficient.value = 0.006; su.mieDirectionalG.value = 0.86;
  su.uSkyGain = { value: 0.6 };
  sky.material.fragmentShader = 'uniform float uSkyGain;\n' + sky.material.fragmentShader.replace('gl_FragColor = vec4( retColor, 1.0 );', 'float sl = dot(retColor, vec3(0.299,0.587,0.114)); retColor = mix(vec3(sl), retColor, 1.35); gl_FragColor = vec4( retColor * uSkyGain, 1.0 );');
  scene.add(sky);
  const skyScene = new THREE.Scene(); const sky2 = new Sky(); sky2.scale.setScalar(9000); sky2.material = sky.material; skyScene.add(sky2);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -90; sc.right = 90; sc.top = 90; sc.bottom = -90; sc.near = 1; sc.far = 600;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.08; sc.updateProjectionMatrix();
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xbfdcff, 0x8a6f55, 0.6); scene.add(hemi); world.hemi = hemi;
  scene.fog = new THREE.FogExp2(0xffc9a0, 0.0011);

  // stars + moon
  const sg = new THREE.BufferGeometry(); const sp = [];
  for (let i = 0; i < 2500; i++) { const v = new THREE.Vector3(R(-1, 1), R(0.05, 1), R(-1, 1)).normalize().multiplyScalar(5000); sp.push(v.x, v.y, v.z); }
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
  const stars = new THREE.Points(sg, starMat); scene.add(stars);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(70, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff6e0, fog: false, transparent: true }));
  scene.add(moon);

  // clouds
  const cloudMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: { uTime: shared.uTime, uCloud: shared.uCloud, uFlash: shared.uFlash, uSunCol: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3() } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: NOISE_GLSL + `uniform float uTime, uCloud, uFlash; uniform vec3 uSunCol, uShade, uSunDir; varying vec3 vW;
      void main(){ vec2 p=vW.xz*0.0009+vec2(uTime*0.004,0.); float n=fbm(p*1.0)+0.5*fbm(p*3.1+3.); float a=smoothstep(0.62-uCloud*0.55,1.05-uCloud*0.35,n);
      float edge=smoothstep(0.,1.,length(vW.xz)/5200.); a*=1.-edge; vec3 c=mix(uShade,uSunCol,smoothstep(0.6,1.1,n+0.2)*(1.-uCloud*0.7)); c=mix(c,c*0.55,uCloud*smoothstep(0.7,1.3,n)); c+=uFlash*vec3(0.8,0.85,1.); gl_FragColor=vec4(c,min(1.,a*(0.85+uCloud*0.15)));}`
  });
  const clouds = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000), cloudMat); clouds.rotation.x = -Math.PI / 2; clouds.position.y = 700; clouds.renderOrder = -1; scene.add(clouds);

  // ---- district map texture ----
  const dd = new Uint8Array(16 * 16 * 4);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) dd[(j * 16 + i) * 4] = districtOf(i, j);
  const distTex = new THREE.DataTexture(dd, 16, 16); distTex.needsUpdate = true; distTex.magFilter = distTex.minFilter = THREE.NearestFilter;

  // ---- ground ----
  const groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  groundMat.onBeforeCompile = sh => {
    sh.uniforms.uDistrict = { value: distTex }; sh.uniforms.uTime = shared.uTime; sh.uniforms.uNight = shared.uNight; sh.uniforms.uWet = shared.uWet;
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vWP = (modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = 'uniform sampler2D uDistrict; uniform float uTime, uNight, uWet; varying vec3 vWP;\n' + NOISE_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 p = vWP.xz; vec3 gc; float grough = 0.9; vec3 gEm = vec3(0.);
      float Sb=90., O=-720., CM=720.;
      bool inX = p.x > O-11. && p.x < CM+11.; bool inZ = p.y > O-11. && p.y < CM+11.;
      float lx = mod(p.x-O+Sb*.5,Sb)-Sb*.5, lz = mod(p.y-O+Sb*.5,Sb)-Sb*.5; float ax=abs(lx), az=abs(lz);
      bool rV = ax<6. && inZ && inX, rH = az<6. && inX && inZ, wV = ax<10. && inZ && inX, wH = az<10. && inX && inZ;
      float n = fbm(p*0.35), g = h12(floor(p*24.));
      if (p.x > ${BEACH_X}. || vWP.y < -0.04) { // the beach, and the sand where any shore slopes into the sea
        float hy = vWP.y;
        float wetT = smoothstep(-0.12, -0.42, hy + sin(p.y*0.04+uTime*0.5)*0.04);
        gc = mix(vec3(0.8,0.71,0.56), vec3(0.55,0.46,0.34), wetT)*(0.9+0.14*n+0.05*g);
        grough = mix(0.95,0.3,wetT);
        if (hy < -0.6) gc = mix(vec3(0.82,0.76,0.6), vec3(0.42,0.5,0.4), smoothstep(-0.6,-5.,hy))*(0.85+0.2*n);
        if (p.x > 1000.) {
          float e = min(length((p-vec2(1250.,0.))/vec2(175.,135.)), length((p-vec2(1255.,345.))/vec2(95.,75.)));
          if (e < 0.8) { gc = mix(vec3(0.24,0.4,0.14), vec3(0.38,0.47,0.2), fbm(p*0.05))*(0.75+0.45*fbm(p*2.5)); grough = 0.9; }
          else if (e < 0.86) gc = mix(gc, vec3(0.9,0.84,0.7), 0.5);
        }
        if (p.x < 748.) { gc = vec3(0.72,0.6,0.55)*(0.9+0.1*n); gc -= step(0.5,fract(p.y/2.4))*0.05; grough=0.8; }
      } else if (rV || rH) {
        gc = vec3(0.1,0.1,0.108)*(0.8+0.35*n) + g*0.025;
        grough = 0.78 - 0.3*smoothstep(0.58,0.78,fbm(p*0.07));
        if (!(rV && rH)) {
          float a = rV?ax:az, b = rV?az:ax, ac = rV?lx:lz;
          if (b>6.8 && b<9.6 && fract(ac/1.1)<0.55) gc = vec3(0.8);
          else if (b>10.2 && b<10.7 && a<5.6) gc = vec3(0.78);
          else if (b>10.7 && abs(a-0.2)<0.08) gc = vec3(0.85,0.62,0.08);
          else if (abs(a-5.5)<0.07) gc = vec3(0.72);
        }
      } else if (wV || wH) {
        float a = min(wV?ax:99., wH?az:99.);
        gc = vec3(0.5,0.48,0.45)*(0.88+0.14*n);
        vec2 t = fract(p/2.); gc *= 1. - 0.12*min(step(t.x,0.03)+step(t.y,0.03),1.);
        if (a < 6.4) gc = vec3(0.6,0.58,0.55);
        grough = 0.85;
      } else {
        vec2 bi = floor((p-O)/Sb); float dist = 255.;
        if (bi.x>=0. && bi.x<16. && bi.y>=0. && bi.y<16.) dist = floor(texture2D(uDistrict,(bi+0.5)/16.).r*255.+0.5);
        vec3 grass = mix(vec3(0.22,0.36,0.12), vec3(0.36,0.45,0.18), fbm(p*0.05))*(0.75+0.45*fbm(p*2.5));
        if (dist > 250.) {
          gc = mix(vec3(0.3,0.37,0.18), vec3(0.47,0.42,0.3), fbm(p*0.015))*(0.85+0.2*n);
          if (p.x < -770.) gc = mix(gc, vec3(0.16,0.2,0.1), smoothstep(-770.,-790.,p.x));
        } else if (dist < 0.5) { gc = vec3(0.7,0.6,0.55)*(0.9+0.1*n); vec2 t=fract(p/1.5); gc*=1.-0.08*min(step(t.x,0.05)+step(t.y,0.05),1.); grough=0.7; }
        else if (dist < 1.5) { gc = vec3(0.52,0.52,0.51)*(0.9+0.1*n); vec2 t=fract(p/3.); gc*=1.-0.1*min(step(t.x,0.03)+step(t.y,0.03),1.); grough=0.6; }
        else if (dist < 2.5) { gc = mix(vec3(0.6,0.58,0.55), grass, step(0.55,fbm(p*0.04))); }
        else if (dist < 3.5) { gc = grass; float drive = step(abs(fract((p.x-O)/18.)-0.5),0.06); gc = mix(gc, vec3(0.55,0.53,0.5), drive*0.0); }
        else if (dist < 4.5) { gc = vec3(0.5,0.5,0.48)*(0.75+0.35*n); gc *= 1.-0.25*step(0.97,vnoise(p*1.7)); }
        else { gc = grass*1.08; float path = smoothstep(2.2,1.6,abs(length(fract((p-O)/Sb)-0.5)*Sb-18.)); gc = mix(gc, vec3(0.78,0.7,0.6), path); }
      }
      // street light pools
      float pz = mod(p.y-O+15.,30.)-15., px = mod(p.x-O+15.,30.)-15.;
      float d1 = length(vec2(ax-7.5, pz)), d2 = length(vec2(az-7.5, px));
      float pool = (ax<12. && az>12. && inZ && inX ? exp(-d1*d1/28.) : 0.) + (az<12. && ax>12. && inX && inZ ? exp(-d2*d2/28.) : 0.);
      gEm = vec3(1.,0.7,0.4)*pool*uNight*0.2;
      float puddle = smoothstep(0.52, 0.62, fbm(p*0.09+3.1));
      float wetK = uWet * (p.x > ${BEACH_X}. ? 0.3 : 1.);
      gc *= 1. - 0.32*wetK; grough = mix(grough, mix(0.28, 0.04, puddle), wetK);
      gEm *= 1. + wetK*1.5;
      diffuseColor.rgb = gc;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = grough;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += gEm;');
  };
  const ground = new THREE.Mesh(terrainGeometry(), groundMat);
  ground.receiveShadow = true; scene.add(ground);

  // ---- water ----
  const wn = assets.waterNormals; wn.wrapS = wn.wrapT = THREE.RepeatWrapping; wn.repeat.set(1, 1);
  function makeWater(deep, shallow, x0, x1) {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.06, metalness: 0.0, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35) });
    m.onBeforeCompile = sh => {
      sh.uniforms.uTime = shared.uTime;
      sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vWP=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = 'uniform float uTime; varying vec3 vWP;\n' + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float dd = clamp(abs(vWP.x-(${x0}.))/260.,0.,1.);
          diffuseColor.rgb = mix(vec3(${shallow}), vec3(${deep}), dd);`)
        .replace('#include <normal_fragment_maps>', `
          vec2 wuv = vWP.xz*0.018;
          vec3 n1 = texture2D(normalMap, wuv + vec2(uTime*0.012, uTime*0.008)).xyz*2.-1.;
          vec3 n2 = texture2D(normalMap, wuv*2.3 - vec2(uTime*0.017, -uTime*0.01)).xyz*2.-1.;
          vec3 mapN = normalize(vec3((n1.xy+n2.xy)*normalScale, 1.));
          normal = normalize(tbn * mapN);`);
    };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0), 7000, 1, 1), m);
    mesh.rotation.x = -Math.PI / 2; mesh.position.set((x0 + x1) / 2, 0.12, 0); mesh.receiveShadow = true;
    // provide tangents for normal map
    mesh.geometry.computeTangents?.();
    scene.add(mesh); return mesh;
  }
  {
    const depthTex = depthTexture();
    const om = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0, normalMap: wn, normalScale: new THREE.Vector2(0.3, 0.3), transparent: true, depthWrite: true });
    om.onBeforeCompile = sh => {
      sh.uniforms.uTime = shared.uTime; sh.uniforms.uDepth = { value: depthTex };
      sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vWP=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = 'uniform float uTime; uniform sampler2D uDepth; varying vec3 vWP;\n' + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 duv = (vWP.xz - vec2(-800.,-1300.)) / vec2(2600.,2600.);
          float dep = (duv.x>0. && duv.x<1. && duv.y>0. && duv.y<1.) ? texture2D(uDepth, duv).r : 1.;
          vec3 wc = mix(vec3(0.2,0.8,0.74), vec3(0.04,0.45,0.56), smoothstep(0.,0.2,dep));
          wc = mix(wc, vec3(0.02,0.13,0.25), smoothstep(0.18,0.75,dep));
          float foam = smoothstep(0.05,0.0,dep) * (0.55+0.45*sin(uTime*1.7 + vWP.x*0.45 + vWP.z*0.13)) + smoothstep(0.02,0.,dep);
          foam = clamp(foam, 0., 1.);
          diffuseColor.rgb = mix(wc, vec3(1.), foam*0.8);
          diffuseColor.a = clamp(mix(0.5, 0.97, smoothstep(0.,0.22,dep)) + foam*0.4, 0., 1.);`)
        .replace('#include <normal_fragment_maps>', `
          vec2 wuv = vWP.xz*0.02;
          vec3 n1 = texture2D(normalMap, wuv + vec2(uTime*0.013, uTime*0.009)).xyz*2.-1.;
          vec3 n2 = texture2D(normalMap, wuv*2.4 - vec2(uTime*0.018, -uTime*0.011)).xyz*2.-1.;
          vec3 mapN = normalize(vec3((n1.xy+n2.xy)*normalScale, 1.));
          normal = normalize(tbn * mapN);`);
    };
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(8700, 7000), om); ocean.rotation.x = -Math.PI / 2; ocean.position.set(150, WATER_Y, 0); // wraps the whole peninsula ocean.renderOrder = 2; ocean.receiveShadow = true; scene.add(ocean);
    world.oceanMat = om;
  }
  makeWater('0.05,0.09,0.05', '0.12,0.18,0.1', SWAMP_X, -4200);

  // ---- buildings ----
  const B = []; // {x,z,w,d,h,color,style,seed,acc}
  const reserved = [];
  const roofs = []; const neon = []; const containers = []; const antennas = [];
  const pastel = () => new THREE.Color(PASTELS[Math.floor(rng() * PASTELS.length)]);
  const overlapsReserved = (x0, z0, x1, z1) => reserved.some(r => x0 < r[2] + 2 && x1 > r[0] - 2 && z0 < r[3] + 2 && z1 > r[1] - 2);
  function addB(x0, z0, x1, z1, h, color, style, acc = Math.floor(rng() * 5)) {
    const b = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, h, color, style, seed: rng() * 100, acc };
    B.push(b); b.box = col.add(x0, z0, x1, z1, h, 'bld'); return b;
  }

  // POIs first (reserve space)
  const SIGN_FONT = { mall: 'Bungee', store: 'Monoton', respray: 'Bungee', clothes: 'Pacifico', hospital: 'Bungee', police: 'Bungee', garage: 'Bungee', safe: 'Pacifico' };
  const POI_DEFS = [
    { type: 'store', name: 'Kwik Stop', bi: 13, bj: 7, sign: 'KWIK STOP', c: '#29e7ff' },
    { type: 'store', name: 'Kwik Stop', bi: 4, bj: 10, sign: 'KWIK STOP', c: '#29e7ff' },
    { type: 'store', name: 'Kwik Stop', bi: 11, bj: 12, sign: 'KWIK STOP', c: '#29e7ff' },
    { type: 'store', name: 'Kwik Stop', bi: 7, bj: 2, sign: 'KWIK STOP', c: '#29e7ff' },
    { type: 'respray', name: 'Spray Bros', bi: 2, bj: 8, sign: 'SPRAY BROS', c: '#ff7a1a' },
    { type: 'respray', name: 'Spray Bros', bi: 12, bj: 14, sign: 'SPRAY BROS', c: '#ff7a1a' },
    { type: 'clothes', name: 'Thread Haus', bi: 14, bj: 3, sign: 'Thread Haus', c: '#ff2a8a' },
    { type: 'clothes', name: 'Thread Haus', bi: 5, bj: 13, sign: 'Thread Haus', c: '#ff2a8a' },
    { type: 'hospital', name: 'Solana General', bi: 9, bj: 11, sign: 'SOLANA GENERAL', c: '#ffffff' },
    { type: 'police', name: 'Solana PD', bi: 6, bj: 12, sign: 'SOLANA PD', c: '#4d8bff' },
    { type: 'garage', name: 'Docks Garage', bi: 1, bj: 4, sign: 'DOCKS GARAGE', c: '#3dff9e' },
    { type: 'safe', name: "Rafa's Place", bi: 12, bj: 9, sign: 'Casa Rafa', c: '#ffcf5a' },
    { type: 'mall', name: 'Galleria Solana', bi: 9, bj: 13, sign: 'GALLERIA SOLANA', c: '#ff4f8b' },
    { type: 'safe', name: "Frida's Place", bi: 4, bj: 4, sign: 'Casa Frida', c: '#ffcf5a' },
  ];
  for (const p of POI_DEFS) {
    const x0 = roadCoord(p.bi) + 10, z0 = roadCoord(p.bj) + 10;
    const big = p.type === 'hospital' || p.type === 'police', mall = p.type === 'mall';
    const w = mall ? 58 : big ? 30 : p.type === 'respray' || p.type === 'garage' ? 24 : 16, dz = mall ? 56 : big ? 34 : 16;
    const h = mall ? 17 : p.type === 'hospital' ? 34 : p.type === 'police' ? 14 : p.type === 'safe' ? 18 : p.type === 'respray' || p.type === 'garage' ? 9 : 6;
    reserved.push([x0, z0 + 4, x0 + w, z0 + 4 + dz]);
    const style = p.type === 'respray' || p.type === 'garage' ? 3 : p.type === 'hospital' || p.type === 'mall' ? 1 : 0;
    const color = new THREE.Color(p.type === 'store' ? 0xf4f4f0 : p.type === 'police' ? 0x8a97ad : p.type === 'hospital' ? 0xdfe8ee : p.type === 'clothes' ? 0xf6b6c8 : p.type === 'safe' ? 0xfcd5a5 : 0x8a8f94);
    const pb = addB(x0, z0 + 4, x0 + w, z0 + 4 + dz, h, color, style, 1);
    const door = new THREE.Vector3(x0 - 3, 0, z0 + 4 + dz / 2);
    world.pois.push({ ...p, pos: door, face: new THREE.Vector3(x0, h - 1.6, z0 + 4 + dz / 2), h, b: pb });
    // sign
    const tex = neonSignTexture(p.sign, p.c, SIGN_FONT[p.type]);
    const sm = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, fog: true });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(dz * 0.9, 14), Math.min(dz * 0.9, 14) / 4), sm);
    sign.position.set(x0 - 0.15, Math.min(h - 1.2, 5.2), z0 + 4 + dz / 2); sign.rotation.y = -Math.PI / 2; scene.add(sign);
    world.signs.push(sm);
  }

  const HOTELS = ['Hotel Solana', 'Flamingo', 'The Coral', 'Palmira', 'Casa Blanca', 'Neon Tide', 'Starlite', 'Marisol', 'La Perla', 'Seashell', 'Tropicana Rosa', 'El Dorado', 'Moonglow', 'Bahia'];
  let hotelIdx = 0;

  for (let bj = 0; bj < 16; bj++) for (let bi = 0; bi < 16; bi++) {
    const d = districtOf(bi, bj);
    const x0 = roadCoord(bi) + 10, x1 = roadCoord(bi + 1) - 10, z0 = roadCoord(bj) + 10, z1 = roadCoord(bj + 1) - 10;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    if (d === D.PARK) {
      continue;
    }
    if (d === D.DECO) {
      // two rows of parcels along z
      for (const side of [0, 1]) {
        let z = z0;
        while (z < z1 - 8) {
          const len = Math.min(R(14, 24), z1 - z); const pz0 = z, pz1 = z + len - R(1.5, 3);
          z += len;
          const px0 = side ? cx + 1 : x0, px1 = side ? x1 : cx - 1;
          if (overlapsReserved(px0, pz0, px1, pz1)) continue;
          const floors = Math.floor(R(2, 7)); const h = floors * 3.6 + 1.8;
          const b = addB(px0, pz0, px1, pz1, h, pastel(), 0);
          // neon trims on street-facing face
          const faceX = side ? px1 + 0.12 : px0 - 0.12;
          const nc = NEON[Math.floor(rng() * NEON.length)];
          neon.push({ x: faceX, y: h - 0.5, z: (pz0 + pz1) / 2, sx: 0.18, sy: 0.18, sz: pz1 - pz0, c: nc });
          if (rng() < 0.6) { neon.push({ x: faceX, y: h / 2 + 1, z: pz0 + 0.2, sx: 0.18, sy: h - 2, sz: 0.18, c: nc }); neon.push({ x: faceX, y: h / 2 + 1, z: pz1 - 0.2, sx: 0.18, sy: h - 2, sz: 0.18, c: nc }); }
          if (side === 1 && bi === 15 && rng() < 0.75) {
            const name = HOTELS[hotelIdx++ % HOTELS.length];
            const tex = neonSignTexture(name, '#' + new THREE.Color(nc).getHexString(), 'Pacifico');
            const sm = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false });
            const wdt = Math.min(pz1 - pz0 - 1, 12);
            const sign = new THREE.Mesh(new THREE.PlaneGeometry(wdt, wdt / 4), sm);
            sign.position.set(px1 + 0.25, Math.min(h - 2.4, 9), (pz0 + pz1) / 2); sign.rotation.y = Math.PI / 2; scene.add(sign); world.signs.push(sm);
          }
        }
      }
      continue;
    }
    if (d === D.DOWNTOWN) {
      const centerDist = Math.hypot(bi - 7.5, bj - 7) / 5;
      const n = rng() < 0.5 ? 1 : 2;
      for (let k = 0; k < n; k++) {
        const w = n === 1 ? R(32, 46) : R(22, 30), dz = n === 1 ? R(32, 46) : R(24, 50);
        const px = n === 1 ? cx + R(-8, 8) : (k === 0 ? x0 + 2 + w / 2 : x1 - 2 - w / 2), pz = cz + R(-8, 8);
        const bx0 = clamp(px - w / 2, x0, x1), bx1 = clamp(px + w / 2, x0, x1), bz0 = clamp(pz - dz / 2, z0, z1), bz1 = clamp(pz + dz / 2, z0, z1);
        if (overlapsReserved(bx0, bz0, bx1, bz1)) continue;
        const h = Math.round((R(50, 120) + (1 - clamp(centerDist, 0, 1)) * R(40, 130)) / 3.8) * 3.8;
        const tints = [0x6fb7d6, 0x9ad1d4, 0xc9b59a, 0xb8c4cc, 0x7fa8c9, 0xe0c0a8];
        const b = addB(bx0, bz0, bx1, bz1, h, new THREE.Color(tints[Math.floor(rng() * tints.length)]), 1);
        if (h > 110) antennas.push([b.x, h, b.z]);
        // podium / setback crown
        if (rng() < 0.5) { const cw = (bx1 - bx0) * 0.6, cd = (bz1 - bz0) * 0.6; B.push({ x: b.x, z: b.z, w: cw, d: cd, h: h + R(8, 20), color: b.color, style: 1, seed: rng() * 100, acc: 1 }); }
      }
      continue;
    }
    if (d === D.PORT) {
      for (const [a0, a1] of [[z0, cz - 2], [cz + 2, z1]]) {
        if (overlapsReserved(x0 + 2, a0, x1 - 2, a1)) continue;
        if (rng() < 0.75) addB(x0 + R(0, 6), a0, x1 - R(0, 6), a1, R(9, 15), new THREE.Color([0x8c9399, 0x6f8fa6, 0xa77b62, 0xc2c2b8][Math.floor(rng() * 4)]), 3);
        else for (let k = 0; k < 8; k++) {
          const ccx = x0 + 8 + (k % 4) * 14, ccz = a0 + 6 + Math.floor(k / 4) * 6, hh = Math.floor(R(1, 4)) * 2.6;
          containers.push([ccx, ccz, hh]); col.add(ccx - 6, ccz - 1.25, ccx + 6, ccz + 1.25, hh, 'cont');
        }
      }
      continue;
    }
    if (d === D.RESIDENTIAL) {
      for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) {
        if (rng() < 0.12) continue;
        const w = R(10, 14), dz = R(10, 14);
        const px = x0 + 4 + a * 22 + w / 2 + R(-1, 1), pz = z0 + 4 + c * 22 + dz / 2 + R(-1, 1);
        if (overlapsReserved(px - w / 2, pz - dz / 2, px + w / 2, pz + dz / 2)) continue;
        const h = rng() < 0.3 ? 6.6 : 3.6;
        const b = addB(px - w / 2, pz - dz / 2, px + w / 2, pz + dz / 2, h, pastel(), 2);
        roofs.push({ x: px, z: pz, w: w + 0.8, d: dz + 0.8, y: h, c: rng() < 0.6 ? 0xb8573a : 0x5a5f66, rot: rng() < 0.5 });
        col.boxes[col.boxes.length - 1].h = h + 3;
      }
      continue;
    }
    // MIDTOWN
    for (let a = 0; a < 2; a++) for (let c = 0; c < 3; c++) {
      if (rng() < 0.1) continue;
      const px0 = x0 + a * 36 + R(0, 3), px1 = px0 + R(26, 33), pz0 = z0 + c * 24 + R(0, 2), pz1 = pz0 + R(16, 21);
      if (overlapsReserved(px0, pz0, px1, pz1)) continue;
      const glass = rng() < 0.25;
      const h = glass ? Math.round(R(20, 48) / 3.8) * 3.8 : Math.floor(R(2, 9)) * 3.6 + 1.8;
      addB(px0, pz0, Math.min(px1, x1), Math.min(pz1, z1), h, glass ? new THREE.Color(0x9ad1d4) : pastel(), glass ? 1 : 0);
    }
  }


  // ---- Palmira Keys: island district ----
  {
    const I = ISLANDS[0];
    const tower = addB(I.x - 18, I.z - 14, I.x + 18, I.z + 14, 64.6, new THREE.Color(0x9ad1d4), 1); antennas.push([tower.x, tower.h, tower.z]);
    const okSpot = (x, z, w, d) => { const e = Math.hypot((x - I.x) / I.rx, (z - I.z) / I.rz); if (e > 0.78 || (e > 0.52 && e < 0.72)) return false; if (Math.abs(z) < 14 && x < I.x) return false; if (Math.abs(x - 1255) < 12 && z > 30) return false; if (Math.abs(x - I.x) < 30 && Math.abs(z - I.z) < 26) return false; return !col.near(x, z, 16).some(b => x - w / 2 < b.maxx + 3 && x + w / 2 > b.minx - 3 && z - d / 2 < b.maxz + 3 && z + d / 2 > b.minz - 3); };
    for (let k = 0; k < 140; k++) {
      const a = rng() * Math.PI * 2, e = rng() < 0.5 ? R(0.3, 0.5) : R(0.72, 0.78); const x = I.x + Math.cos(a) * I.rx * e, z = I.z + Math.sin(a) * I.rz * e; const w = R(11, 15), d = R(11, 15);
      if (!okSpot(x, z, w, d)) continue;
      const h = rng() < 0.5 ? 6.6 : 3.6; addB(x - w / 2, z - d / 2, x + w / 2, z + d / 2, h, pastel(), 2);
      roofs.push({ x, z, w: w + 0.8, d: d + 0.8, y: h, c: rng() < 0.7 ? 0xc0603e : 0xf2f2ee, rot: rng() < 0.5 }); col.boxes[col.boxes.length - 1].h = h + 3;
    }
    // Isla Dorado mansion (walls with south gate)
    const M = ISLANDS[1];
    addB(M.x - 24, M.z + 2, M.x + 24, M.z + 30, 10.5, new THREE.Color(0xf6f4ee), 0, 4);
    addB(M.x - 14, M.z + 8, M.x + 14, M.z + 26, 17.7, new THREE.Color(0xf6f4ee), 0, 4);
    const wx0 = M.x - 58, wx1 = M.x + 58, wz0 = M.z - 42, wz1 = M.z + 50, wc = new THREE.Color(0xe9e2d4);
    addB(wx0, wz0, M.x - 7, wz0 + 1, 3, wc, 4); addB(M.x + 7, wz0, wx1, wz0 + 1, 3, wc, 4);
    addB(wx0, wz1 - 1, wx1, wz1, 3, wc, 4); addB(wx0, wz0, wx0 + 1, wz1, 3, wc, 4); addB(wx1 - 1, wz0, wx1, wz1, 3, wc, 4);
    world.mansion = { x: M.x, z: M.z, gate: { x: M.x, z: wz0 - 4 }, door: { x: M.x, z: M.z }, ledger: new THREE.Vector3(M.x + 30, 0, M.z + 16) };
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(22, 9), new THREE.MeshStandardMaterial({ color: 0x3fd2e6, roughness: 0.05, metalness: 0.1, emissive: 0x0a4a55, emissiveIntensity: 0.6 }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(M.x, 0.06, M.z - 16); scene.add(pool);
    const deckM = new THREE.Mesh(new THREE.PlaneGeometry(30, 15), new THREE.MeshStandardMaterial({ color: 0xe8dcc6, roughness: 0.8 })); deckM.rotation.x = -Math.PI / 2; deckM.position.set(M.x, 0.04, M.z - 16); scene.add(deckM);
    // Static's trailer, Grassmarsh edge
    addB(-772, 372, -760, 376, 3.2, new THREE.Color(0xdcd6c4), 3, 1);
    world.trailer = { x: -756, z: 374 };
    world.marina = { x: 1400, z: 0 };
    // villas on the outer islands
    for (let ii = 3; ii < ISLANDS.length; ii++) { const J = ISLANDS[ii]; for (let k = 0; k < 40; k++) { const a = rng() * 6.283, e = R(0.35, 0.72); const x = J.x + Math.cos(a) * J.rx * e, z = J.z + Math.sin(a) * J.rz * e, w = R(10, 14), d = R(10, 14); if (Math.hypot(x - J.x + 30, z - J.z) < 22 || Math.hypot(x - J.x, z - J.z) < 12) continue; if (col.near(x, z, 16).some(b => x - w / 2 < b.maxx + 3 && x + w / 2 > b.minx - 3 && z - d / 2 < b.maxz + 3 && z + d / 2 > b.minz - 3)) continue; const h = rng() < 0.5 ? 6.6 : 3.6; addB(x - w / 2, z - d / 2, x + w / 2, z + d / 2, h, pastel(), 2); roofs.push({ x, z, w: w + 0.8, d: d + 0.8, y: h, c: rng() < 0.7 ? 0xc0603e : 0xf2f2ee, rot: rng() < 0.5 }); col.boxes[col.boxes.length - 1].h = h + 3; } }
  }

  // build instanced building mesh
  const bgeo = new THREE.BoxGeometry(1, 1, 1); bgeo.translate(0, 0.5, 0);
  const ib = new THREE.InstancedBufferGeometry(); ib.index = bgeo.index; for (const k in bgeo.attributes) ib.setAttribute(k, bgeo.attributes[k]);
  const aColor = new Float32Array(B.length * 3), aData = new Float32Array(B.length * 4);
  B.forEach((b, i) => { aColor.set([b.color.r, b.color.g, b.color.b], i * 3); aData.set([b.style, b.seed, b.h, b.acc], i * 4); });
  bgeo.setAttribute('aColor', new THREE.InstancedBufferAttribute(aColor, 3));
  bgeo.setAttribute('aData', new THREE.InstancedBufferAttribute(aData, 4));
  const bmat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
  bmat.onBeforeCompile = sh => {
    sh.uniforms.uNight = shared.uNight; sh.uniforms.uTime = shared.uTime; sh.uniforms.uCut = shared.uCut; sh.uniforms.uCutH = shared.uCutH;
    sh.vertexShader = 'attribute vec3 aColor; attribute vec4 aData; varying vec3 vWP; varying vec3 vON; varying vec3 vCol; varying vec4 vData;\n' + sh.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n vON = normal; vCol = aColor; vData = aData;')
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
        vec4 wq = vec4(transformed,1.);
        #ifdef USE_INSTANCING
          wq = instanceMatrix * wq;
        #endif
        vWP = (modelMatrix*wq).xyz;`);
    sh.fragmentShader = 'uniform float uNight, uTime; uniform vec4 uCut[2]; uniform vec2 uCutH; varying vec3 vWP; varying vec3 vON; varying vec3 vCol; varying vec4 vData;\n' + NOISE_GLSL + `
      float ih(vec2 p, float s){ ivec2 i = ivec2(floor(p)) + ivec2(32768); uvec2 q = uvec2(i); uint n = q.x * 1597334677u ^ q.y * 3812015801u ^ uint(s*1000.) * 2654435761u; n ^= n >> 15u; n *= 2246822519u; n ^= n >> 13u; n *= 3266489917u; n ^= n >> 16u; return float(n & 16777215u) / 16777216.; }
    vec3 accent(float a){ if(a<0.5) return vec3(0.95,0.35,0.55); if(a<1.5) return vec3(0.2,0.75,0.8); if(a<2.5) return vec3(1.,0.85,0.55); if(a<3.5) return vec3(0.55,0.4,0.85); return vec3(1.,1.,1.); }
    ` + sh.fragmentShader
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        // open interiors: the ground floor of an entered shop or house is drawn by its interior shell instead
        for (int k = 0; k < 2; k++) { vec4 cb = uCut[k]; float chh = k == 0 ? uCutH.x : uCutH.y;
          if (vWP.y < chh && vWP.x > cb.x - 0.06 && vWP.x < cb.z + 0.06 && vWP.z > cb.y - 0.06 && vWP.z < cb.w + 0.06) discard; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float style = vData.x, seed = vData.y, H = vData.z, acc = vData.w;
        vec3 wall = vCol, bc = wall; float bR = 0.85, bM = 0.0; vec3 bE = vec3(0.);
        if (vON.y > 0.5) { bc = vec3(0.34,0.33,0.31)*(0.8+0.25*h12(floor(vWP.xz*2.))); bR = 0.95; }
        else if (vON.y < -0.5) { bc = vec3(0.2); }
        else {
          float u = abs(vON.x)>0.5 ? vWP.z : vWP.x; float v = vWP.y;
          float nz = fbm(vec2(u,v)*0.5);
          vec2 cs = style < 0.5 ? vec2(3.0,3.6) : style < 1.5 ? vec2(1.6,3.8) : style < 2.5 ? vec2(4.2,3.2) : vec2(4.,30.);
          vec2 c = vec2(u, v - (style < 0.5 ? 0.6 : 0.)) / cs; vec2 f = fract(c); vec2 wid = floor(c);
          vec2 fw = fwidth(c) * 1.2 + 1e-4;
          float far = smoothstep(0.12, 0.45, max(fw.x, fw.y));
          #define BOX(lo,hi,x,w) (smoothstep(lo-w,lo+w,x)*(1.-smoothstep(hi-w,hi+w,x)))
          float wm = 0.; float kind = 0.; vec3 base = wall*(0.92+0.1*nz);
          if (style > 3.5) { base = wall*(0.88+0.14*nz); wm = 0.; }
          else if (style < 0.5) {
            bool groundF = v < 4.2;
            wm = BOX(0.22,0.78,f.x,fw.x) * BOX(0.24,0.8,f.y,fw.y) * step(v, H-1.8) * (groundF ? 0. : 1.);
            wm = mix(wm, 0.3*step(v,H-1.8)*(groundF?0.:1.), far);
            if (!groundF && v < H-1.8) base *= 1. - 0.18*BOX(0.86,1.0,f.y,fw.y)*(1.-far);
            if (v > H-1.5) base = mix(wall, accent(acc), 0.8);
            if (groundF) { float g = fract(u/6.); float gm = BOX(0.08,0.92,g,fwidth(u/6.)) * BOX(0.35,3.4,v,0.02); if (gm > 0.01) { wm = gm; kind = 1.; wid = vec2(floor(u/6.), -1.); } else base *= 0.85; }
          } else if (style < 1.5) {
            float glass = BOX(0.06,1.0,f.x,fw.x) * BOX(0.22,1.0,f.y,fw.y);
            glass = mix(glass, 0.72, far);
            base = mix(wall*0.32, wall*0.25+0.03, step(f.y,0.22));
            base = mix(base, wall*0.3, far);
            wm = glass; kind = 2.; wid = floor(vec2(u/3.2, v/3.8));
            bR = 0.4; bM = 0.6;
          } else if (style < 2.5) {
            wm = BOX(0.32,0.68,f.x,fw.x) * BOX(0.3,0.78,f.y,fw.y); wm = mix(wm, 0.13, far);
          } else {
            base = wall*(0.82+0.16*sin(u*7.5)*(1.-far)) * (0.85+0.2*nz);
            wm = (v > H-3. && v < H-1.4) ? BOX(0.15,0.85,f.x,fw.x) : 0.; wid = vec2(floor(c.x), 3.);
            if (fract(u/14.) < 0.32 && v < 5.) base = vec3(0.42,0.43,0.44)*(0.9+0.1*step(0.5,fract(v*2.5)));
          }
          float r = ih(wid, seed);
          float lit = step(1.0 - 0.36*uNight, r) * uNight;
          vec3 gcol = kind > 1.5 ? mix(vec3(0.03,0.07,0.1), wall*0.35, 0.35) : kind > 0.5 ? vec3(0.16,0.13,0.1) : vec3(0.07,0.1,0.13);
          vec3 warm = mix(vec3(1.,0.72,0.42), vec3(0.85,0.9,1.), step(0.75, ih(wid+vec2(17.,3.), seed)));
          vec3 em = warm * lit * (0.25 + 0.9*ih(wid+vec2(5.,29.), seed)) * (kind>1.5 ? 0.45 : kind>0.5 ? 0.9 : 0.9);
          bc = mix(base, gcol, wm);
          bR = mix(bR, kind > 1.5 ? 0.05 : 0.1, wm); bM = mix(bM, kind > 1.5 ? 0.95 : 0.7, wm);
          bE = em * wm;
          bc *= 0.62 + 0.38*smoothstep(0., 3., v);
        }
        diffuseColor.rgb = bc;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = bR;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = bM;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += bE;');
  };
  const bmesh = new THREE.InstancedMesh(bgeo, bmat, B.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  B.forEach((b, i) => { m4.compose(v3.set(b.x, 0, b.z), q.identity(), s3.set(b.w, b.h, b.d)); bmesh.setMatrixAt(i, m4); });
  bmesh.castShadow = true; bmesh.receiveShadow = true; bmesh.frustumCulled = false; scene.add(bmesh);
  world.buildings = B; world.bmesh = bmesh; B.forEach((b, i) => { b.i = i; });

  // house roofs (prisms)
  const rshape = new THREE.Shape(); rshape.moveTo(-0.5, 0); rshape.lineTo(0.5, 0); rshape.lineTo(0, 0.38); rshape.lineTo(-0.5, 0);
  const rgeo = new THREE.ExtrudeGeometry(rshape, { depth: 1, bevelEnabled: false }); rgeo.translate(0, 0, -0.5);
  const rmesh = new THREE.InstancedMesh(rgeo, new THREE.MeshStandardMaterial({ roughness: 0.8 }), roofs.length);
  roofs.forEach((r, i) => { m4.compose(v3.set(r.x, r.y, r.z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r.rot ? Math.PI / 2 : 0), s3.set(r.rot ? r.d : r.w, Math.min(r.w, r.d) * 0.9, r.rot ? r.w : r.d)); rmesh.setMatrixAt(i, m4); rmesh.setColorAt(i, new THREE.Color(r.c)); });
  rmesh.castShadow = rmesh.receiveShadow = true; scene.add(rmesh);

  // neon tubes
  const nmat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const nmesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), nmat, neon.length);
  neon.forEach((n, i) => { m4.compose(v3.set(n.x, n.y, n.z), q.identity(), s3.set(n.sx, n.sy, n.sz)); nmesh.setMatrixAt(i, m4); nmesh.setColorAt(i, new THREE.Color(n.c)); });
  scene.add(nmesh); world.neonMat = nmat;

  // containers
  const cmesh = new THREE.InstancedMesh(new THREE.BoxGeometry(12, 2.6, 2.5), new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.3 }), containers.reduce((a, c) => a + Math.round(c[2] / 2.6), 0));
  let ci = 0; const ccols = [0xc0392b, 0x2471a3, 0x1e8449, 0xd68910, 0x7d3c98, 0xe6e6e6];
  for (const c of containers) for (let k = 0; k < Math.round(c[2] / 2.6); k++) { m4.compose(v3.set(c[0], 1.3 + k * 2.6, c[1]), q.identity(), s3.set(1, 1, 1)); cmesh.setMatrixAt(ci, m4); cmesh.setColorAt(ci++, new THREE.Color(ccols[Math.floor(rng() * ccols.length)])); }
  cmesh.castShadow = cmesh.receiveShadow = true; scene.add(cmesh);

  // antenna lights
  const amat = new THREE.MeshBasicMaterial({ color: 0xff2020, toneMapped: false });
  const amesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.8, 8, 6), amat, Math.max(1, antennas.length * 1));
  antennas.forEach((a, i) => { m4.compose(v3.set(a[0], a[1] + 22, a[2]), q.identity(), s3.set(1, 1, 1)); amesh.setMatrixAt(i, m4); });
  scene.add(amesh); world.antennaMat = amat;
  const mastMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.25, 0.5, 22, 6), new THREE.MeshStandardMaterial({ color: 0x777777, metalness: 0.8, roughness: 0.4 }), Math.max(1, antennas.length));
  antennas.forEach((a, i) => { m4.compose(v3.set(a[0], a[1] + 11, a[2]), q.identity(), s3.set(1, 1, 1)); mastMesh.setMatrixAt(i, m4); });
  scene.add(mastMesh);

  // ---- palm trees ----
  const palms = [];
  const addPalm = (x, z) => { if (col.near(x, z, 2).some(b => x > b.minx - 1.5 && x < b.maxx + 1.5 && z > b.minz - 1.5 && z < b.maxz + 1.5)) return; palms.push([x, z]); };
  for (let z = CITY_MIN - 40; z < CITY_MAX + 40; z += 13) { addPalm(roadCoord(16) + 8.5, z + R(-1, 1)); addPalm(roadCoord(16) - 8.5, z + 6 + R(-1, 1)); addPalm(758 + R(-3, 3), z + R(-4, 4)); if (rng() < 0.35) addPalm(R(770, 825), z + R(-6, 6)); }
  for (let i = 0; i < N; i++) for (let k = 0; k < N - 1; k++) {
    const roadPalms = i % 3 === 1 || i >= 13;
    if (!roadPalms) continue;
    for (let t = 16; t < S - 15; t += 18) { addPalm(roadCoord(i) + 8.5, roadCoord(k) + t); addPalm(roadCoord(i) - 8.5, roadCoord(k) + t + 9); }
  }
  for (let bj = 0; bj < 16; bj++) for (let bi = 0; bi < 16; bi++) {
    const d = districtOf(bi, bj); const x0 = roadCoord(bi) + 12, z0 = roadCoord(bj) + 12;
    const cnt = d === D.PARK ? 26 : d === D.RESIDENTIAL ? 6 : d === D.DOWNTOWN ? 4 : d === D.DECO ? 2 : 0;
    for (let k = 0; k < cnt; k++) addPalm(x0 + R(0, 66), z0 + R(0, 66));
  }

  for (let k = 0; k < 480; k++) { const i = Math.min(ISLANDS.length - 1, Math.floor(rng() * rng() * ISLANDS.length * 1.4)), I = ISLANDS[i]; const a = rng() * 6.283, e = Math.sqrt(rng()) * 0.84; addPalm(I.x + Math.cos(a) * I.rx * e, I.z + Math.sin(a) * I.rz * e); }
  for (let k = 0; k < 220; k++) addPalm(R(CITY_MIN - 60, CITY_MAX + 10), rng() < 0.5 ? R(CITY_MIN - 200, CITY_MIN - 20) : R(CITY_MAX + 20, CITY_MAX + 200));

  // trunk geometry
  const trunk = new THREE.CylinderGeometry(0.17, 0.3, 9, 7, 12, true); trunk.translate(0, 4.5, 0);
  const tp = trunk.attributes.position; const LEAN = 1.4;
  for (let i = 0; i < tp.count; i++) { const y = tp.getY(i), t = y / 9; tp.setX(i, tp.getX(i) + LEAN * t * t); }
  trunk.computeVertexNormals();
  const barkTex = canvasTex(64, 256, (g, w, h) => { g.fillStyle = '#7a6448'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 6) { g.fillStyle = `rgba(40,28,18,${0.35 + Math.random() * 0.3})`; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(200,180,150,0.15)'; g.fillRect(0, y + 3, w, 1); } }, true);
  barkTex.repeat.set(1, 3);
  const frondTex = canvasTex(128, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#3d5a1c'; g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, 0); g.stroke();
    for (let y = 8; y < h - 4; y += 7) { const len = (w / 2 - 4) * Math.sin((y / h) * Math.PI) * 0.95 + 8; const gcol = `hsl(${95 + Math.random() * 25},${45 + Math.random() * 20}%,${22 + Math.random() * 14}%)`; g.strokeStyle = gcol; g.lineWidth = 4;
      g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 - len * 0.5, y + 6, w / 2 - len, y + 22); g.stroke(); g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 + len * 0.5, y + 6, w / 2 + len, y + 22); g.stroke(); }
  });
  const fronds = [];
  for (let k = 0; k < 11; k++) {
    const segs = 7, L = 4.4, W = 1.7, pos = [], uv = [], idx = [];
    const droop = 1.6 + Math.random() * 1.2, lift = 0.6 + Math.random() * 0.6;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs, x = u * L, y = Math.sin(u * Math.PI * 0.55) * lift - u * u * droop, wv = W * (1 - u * 0.75);
      pos.push(x, y, -wv / 2, x, y + 0.08, wv / 2); uv.push(0, u, 1, u);
      if (i < segs) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    g.rotateZ(0.1 - Math.random() * 0.25); g.rotateY(k / 11 * Math.PI * 2 + Math.random() * 0.3); g.translate(LEAN, 9, 0); g.computeVertexNormals(); fronds.push(g);
  }
  const frondGeo = mergeGeometries(fronds);
  const frondMat = new THREE.MeshStandardMaterial({ map: frondTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 });
  frondMat.onBeforeCompile = sh => {
    sh.uniforms.uTime = shared.uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float ph = 0.;
      #ifdef USE_INSTANCING
        ph = instanceMatrix[3].x*0.13 + instanceMatrix[3].z*0.07;
      #endif
      float sw = smoothstep(8.5, 12., position.y + length(position.xz)*0.6);
      transformed.x += sin(uTime*1.6+ph)*0.22*sw; transformed.y += sin(uTime*2.3+ph*1.3+position.x)*0.12*sw;`);
  };
  const trunkMesh = new THREE.InstancedMesh(trunk, new THREE.MeshStandardMaterial({ map: barkTex, roughness: 0.95 }), palms.length);
  const frondMesh = new THREE.InstancedMesh(frondGeo, frondMat, palms.length);
  frondMesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: frondTex, alphaTest: 0.45 });
  palms.forEach(([x, z], i) => { const s = 0.8 + rng() * 0.5; m4.compose(v3.set(x, 0, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * Math.PI * 2), s3.set(s, s * (0.85 + rng() * 0.4), s)); trunkMesh.setMatrixAt(i, m4); frondMesh.setMatrixAt(i, m4); col.add(x - 0.35, z - 0.35, x + 0.35, z + 0.35, 9, 'palm'); });
  trunkMesh.castShadow = frondMesh.castShadow = true; frondMesh.receiveShadow = true;
  trunkMesh.frustumCulled = frondMesh.frustumCulled = false;
  scene.add(trunkMesh, frondMesh);

  // ---- swamp mangroves / reeds ----
  const mg = new THREE.IcosahedronGeometry(1, 1); const mangroves = [];
  for (let k = 0; k < 500; k++) mangroves.push([R(-1400, SWAMP_X + 10), R(-1200, 1200), R(3, 9)]);
  const mmesh = new THREE.InstancedMesh(mg, new THREE.MeshStandardMaterial({ color: 0x2c4a22, roughness: 1, flatShading: true }), mangroves.length);
  mangroves.forEach((m, i) => { m4.compose(v3.set(m[0], m[2] * 0.5, m[1]), q.identity(), s3.set(m[2] * 1.4, m[2] * 0.7, m[2] * 1.2)); mmesh.setMatrixAt(i, m4); });
  mmesh.castShadow = true; scene.add(mmesh);


  // ---- causeway, bridge and island roads ----
  {
    const roadTex = (vertical) => canvasTex(vertical ? 64 : 512, vertical ? 512 : 64, (g, w, h) => {
      g.fillStyle = '#1b1c1f'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 2500; k++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.06})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      g.fillStyle = '#d8a21a'; if (vertical) { g.fillRect(w / 2 - 3, 0, 2, h); g.fillRect(w / 2 + 1, 0, 2, h); } else { g.fillRect(0, h / 2 - 3, w, 2); g.fillRect(0, h / 2 + 1, w, 2); }
      g.fillStyle = '#cfcfcf'; if (vertical) { g.fillRect(5, 0, 2, h); g.fillRect(w - 7, 0, 2, h); } else { g.fillRect(0, 5, w, 2); g.fillRect(0, h - 7, w, 2); }
    }, true);
    const concrete = new THREE.MeshStandardMaterial({ color: 0xc9c4b8, roughness: 0.85 });
    const tH = roadTex(false); tH.repeat.set((CAUSEWAY.x1 - CAUSEWAY.x0) / 24, 1);
    const tV = roadTex(true); tV.repeat.set(1, (BRIDGE2.z1 - BRIDGE2.z0) / 24);
    const deckMat = (t) => [concrete, concrete, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), concrete, concrete, concrete];
    const L1 = CAUSEWAY.x1 - CAUSEWAY.x0;
    const d1 = new THREE.Mesh(new THREE.BoxGeometry(L1, 0.7, CAUSEWAY.half * 2), deckMat(tH)); d1.position.set((CAUSEWAY.x0 + CAUSEWAY.x1) / 2, -0.33, 0); d1.receiveShadow = true; scene.add(d1);
    const L2 = BRIDGE2.z1 - BRIDGE2.z0;
    const d2 = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE2.half * 2, 0.7, L2), deckMat(tV)); d2.position.set(BRIDGE2.x, -0.33, (BRIDGE2.z0 + BRIDGE2.z1) / 2); d2.receiveShadow = true; scene.add(d2);
    // rails + pillars + lamps
    const rails = [], pillars = [], dl = [];
    const rail = (x0, z0, x1, z1) => { rails.push([x0, z0, x1, z1]); col.add(Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1), 1.1, 'rail'); };
    rail(CAUSEWAY.x0 + 20, -CAUSEWAY.half - 0.4, CAUSEWAY.x1, -CAUSEWAY.half); rail(CAUSEWAY.x0 + 20, CAUSEWAY.half, CAUSEWAY.x1, CAUSEWAY.half + 0.4);
    rail(BRIDGE2.x - BRIDGE2.half - 0.4, BRIDGE2.z0, BRIDGE2.x - BRIDGE2.half, BRIDGE2.z1); rail(BRIDGE2.x + BRIDGE2.half, BRIDGE2.z0, BRIDGE2.x + BRIDGE2.half + 0.4, BRIDGE2.z1);
    for (let x = CAUSEWAY.x0 + 60; x < CAUSEWAY.x1; x += 30) { pillars.push([x, 0]); dl.push([x, CAUSEWAY.half - 0.4, 1], [x + 15, -CAUSEWAY.half + 0.4, -1]); }
    for (let z = BRIDGE2.z0 + 15; z < BRIDGE2.z1; z += 30) pillars.push([BRIDGE2.x, z]);
    const rm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), concrete, rails.length);
    rails.forEach(([x0, z0, x1, z1], i) => { m4.compose(v3.set((x0 + x1) / 2, 0.55, (z0 + z1) / 2), q.identity(), s3.set(Math.abs(x1 - x0), 1.1, Math.abs(z1 - z0))); rm.setMatrixAt(i, m4); });
    rm.castShadow = rm.receiveShadow = true; scene.add(rm);
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(5, 6, 3), concrete, pillars.length);
    pillars.forEach(([x, z], i) => { m4.compose(v3.set(x, -3.7, z), q.identity(), s3.set(1, 1, 1)); pm.setMatrixAt(i, m4); }); scene.add(pm);
    world.deckLamps = dl;
    // island roads (flat strips + ellipse ring)
    const asphalt = new THREE.MeshStandardMaterial({ color: 0x1d1e21, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -1 });
    const strip = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), asphalt); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, z); m.receiveShadow = true; scene.add(m); };
    const I = ISLANDS[0];
    strip((CAUSEWAY.x1 + 1140) / 2, 0, 1140 - CAUSEWAY.x1 + 2, 14); strip(1255, (80 + BRIDGE2.z0) / 2, 13, BRIDGE2.z0 - 80 + 2); strip(1255, (BRIDGE2.z1 + 300) / 2, 13, 300 - BRIDGE2.z1 + 2);
    strip(1398, 0, 30, 10);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.585, 0.665, 96), asphalt); ring.rotation.x = -Math.PI / 2; ring.scale.set(I.rx, I.rz, 1); ring.position.set(I.x, 0.03, I.z); ring.receiveShadow = true; scene.add(ring);
    // piers
    const wood = new THREE.MeshStandardMaterial({ color: 0x8a6d4e, roughness: 0.9 });
    for (const d of DECKS) if (d.pier) { const m = new THREE.Mesh(new THREE.BoxGeometry(d.x1 - d.x0, 0.5, d.z1 - d.z0), wood); m.position.set((d.x0 + d.x1) / 2, -0.1, (d.z0 + d.z1) / 2); m.castShadow = m.receiveShadow = true; scene.add(m); }
  }

  // ---- street lights ----
  const lamps = [];
  for (let i = 0; i < N; i++) for (let k = 0; k < N - 1; k++) for (let t = 15; t < S - 10; t += 30) {
    lamps.push([roadCoord(i) + 7.5, roadCoord(k) + t, -1, 0]); lamps.push([roadCoord(i) - 7.5, roadCoord(k) + t, 1, 0]);
    lamps.push([roadCoord(k) + t, roadCoord(i) + 7.5, 0, -1]); lamps.push([roadCoord(k) + t, roadCoord(i) - 7.5, 0, 1]);
  }
  const pole = new THREE.CylinderGeometry(0.07, 0.11, 7, 6); pole.translate(0, 3.5, 0);
  const arm = new THREE.BoxGeometry(1.6, 0.08, 0.08); arm.translate(0.8, 7, 0);
  const poleGeo = mergeGeometries([pole, arm]);
  const headGeo = new THREE.BoxGeometry(0.6, 0.12, 0.3); headGeo.translate(1.5, 6.92, 0);
  const poleMesh = new THREE.InstancedMesh(poleGeo, new THREE.MeshStandardMaterial({ color: 0x3a3d40, metalness: 0.6, roughness: 0.5 }), lamps.length);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false });
  const headMesh = new THREE.InstancedMesh(headGeo, lampMat, lamps.length);
  lamps.forEach(([x, z, dx, dz], i) => { const ang = Math.atan2(-dz, dx); m4.compose(v3.set(x, 0, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), ang), s3.set(1, 1, 1)); poleMesh.setMatrixAt(i, m4); headMesh.setMatrixAt(i, m4); });
  poleMesh.castShadow = true; poleMesh.frustumCulled = headMesh.frustumCulled = false; scene.add(poleMesh, headMesh);
  world.lampMat = lampMat;

  // ---- time of day ----
  const sunDir = new THREE.Vector3();
  let lastEnv = -99;
  world.sunDir = sunDir;
  world.setTime = (hours, playerPos) => {
    const th = (hours - 6.5) / 13 * Math.PI;
    sunDir.set(Math.cos(th), Math.sin(th) * 0.92, 0.32).normalize();
    const sunY = sunDir.y;
    const night = clamp((-sunY + 0.04) / 0.18, 0, 1);
    const dusk = clamp(1 - Math.abs(sunY - 0.08) / 0.22, 0, 1);
    shared.uNight.value = night; shared.uDusk.value = dusk;
    const cl = shared.uCloud.value, fl = shared.uFlash.value;
    su.sunPosition.value.copy(sunDir).multiplyScalar(1000);
    su.rayleigh.value = 1.4 + dusk * 2.2; su.turbidity.value = 5 + dusk * 5; su.mieDirectionalG.value = 0.8; su.uSkyGain.value = (0.62 - dusk * 0.12) * (1 - 0.5 * cl) + fl * 0.6;
    // light
    const day = 1 - night;
    const sunCol = new THREE.Color().setHSL(0.08 + 0.05 * (1 - dusk), 0.9 * dusk + 0.15, 0.6 + 0.3 * (1 - dusk));
    if (sunY > -0.02) { sun.color.copy(sunCol); sun.intensity = 4.2 * clamp(sunY * 4 + 0.15, 0, 1); sun.position.copy(sunDir).multiplyScalar(300); }
    else { sun.color.set(0x8fa8ff); sun.intensity = 0.35; sun.position.set(-0.4, 0.8, -0.3).normalize().multiplyScalar(300); }
    if (playerPos) { sun.position.add(playerPos); sun.target.position.copy(playerPos); }
    sun.intensity *= 1 - 0.78 * cl; sun.color.lerp(new THREE.Color(0xc8d0d8), cl * 0.7);
    hemi.intensity = 0.24 + 0.3 * day + cl * 0.15 * day + fl * 2.5; hemi.color.setHSL(0.58, 0.5, 0.75 * day + 0.2); hemi.groundColor.setHSL(0.08, 0.4, 0.3 * day + 0.08);
    const fogDay = new THREE.Color(0xbfd6e6), fogDusk = new THREE.Color(0xf0a878), fogNight = new THREE.Color(0x1a1830);
    scene.fog.color.copy(fogDay).lerp(fogDusk, dusk).lerp(fogNight, night);
    scene.fog.density = 0.00055 + dusk * 0.00035 + night * 0.0003 + cl * 0.0011 + shared.uWet.value * 0.0004;
    scene.fog.color.lerp(new THREE.Color(0x8c96a0).multiplyScalar(0.25 + 0.75 * day), cl * 0.75);
    starMat.opacity = night; moon.material.opacity = night;
    moon.position.set(-2500, 2200, -1800);
    cloudMat.uniforms.uSunCol.value.copy(sunCol).lerp(new THREE.Color(0xffffff), (1 - dusk) * day).multiplyScalar(day * 0.95 + 0.06);
    cloudMat.uniforms.uShade.value.set(0x8a7f99).lerp(new THREE.Color(0x2a2540), night).multiplyScalar(0.6 + 0.4 * day);
    // emissive props
    world.neonMat.color.setScalar(1.2 + night * 2.8);
    world.lampMat.color.setRGB(1, 0.85, 0.62).multiplyScalar(0.3 + night * 3.5);
    for (const s of world.signs) s.color.setScalar(0.9 + night * 2.2);
    if (Math.abs(hours - lastEnv) > 0.2) {
      lastEnv = hours;
      if (envRT) envRT.dispose();
      envRT = pmrem.fromScene(skyScene, 0, 1, 10000);
      scene.environment = envRT.texture;
      scene.environmentIntensity = world.envBase = 0.22 + 0.5 * day;
    }
    return { night, dusk };
  };
  world.update = (dt, t) => {
    shared.uTime.value = t;
    world.antennaMat.color.setRGB(Math.sin(t * 3) > 0.3 ? 3 : 0.15, 0, 0);
    wn.offset.set(0, 0);
  };

  // parking spots along curbs (for parked cars)
  for (let k = 0; k < 260; k++) {
    const vert = rng() < 0.5; const i = Math.floor(R(0, N)), seg = Math.floor(R(0, N - 1)); const t = R(16, S - 16); const side = rng() < 0.5 ? 1 : -1;
    const a = roadCoord(i) + side * 5, b = roadCoord(seg) + t;
    world.parkingSpots.push(vert ? { x: a, z: b, heading: side > 0 ? 0 : Math.PI } : { x: b, z: a, heading: side > 0 ? -Math.PI / 2 : Math.PI / 2 });
  }
  return world;
}
