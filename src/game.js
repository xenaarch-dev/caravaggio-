import { loadSave, storeSave, sanitize, SAVE_KEY } from './save.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { clamp, lerp, rand, pick, wrapAngle, roadCoord, districtName, BEACH_X, SEA_X, SWAMP_X, LANE } from './config.js';
import { buildWorld } from './world.js';
import { buildProps } from './props.js';
import { Vehicle, FX, registerCar, ASSET_FOR, REFLECT } from './vehicles.js';
import { Life } from './life.js';
import { Life2 } from './life2.js';
import { Interiors } from './interiors.js';
import { Voices, LINES } from './voices.js';
import { chunkInstances, cullChunks, lodCharacters, lodVehicles } from './perf.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { prepareCharacters, Character, registerPed, realKind } from './characters.js';
import { NPCs, roadPath, navPath, trimPath, lerpAngle } from './npc.js';
import { Weather } from './weather.js';
import { Director, Tutorial } from './story.js';
import { Animals } from './animals.js';
import { Activities } from './activities.js';
import { Quests } from './quests.js';
import { buildCityPlus } from './cityplus.js';
import { WATER_Y, waterDepth, onDeck, groundAt, heightAt, isWater } from './terrain.js';
import { shared } from './world.js';
import { Wanted, Profile } from './wanted.js';
import { HUD } from './hud.js';
import { Missions, Feed, makeMarker } from './missions.js';
import { Audio } from './audio.js';
import { Social, TRAIT_LABEL } from './social.js';
import { Empire } from './empire.js';
import { Progress } from './progress.js';
import { Agents } from './agents.js';
import { Dialogue } from './dialogue.js';
import { Convo } from './convo.js';
import { Daily } from './daily.js';
import { Hands } from './hands.js';
import { Storefronts } from './storefront.js';
import { Gamepad } from './gamepad.js';
import { StoryTracker, MAIN_STORY, CHAPTERS } from './chapter3.js';

const $ = id => document.getElementById(id);
let save = loadSave();

// ---------------- renderer ----------------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.15, 9500);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
// v5: ground-truth ambient occlusion (contact shadows under cars, in corners and doorways); off on Low
const gtao = new GTAOPass(scene, camera, innerWidth, innerHeight); gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.1 }); gtao.blendIntensity = 0.85; composer.addPass(gtao);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.5, 0.55, 0.9); composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uSat: { value: 1.12 }, uWasted: { value: 0 }, uSlow: { value: 0 }, uDusk: { value: 0 }, uSpeed: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime,uSat,uWasted,uSlow,uDusk,uSpeed; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 c = vUv-0.5; float r2 = dot(c,c);
      vec2 off = c*r2*0.006*(1.+uSlow*2.);
      vec3 col = vec3(texture2D(tDiffuse,vUv+off).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-off).b);
      // high-speed radial blur toward the vanishing point (strongest at the frame edges)
      if (uSpeed > 0.001) {
        vec3 acc = col; float wsum = 1.; float k = uSpeed * 0.06 * smoothstep(0.02, 0.25, r2);
        for (int i = 1; i <= 6; i++) { float t = float(i) / 6.; vec2 uv2 = vUv - c * k * t; acc += texture2D(tDiffuse, uv2).rgb * (1. - t * 0.5); wsum += 1. - t * 0.5; }
        col = acc / wsum;
      }
      float l = dot(col, vec3(0.299,0.587,0.114));
      col += mix(vec3(-0.01,0.015,0.035), vec3(0.04,0.015,-0.025), smoothstep(0.15,0.75,l)) * (0.8+uDusk*0.6);
      col = mix(vec3(l), col, uSat - uWasted*1.05 - uSlow*0.45);
      col = mix(col, col*col*(3.-2.*col), 0.32);
      col *= mix(vec3(1.), vec3(0.85,0.92,1.08), uSlow);
      col = mix(col, vec3(l)*vec3(1.05,0.95,0.95), uWasted*0.6);
      col *= 1. - r2*(0.55+uSlow*0.8+uWasted*0.6);
      col += (hash(vUv*1000.+uTime)-0.5)*0.012;
      gl_FragColor = vec4(col,1.);
    }`
});
composer.addPass(grade);
const smaa = new SMAAPass(innerWidth, innerHeight); composer.addPass(smaa); // edge anti-aliasing: no more jagged rooflines and poles

const QUALITY = {
  ultra: { pr: Math.min(devicePixelRatio, 1.5), shadow: 2048, traffic: 30, peds: 34, bloom: true, gtao: true },
  high: { pr: Math.min(devicePixelRatio, 1.25), shadow: 2048, traffic: 30, peds: 34, bloom: true },
  low: { pr: Math.min(devicePixelRatio, 1) * 0.75, shadow: 1024, traffic: 16, peds: 14, bloom: false },
};
let qName = save.quality || 'high';
let _dynT = 0, _dynN = 0, _dynDone = false; // one-time resolution calibration state
// Detect software WebGL (GPU acceleration off): drop to the lightest settings and tell the player how to fix it
const SOFT_GPU = (() => { try { const gl = renderer.getContext(); const e = gl.getExtension('WEBGL_debug_renderer_info'); const r = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; return /swiftshader|basic render|llvmpipe|software/i.test(r) ? r : null; } catch (e) { return null; } })();
if (SOFT_GPU) { QUALITY.low.pr = 0.55; if (!save.quality) qName = 'low'; }
// a real gaming GPU (RTX / Radeon RX / Arc) starts on ULTRA: ambient occlusion and the sharper image; the one-time frame-rate check scales it back if needed
if (!SOFT_GPU && !save.quality) { try { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'), r = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; if (/RTX|GTX 1[06-9]|Radeon RX|Arc A/i.test(r)) qName = 'high'; /* smooth first; ULTRA is one click away in the pause menu */ } catch (err) { /* keep high */ } }
function softGpuBanner() {
  if (!SOFT_GPU || document.getElementById('gpuwarn')) return;
  const d = document.createElement('div'); d.id = 'gpuwarn';
  d.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);max-width:640px;background:rgba(17,19,23,.94);color:#fff;font:500 13px/1.45 Inter,sans-serif;padding:12px 16px;border-radius:10px;border-left:4px solid #ffc145;z-index:50;box-shadow:0 8px 30px #0008';
  d.innerHTML = '<b>Your browser is drawing the game without your graphics card</b> (software renderer). Turn on <b>Settings → System → Use graphics acceleration when available</b>, restart the browser, and in Windows <b>Settings → Display → Graphics</b> set the browser to <b>High performance</b>. Running on the lightest settings until then. <span style="cursor:pointer;opacity:.7;margin-left:6px" onclick="this.parentNode.remove()">✕</span>';
  document.body.appendChild(d);
}
function applyQuality() {
  const q = QUALITY[qName]; G.quality = q;
  renderer.setPixelRatio(q.pr); composer.setPixelRatio(q.pr); resize();
  bloom.enabled = q.bloom; gtao.enabled = !!q.gtao; smaa.enabled = qName !== 'low' && !SOFT_GPU; G.dynScale = 1; _dynDone = false; $('gfx').textContent = 'GRAPHICS: ' + qName.toUpperCase();
}
function resize() { renderer.setSize(innerWidth, innerHeight, false); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize);

// ---------------- game state ----------------
const G = window.G = { _camObj: camera, CharacterClass: Character, VehicleClass: Vehicle,
  scene, camera, renderer, t: 0, hours: save.hours ?? 18.1, night: 0, dusk: 0, state: 'loading',
  cash: save.cash ?? 1500, bank: save.bank ?? 8000, mask: false, focus: 100, slowmo: 1,
  weapon: 'pistol', ammo: { pistol: 96, smg: 180 }, vehicles: [], camYaw: Math.PI, camPitch: 0.2, camFwd: new THREE.Vector3(),
  waypoint: null, route: null, keys: new Set(), keysOnce: new Set(), mouse: { dx: 0, dy: 0, l: false, r: false, lOnce: false }, save,
  quality: QUALITY[qName], lastCar: null, cur: 1,
};
G.player = () => G.players[G.cur];
G.playerChar = () => G.players ? G.player().ch : null;
G.inCar = () => G.players ? G.player().car : null;
G.playerPos = () => { const c = G.inCar(); return c ? c.pos : G.player().ch.pos; };
G.weaponDrawn = () => G.weapon !== 'fists' && !G.inCar();
G.distToCam = p => camera.position.distanceTo(p);
G.clockStr = () => `${String(Math.floor(G.hours) % 24).padStart(2, '0')}:${String(Math.floor((G.hours % 1) * 60)).padStart(2, '0')}`;
G.diff = save.diff || 'relaxed';
G.persist = () => storeSave(G.save, { cash: G.cash, bank: G.bank, done: [...G.missions.done], quests: G.quests ? [...G.quests.done] : G.save.quests, hours: G.hours, quality: qName });

// ---------------- loading ----------------
const manager = new THREE.LoadingManager();
manager.onProgress = (u, l, t) => { $('loadbar').firstChild.style.width = (l / t * 100) + '%'; };
const gl = new GLTFLoader(manager), tl = new THREE.TextureLoader(manager);
const load = (fn, url) => new Promise((res, rej) => fn.load(url, res, undefined, rej));

function loadModel(name) {
  return new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = `assets/model-${name}.js`; sc.async = true;
    sc.onload = () => { try { const bin = atob(window['__MODEL_' + name]); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); delete window['__MODEL_' + name]; gl.parse(u8.buffer, '', res, rej); manager.onProgress('', ++loadedModels, 6); } catch (e) { rej(e); } };
    sc.onerror = rej; document.head.appendChild(sc);
  });
}
let loadedModels = 0;
// Streams MPFB-generated pedestrians in after the world is up (non-blocking)
function loadScriptModel(path, key, loader) {
  return new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = path; sc.async = true;
    sc.onload = () => { try { const bin = atob(window[key]); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); delete window[key]; loader.parse(u8.buffer, '', res, rej); } catch (e) { rej(e); } };
    sc.onerror = rej; document.head.appendChild(sc);
  });
}
async function streamCars() {
  const cl = new GLTFLoader(); cl.setMeshoptDecoder(MeshoptDecoder);
  try { await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'assets/cars/index.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); }); } catch (e) { return; }
  // traffic classes first, showcase cars last
  const order = ['sedan', 'suv', 'taxi', 'police', 'hatch', 'pickup', 'compact', 'wagon', 'coupe', 'offroad', 'citybus', 'postvan', 'garbage', 'goblin', 'ambulance', 'towtruck', 'schoolbus', 'firetruck', 'concept1', 'hero'];
  const list = (window.__CAR_LIST || []).slice().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  for (const meta of list) {
    try {
      const g = await loadScriptModel(`assets/cars/${meta.id}.js`, '__CAR_' + meta.id, cl); registerCar(meta.id, g, meta); G.carsLoaded = (G.carsLoaded || 0) + 1;
      for (const v of G.vehicles) if (!v.assetId && (ASSET_FOR[v.key] || []).includes(meta.id)) v.applyAsset(Math.random() < 0.5 ? meta.id : undefined);
    } catch (e) { console.warn('car', meta.id, e); }
    await new Promise(r => setTimeout(r, 30));
  }
}
async function streamPeds(male) {
  const pl = new GLTFLoader(); pl.setMeshoptDecoder(MeshoptDecoder);
  try { await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'assets/peds/index.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); }); } catch (e) { return; }
  for (const p of window.__PED_LIST || []) {
    try { const g = await loadScriptModel(`assets/peds/${p.id}.js`, '__PED_' + p.id, pl); registerPed(p.id, g, male, p); G.pedsLoaded = (G.pedsLoaded || 0) + 1; }
    catch (e) { console.warn('ped', p.id, e); }
    await new Promise(r => setTimeout(r, 30));
  }
}
Promise.all([loadModel('soldier'), loadModel('michelle'), load(tl, 'assets/waternormals.jpg'), loadModel('xbot'), loadModel('flamingo'), loadModel('parrot'), document.fonts?.ready]).then(([male, female, wn, civ, flamingo, parrot]) => {
  prepareCharacters(male, female, civ); G.birdModels = { flamingo, parrot };
  G.world = buildWorld(scene, renderer, { waterNormals: wn });
  G.props = buildProps(scene, G.world);
  G.cityplus = buildCityPlus(scene, G.world);
  init();
  streamCars().then(() => streamPeds(male));
}).catch(err => { console.error(err); $('play').textContent = 'LOAD FAILED'; });

function init() {
  G.fx = new FX(scene); G.audio = new Audio(); G.profile = new Profile();
  G.wanted = new Wanted(G); G.npcs = new NPCs(G); G.hud = new HUD(G);
  G.hud.buildBaseMap(G.world);
  const safeR = G.world.pois.find(p => p.name === "Rafa's Place"), safeF = G.world.pois.find(p => p.name === "Frida's Place");
  const rafa = new Character(scene, 'male', new THREE.Color(0xc4c9d2)), frida = new Character(scene, 'female', new THREE.Color(0xffffff));
  rafa.pos.set(safeR.pos.x - 1, 0, safeR.pos.z + 2); frida.pos.set(safeF.pos.x - 1, 0, safeF.pos.z + 2);
  rafa.health = frida.health = 100; rafa.armor = 50; frida.armor = 50;
  G.players = [{ name: 'Rafa', ch: rafa, car: null, safe: safeR }, { name: 'Frida', ch: frida, car: null, safe: safeF }];
  rafa.attachWeapon('pistol'); frida.attachWeapon('pistol');
  G.missions = new Missions(G); G.feed = new Feed(G);
  G.weather = new Weather(scene); G.director = new Director(G); G.tutorial = new Tutorial(G);
  G.animals = new Animals(G); G.activities = new Activities(G); softGpuBanner(); G.quests = new Quests(G); G.life = new Life(G); G.life2 = new Life2(G);
  G.voices = new Voices(G); G.dialogue = new Dialogue(G); G.convo = new Convo(G);
  G.interiors = new Interiors(G);
  { // Solana Arms: the Downtown shop nearest the square becomes the city's gun shop (same one every time)
    const skip = ['house', 'store', 'eatery', 'mall', 'hospital', 'police', 'safe', 'club', 'bar', 'pawn', 'jewelry', 'laundry', 'clothes', 'market', 'pharmacy'];
    const tx = roadCoord(10), tz = roadCoord(6); let best = null, bd = 1e9;
    for (const u of G.interiors.units) { if (skip.includes(u.kind) || u.place || !u.door) continue; const d = Math.hypot(u.door.x - tx, u.door.z - tz); if (d < bd) { bd = d; best = u; } }
    if (best) { best.kind = 'guns'; best.sub = 'guns'; best.name = 'Solana Arms'; G.gunShop = best; }
  }
  G.hands = new Hands(G); G.storefronts = new Storefronts(G); G.pad = new Gamepad(G); G._pause = pause; G._toggleMap = toggleMap; G.social = new Social(G); G.story = new StoryTracker(G); G.empire = new Empire(G); G.progress = new Progress(G); G.agents = new Agents(G); G.daily = new Daily(G);
  G.chunks = chunkInstances(scene);
  { const orig = G.wanted.crime.bind(G.wanted); G.wanted.crime = (t, p, o) => { const r = orig(t, p, o); G.life?.onCrime(t, p); G.duo?.onCrime(t, p); if (t === 'murder' || t === 'gunfire' || t === 'assault') G.life2?.ambient.onEvent(p.x, p.z); return r; }; }
  G.activities.applyOutfit(0); G.activities.applyOutfit(1);
  G.spawnFriend = (kind, tint, x, z) => { const c = new Character(scene, (kind === 'male' || kind === 'female' || kind === 'civ') ? realKind(kind) : kind, new THREE.Color(tint)); c.pos.set(x, 0, z); return c; };
  G.phoneOpen = () => phoneOpen; window.__isWater = isWater; G.setWeapon = setWeapon; G._test = { sanitize, togglePhone: on => togglePhone(on), openApp: i => openApp(i), enterCar: (v, h) => enterCar(v, h), startLockpick: v => startLockpick(v), lock: () => lock }; G.lockPointer = lockPointer; G.unlockPointer = unlockPointer;
  // speedboats: Palmira Key marina + Solana Beach
  for (const [x, z, h, kind] of [[1434, 46, 0], [1463, 46, 0], [1434, -46, Math.PI], [1490, 10, Math.PI / 2], [872, 140, Math.PI / 2], [872, -220, Math.PI / 2], [868, 60, Math.PI / 2, 'jetski'], [868, 70, Math.PI / 2, 'jetski'], [1405, 52, 0, 'jetski'], [1520, 470, Math.PI / 2, 'jetski']]) { const b = new Vehicle(kind || 'tarpon', scene); b.pos.x = x; b.pos.z = z; b.heading = h; b.role = 'boat'; b.mode = 'parked'; G.vehicles.push(b); }
  // POI markers
  G.poiMarkers = G.world.pois.filter(p => !['hospital', 'police'].includes(p.type)).map(p => {
    const col = { store: 0x29e7ff, respray: 0xff7a1a, clothes: 0xff4f8b, safe: 0xffcf5a, garage: 0x3dff9e }[p.type];
    const road = p.type === 'respray' || p.type === 'garage';
    const m = makeMarker(scene, col, road ? 3.2 : 1.1, road ? 2.2 : 1.6); p.mpos = new THREE.Vector3(road ? p.pos.x - 4 : p.pos.x, 0, p.pos.z); m.position.copy(p.mpos); p.marker = m; return m;
  });
  // a starter car outside Rafa's
  const starter = new Vehicle('marlin', scene, 0xf28fb5); starter.pos.set(roadCoord(4) + 5, 0, roadCoord(4) + 30); starter.heading = 0; starter.role = 'parked'; starter.mode = 'parked'; starter.locked = false; G.vehicles.push(starter); G.lastCar = starter;
  applyQuality();
  G.world.setTime(19.0, frida.pos); G.camYaw = -Math.PI / 2; frida.yaw = -Math.PI / 2; rafa.yaw = -Math.PI / 2;
  G.state = 'title';
  // compile every shader behind the loading screen so the first seconds of play don't stall
  $('play').textContent = 'PREPARING SHADERS…';
  let ready = false; const done = () => { if (ready) return; ready = true; $('play').disabled = false; $('play').textContent = 'PLAY'; };
  try { renderer.compileAsync(scene, camera).then(done, done); } catch (e) { done(); } setTimeout(done, 25000);
  requestAnimationFrame(loop);
}

// ---------------- input ----------------
addEventListener('keydown', e => {
  if (G.typing) return; // typing to someone
  if (e.repeat) { G.keys.add(e.code); return; }
  G.keys.add(e.code); G.keysOnce.add(e.code);
  if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
  if (e.code === 'Escape') { if (G.state === 'play' && !phoneOpen) pause(true); else if (phoneOpen) togglePhone(false); else if (G.state === 'map') toggleMap(false); }
});
addEventListener('keyup', e => G.keys.delete(e.code));
addEventListener('mousemove', e => { if (document.pointerLockElement === canvas || G.state === 'play') { if (G.wheelOpen) { G.wheelVec.x += e.movementX || 0; G.wheelVec.y += e.movementY || 0; return; } G.mouse.dx += e.movementX || 0; G.mouse.dy += e.movementY || 0; } });
canvas.addEventListener('mousedown', e => {
  if (G.state === 'play' && !phoneOpen) { lockPointer(); if (e.button === 0) { G.mouse.l = true; G.mouse.lOnce = true; } if (e.button === 2) { G.mouse.r = true; G.mouse.rOnce = true; } }
});
addEventListener('mouseup', e => { if (e.button === 0) G.mouse.l = false; if (e.button === 2) G.mouse.r = false; });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('wheel', e => { if (G.state === 'map') { G.hud.mapZoom = clamp(G.hud.mapZoom * (e.deltaY < 0 ? 1.15 : 0.87), 0.2, 3); } else if (G.state === 'play' && !G.inCar()) cycleWeapon(e.deltaY > 0 ? 1 : -1); }, { passive: true });
let expectUnlock = false;
function lockPointer() { if (document.pointerLockElement !== canvas) { try { const r = canvas.requestPointerLock?.(); r?.catch?.(() => { }); } catch (e) { } } }
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && G.state === 'play' && !expectUnlock && !phoneOpen && !G.director?.active && !G.activities?.wardrobe) pause(true); expectUnlock = false; });
function unlockPointer() { if (document.pointerLockElement) { expectUnlock = true; document.exitPointerLock(); } }

$('play').onclick = () => { G.audio.init(); $('title').style.display = 'none'; $('fade').style.opacity = 0; G.state = 'play'; G.hud.show(true); lockPointer(); if (!G.tutorial.done) setTimeout(() => G.tutorial.start(), 1200); G.hud.area(districtName(G.playerPos().x, G.playerPos().z)); if (G.tutorial.done) { G.hud.note('Open the map with M. Yellow blips are story jobs.', 6); } };
$('controls').onclick = () => { $('title').style.display = 'none'; G.state = 'title-pause'; $('pause').style.display = 'flex'; };
$('resume').onclick = () => { if (G.state === 'title-pause') { $('pause').style.display = 'none'; $('title').style.display = 'flex'; G.state = 'title'; return; } pause(false); };
$('diffbtn').onclick = () => { G.diff = G.diff === 'relaxed' ? 'normal' : 'relaxed'; G.save.diff = G.diff; G.persist?.(); $('diffbtn').textContent = 'DIFFICULTY: ' + G.diff.toUpperCase(); G.hud.note(G.diff === 'relaxed' ? 'Relaxed: half damage, aim assist, police give up sooner.' : 'Normal: full damage, no aim assist.'); };
$('diffbtn').textContent = 'DIFFICULTY: ' + G.diff.toUpperCase();
$('voicebtn').onclick = () => { const on = G.voices?.toggle(); $('voicebtn').textContent = 'VOICES: ' + (on ? 'ON' : 'OFF'); };
$('gfx').onclick = () => { qName = qName === 'low' ? 'high' : qName === 'high' ? 'ultra' : 'low'; applyQuality(); shadowsize(); G.persist(); };
const POLICE_LABEL = { few: 'POLICE: FEW (easy)', normal: 'POLICE: NORMAL', off: 'POLICE: OFF (stay at station)' };
const policeNow = () => (['few', 'normal', 'off'].includes(G.save?.police) ? G.save.police : 'few');
$('policebtn').textContent = POLICE_LABEL[policeNow()];
$('policebtn').onclick = () => { const order = ['few', 'normal', 'off'], cur = policeNow(); G.save.police = order[(order.indexOf(cur) + 1) % 3]; if (G.save.police === 'off' && G.wanted?.level) G.wanted.reset(); $('policebtn').textContent = POLICE_LABEL[G.save.police]; G.persist(); };
$('skiptut').onclick = () => { if (G.tutorial.active) G.tutorial.skip(); pause(false); };
$('handbookBtn').onclick = () => { $('handbook').style.display = 'block'; };
$('hbClose').onclick = () => { $('handbook').style.display = 'none'; };
$('quitbtn').onclick = () => { // save, then close the game window (desktop launcher) or drop back to the title screen (browser tab)
  try { G.persist(); } catch (e) { }
  G.voices?.synth?.cancel?.(); G.dialogue?.cancelAll?.();
  try { window.close(); } catch (e) { }
  setTimeout(() => { $('pause').style.display = 'none'; $('title').style.display = 'flex'; G.state = 'title'; G.hud.show(false); $('play').textContent = 'CONTINUE'; const f = $('title').querySelector('.fine'); if (f) f.innerHTML = '<b>Game saved.</b> You can close this window now, or press CONTINUE to keep playing.'; }, 250);
};
$('reset').onclick = () => { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } location.reload(); };
function shadowsize() { const s = G.quality.shadow; scene.traverse(o => { if (o.isDirectionalLight && o.shadow.mapSize.x !== s) { o.shadow.mapSize.set(s, s); o.shadow.map?.dispose(); o.shadow.map = null; } }); }
function pause(on) {
  if (on && $('policebtn')) $('policebtn').textContent = POLICE_LABEL[policeNow()];
  if (on) { G.state = 'pause'; $('pause').style.display = 'flex'; unlockPointer(); const s = G.profile.stats; $('pstats').innerHTML = `Criminal profile: <b>${G.profile.tier()}</b> · ${s.kills} kills · ${s.robberies} robberies · ${s.cars} cars taken · Missions ${G.missions.done.size}/${G.missions.defs.length}`; }
  else { G.state = 'play'; $('pause').style.display = 'none'; lockPointer(); }
}
// map
let mapDrag = null;
function toggleMap(on) {
  if (on) { G.state = 'map'; $('map').style.display = 'block'; unlockPointer(); const p = G.playerPos(); G.hud.mapPan = { x: p.x, z: p.z }; }
  else { G.state = 'play'; $('map').style.display = 'none'; lockPointer(); }
}
$('mapc').addEventListener('mousedown', e => { mapDrag = { x: e.clientX, y: e.clientY, px: G.hud.mapPan.x, pz: G.hud.mapPan.z, moved: false }; });
$('mapc').addEventListener('mousemove', e => { if (!mapDrag) return; const dx = e.clientX - mapDrag.x, dy = e.clientY - mapDrag.y; if (Math.abs(dx) + Math.abs(dy) > 4) mapDrag.moved = true; G.hud.mapPan.x = mapDrag.px - dx / G.hud.mapZoom; G.hud.mapPan.z = mapDrag.pz - dy / G.hud.mapZoom; });
$('mapc').addEventListener('mouseup', e => { if (mapDrag && !mapDrag.moved) { const r = $('mapc').getBoundingClientRect(); const w = G.hud.mapToWorld(e.clientX - r.left, e.clientY - r.top); if (G.waypoint && Math.hypot(G.waypoint.x - w.x, G.waypoint.z - w.z) < 30 / G.hud.mapZoom) G.waypoint = null; else G.waypoint = w; G.audio.click(); } mapDrag = null; });

// ---------------- phone ----------------
let phoneOpen = false, phoneView = null;
const APPS = [['Glimpse', '#ff4f8b', 'G'], ['Scanr', '#2ad4c4', 'S'], ['BuxBank', '#3ecf6a', '$'], ['Profile', '#9b4dff', 'P'], ['Jobs', '#ffc145', 'J'], ['Radio', '#ff9a3c', '♪'], ['Contacts', '#5ab0ff', '☎'], ['Story', '#e8c07a', '★'], ['Empire', '#3ecf6a', '$']];
$('apps').innerHTML = APPS.map((a, i) => `<div class="app" data-i="${i}"><i style="background:${a[1]}">${a[2]}</i>${a[0]}</div>`).join('');
$('apps').onclick = e => { const a = e.target.closest('.app'); if (a) openApp(+a.dataset.i); };
function togglePhone(on) { phoneOpen = on; $('phone').style.display = on ? 'block' : 'none'; if (on) { unlockPointer(); phoneView = null; $('phView').style.display = 'none'; G.audio.click(); } else lockPointer(); }
function openApp(i) {
  phoneView = i; const v = $('phView'); v.style.display = 'block'; G.audio.click();
  const back = '<span class="back" id="phBack">‹ Home</span>';
  if (i === 0) {
    v.innerHTML = back + '<h3>Glimpse</h3>' + (G.feed.posts.length ? G.feed.posts.map((p, k) => `<div class="post" data-k="${k}"><b>@${p.user}</b> · <span style="opacity:.6">${p.time}</span><br>${p.text}${p.event && !p.event.done ? '<div class="go">TAP TO SET WAYPOINT</div>' : ''}</div>`).join('') : '<div style="opacity:.6">Nothing yet. Solana is quiet... for now.</div>');
    v.querySelectorAll('.post').forEach(el => el.onclick = () => { const p = G.feed.posts[+el.dataset.k]; if (p.event && !p.event.done) { G.waypoint = { x: p.event.x, z: p.event.z }; G.hud.note('Waypoint set.'); togglePhone(false); } });
  } else if (i === 1) {
    const p = G.playerPos(); let best = null, bd = 30;
    for (const c of G.vehicles) { const d = Math.hypot(c.pos.x - p.x, c.pos.z - p.z); if (d < bd && c !== G.inCar()) { bd = d; best = c; } }
    v.innerHTML = back + '<h3>Scanr</h3>' + (best ? `<div class="row"><span>Model</span><b>${best.m.name}</b></div><div class="row"><span>Maker</span><b>${best.m.maker}</b></div><div class="row"><span>Resale value</span><b>$${best.m.value.toLocaleString()}</b></div><div class="row"><span>Security</span><b>${['None', 'Basic', 'Electronic', 'Immobilizer'][Math.min(best.m.security, 3)]}</b></div><div class="row"><span>Tracker</span><b>${best.tracker ? 'Yes' : 'No'}</b></div><div class="row"><span>Tool needed</span><b>${best.m.security >= 3 ? 'Smash + bypass' : best.m.security === 2 ? 'Slim Jim (hard)' : 'Slim Jim'}</b></div><div class="row"><span>Flagged by police</span><b>${best.identified ? 'YES' : 'No'}</b></div>` : '<div style="opacity:.6">No vehicle within 30 m.</div>');
  } else if (i === 2) {
    v.innerHTML = back + `<h3>BuxBank</h3><div class="row"><span>Wallet</span><b>$${Math.floor(G.cash).toLocaleString()}</b></div><div class="row"><span>Bank</span><b>$${Math.floor(G.bank).toLocaleString()}</b></div><p style="opacity:.7">Wallet cash is lost if you get wasted or busted. Deposit at any Kwik Stop ATM.</p>`;
  } else if (i === 3) {
    const s = G.profile.stats;
    v.innerHTML = back + `<h3>Profile</h3><div class="row"><span>Character</span><b>${G.player().name}</b></div><div class="row"><span>Criminal profile</span><b>${G.profile.tier()}</b></div><div class="row"><span>Kills</span><b>${s.kills}</b></div><div class="row"><span>Robberies</span><b>${s.robberies}</b></div><div class="row"><span>Cars taken</span><b>${s.cars}</b></div><div class="row"><span>Crimes reported</span><b>${s.crimes}</b></div><div class="row"><span>Glimpse followers</span><b>${G.stats.followers.toLocaleString()}</b></div><div class="row"><span>Strength</span><b>${Math.round(G.stats.strength)}/100</b></div><div class="row"><span>Fish caught</span><b>${G.stats.fish}</b></div><div class="row"><span>Deliveries</span><b>${G.stats.deliveries}</b></div><div class="row"><span>Lost canvases</span><b>${G.stats.canvases.length}/24</b></div><div class="row"><span>Pets</span><b>${G.animals.pets.map(a => a.name).join(', ') || 'none yet'}</b></div>` + (G.progress ? G.progress.html() : '');
  } else if (i === 4) {
    v.innerHTML = back + '<h3>Jobs</h3>' + G.missions.defs.map(d => `<div class="post" data-id="${d.id}"><b>${d.title}</b> ${G.missions.done.has(d.id) ? '<span style="color:#3ecf6a">✓ DONE</span>' : G.missions.available(d) ? '' : '<span style="opacity:.6">LOCKED</span>'}<br><span style="opacity:.8">${d.blurb}</span><br><span style="opacity:.6">${d.who >= 0 ? G.players[d.who].name + ' only' : 'Rafa or Frida'}</span>${G.missions.available(d) ? '<div class="go">TAP TO SET WAYPOINT</div>' : ''}</div>`).join('');
    v.querySelectorAll('.post').forEach(el => el.onclick = () => { const d = G.missions.defs.find(x => x.id === el.dataset.id); if (G.missions.available(d)) { G.waypoint = { ...d.start }; togglePhone(false); } });
  } else if (i === 5) {
    v.innerHTML = back + `<h3>Radio</h3><p style="opacity:.8">Get in a car and press <b>R</b> to cycle stations.</p>${G.audio.stations.map((s, k) => `<div class="row"><span>${s}</span><b>${k === G.audio.station ? '▶' : ''}</b></div>`).join('')}`;
  } else if (i === 6) {
    const S = G.social, list = S.contacts, other = G.players[1 - G.cur];
    const heart = o => '♥'.repeat(Math.round(o / 20)) + '♡'.repeat(5 - Math.round(o / 20));
    v.innerHTML = back + `<h3>Contacts</h3><div class="post" data-c="partner"><b>${other.name}</b> <span style="opacity:.6">· partner</span><br><span style="opacity:.8">Trust ${Math.round(G.save.trust ?? 55)} · tap to call for backup</span></div>`
      + (list.length ? list.map((c, k) => `<div class="post" data-c="${k}"><b>${c.name}</b> <span style="opacity:.6">· ${TRAIT_LABEL[c.trait] || ''}</span> <span style="color:#ff4f8b">${heart(c.opinion)}</span><br><span style="opacity:.8">${S.companions.some(x => x.contact?.id === c.id) ? 'With you now' : c.opinion >= 60 ? 'Tap to call: they come and back you up' : 'Not close enough to ask a favour'}</span></div>`).join('')
        : '<p style="opacity:.75">No numbers yet. Walk up to anyone and press <b>G</b> to talk. Chat, compliment, do them favours. When they like you enough, ask for their number.</p>')
      + (S.companions.length ? `<div class="post" data-c="dismiss" style="text-align:center"><b>Send everyone home</b></div>` : '');
    v.querySelectorAll('.post').forEach(el => el.onclick = () => { const c = el.dataset.c; if (c === 'partner') S.callPartner(); else if (c === 'dismiss') [...S.companions].forEach(x => S.dismiss(x)); else S.call(list[+c]); togglePhone(false); });
  } else if (i === 7) {
    const M = G.missions, nx = G.story.next(), pr = G.story.progress();
    v.innerHTML = back + `<h3>Story</h3><div class="row"><span>Main story</span><b>${pr.n}/${pr.of} · ${pr.pct}%</b></div>`
      + [1, 2, 3, 4, 5].map(ch => `<div style="margin-top:10px;color:#ffc145;font-size:12px;letter-spacing:2px">CHAPTER ${ch} · ${CHAPTERS[ch].toUpperCase()}</div>` + MAIN_STORY.filter(s => s.ch === ch).map(s => { const done = M.done.has(s.id), d = M.defs.find(x => x.id === s.id), ready = d && M.available(d); return `<div class="post" data-id="${s.id}" style="padding:6px 10px">${done ? '<span style="color:#3ecf6a">✓</span>' : ready ? '<span style="color:#ffc145">●</span>' : '<span style="opacity:.4">○</span>'} ${s.title}${nx && nx.id === s.id ? ' <span style="color:#ffc145">← next</span>' : ''}</div>`; }).join('')).join('')
      + '<p style="opacity:.7;font-size:12px">Tap an open mission to set a waypoint. Side jobs (Jobs app) and friends make the story easier.</p>';
    v.querySelectorAll('.post').forEach(el => el.onclick = () => { const d = M.defs.find(x => x.id === el.dataset.id); if (d && M.available(d)) { G.waypoint = { ...d.start }; G.hud.note('Waypoint set: ' + d.title); togglePhone(false); } });
  } else if (i === 8) {
    v.innerHTML = back + G.empire.appHTML();
    v.querySelectorAll('button[data-act]').forEach(b => b.onclick = () => { G.empire.appAction(b.dataset.act, b.dataset.id); if (b.dataset.act === 'run') togglePhone(false); else openApp(8); });
  }
  $('phBack').onclick = () => { $('phView').style.display = 'none'; phoneView = null; };
}

// ---------------- helpers used by NPC / missions ----------------
G.damagePlayer = (amt, from) => {
  const ch = G.playerChar(); if (ch.dead) return;
  if (G.inCar()) { G.inCar().damage(amt * 3); amt *= 0.35; }
  if (ch.armor > 0) { const a = Math.min(ch.armor, amt * 0.7); ch.armor -= a; amt -= a; }
  if (G.diff === 'relaxed') amt *= 0.5;
  G.progress?.onHurt(amt);
  ch.health -= amt; G.hurtT = 0.4;
  if (ch.health <= 0) wasted();
};
G.explode = (pos, hurt = true) => {
  G.audio.explosion(); G.shake = 1.2;
  for (let k = 0; k < 26; k++) G.fx.emit(pos.clone().add(new THREE.Vector3(rand(-1.5, 1.5), rand(0.3, 2), rand(-1.5, 1.5))), k < 12 ? 0xffa040 : 0x222222, rand(1.5, 3.5), rand(0.6, 2.5), new THREE.Vector3(rand(-3, 3), rand(2, 7), rand(-3, 3)), 2.5, k < 12 ? 1 : 0.7, k < 12);
  G.fx.flash.position.copy(pos).y += 2; G.fx.flash.intensity = 400; G.fx.flash.distance = 40;
  for (const p of [...G.npcs.peds, ...G.npcs.cops, ...G.npcs.gang]) if (!p.ch.dead && p.ch.pos.distanceTo(pos) < 7) p.ch.die(p.ch.pos.clone().sub(pos).normalize());
  const pc = G.playerChar(); if (hurt && pc.pos.distanceTo(pos) < 7 && !G.inCar()) G.damagePlayer(80 * (1 - pc.pos.distanceTo(pos) / 7), pos);
  for (const v of G.vehicles) { const d = Math.hypot(v.pos.x - pos.x, v.pos.z - pos.z); if (d > 0.5 && d < 8) { v.vel.x += (v.pos.x - pos.x) / d * 8; v.vel.y += (v.pos.z - pos.z) / d * 8; if (v.mode === 'ai') G.npcs.loosen(v); } }
  G.npcs.scare(pos, 80);
};
G.exitCar = (quiet) => exitCar(quiet);

// ---------------- player logic ----------------
let shootCD = 0, lock = null, robbing = null, shopOpen = null;
const WEAPONS = { fists: { dmg: 34, rate: 0.45 }, pistol: { dmg: 38, rate: 0.26, spread: 0.008 }, smg: { dmg: 20, rate: 0.085, spread: 0.022, auto: true } };
function cycleWeapon(d) { const order = ['fists', 'pistol', 'smg']; setWeapon(order[(order.indexOf(G.weapon) + d + 3) % 3]); }
function setWeapon(w) { if (w === 'smg' && G.save.carry && !G.save.carry.smg && !G.inCar()) { G.hud.note('Your SMG is in the trunk of your car. Open it with B.'); return; } G.weapon = w; G.playerChar().attachWeapon(w); G.audio.click(); }

function nearestVehicle(p, r) { let best = null, bd = 99; for (const v of G.vehicles) { const d = Math.hypot(v.pos.x - p.x, v.pos.z - p.z) - (v.m.boat ? 1.5 : 0); if (d < r && d < bd && v.health > 0 && !v.flooded) { bd = d; best = v; } } return best; }

function enterCar(v, how) {
  const P = G.player();
  if (v.mode === 'ai' || (v.driver && v.mode !== 'player')) {
    // carjack
    const left = { x: Math.cos(v.heading), z: -Math.sin(v.heading) };
    if (v.driver && !v.driver.cop) { const ped = G.npcs.spawnPed(G.playerPos()); if (ped) { ped.ch.pos.set(v.pos.x + left.x * 1.8, 0, v.pos.z + left.z * 1.8); ped.ai.mode = 'wander'; ped.fleeT = 10; ped.threat = { x: v.pos.x, z: v.pos.z }; } }
    if (v.ai?.turn && G.npcs.nodeBusy.get(v.ai.turn.key) === v) G.npcs.nodeBusy.delete(v.ai.turn.key);
    G.wanted.crime(v.m.police ? 'copAssault' : 'carjack', G.playerPos());
    G.audio.punch();
  }
  if (v.role === 'police') { const i = G.npcs.policeCars.indexOf(v); if (i >= 0) G.npcs.policeCars.splice(i, 1); }
  v.driver = null; v.mode = 'player'; v.role = v.mission ? 'mission' : 'player'; v.locked = false; v.ai = null;
  P.car = v; P.ch.root.visible = false; G.lastCar = v;
  G.hud.vehicle(v.m.name, v.m.maker);
  if (G.audio.station === 0 && !G._radioOnce) { G._radioOnce = true; G.audio.station = 1; }
  if (G.audio.station) G.hud.radio(G.audio.stations[G.audio.station]);
  G.camYaw = v.heading; G.profile.stats.cars += how === 'own' ? 0 : 1;
  if (v.tracker && how !== 'own' && !v.mission) { v.trackerT = 25; }
}
function exitCar(quiet) {
  const P = G.player(), v = P.car; if (!v) return;
  const left = { x: Math.cos(v.heading), z: -Math.sin(v.heading) };
  P.ch.pos.set(v.pos.x + left.x * 1.7, 0, v.pos.z + left.z * 1.7); P.ch.yaw = v.heading; G.world.col.circle(P.ch.pos, 0.4);
  P.ch.root.visible = true; v.mode = 'parked'; v.role = v.mission ? 'mission' : 'free'; v.throttle = 0; v.handbrake = false; P.car = null; G.lastCar = v;
  G.camYaw = v.heading;
}
function startLockpick(v) {
  // v5 lock tiers, as in GTA 6: hotwire economy cars, slim jim mid-range, key cloner for luxury
  const sec = v.m.security || 1;
  if (sec <= 1) { lock = { v, kind: 'hotwire', t: 0, need: 1.6 }; return; }
  if (sec >= 3) { lock = { v, kind: 'clone', seq: cloneSeq(), i: 0, t: 5, fails: 0 }; return; }
  lock = { v, kind: 'slim', x: 0, dir: 1, z0: rand(0.25, 0.7), speed: 1.7, fails: 0 }; lock.z1 = lock.z0 + 0.12;
}
const cloneSeq = () => Array.from({ length: 4 }, () => pick(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']));
function lockSuccess(msg) { const v = lock.v; lock = null; G.hud.lockpick(null); G.audio.click(); G.hud.note(msg); enterCar(v, 'steal'); if (v.tracker) v.trackerT = 25; }
function lockFail() {
  lock.fails = (lock.fails || 0) + 1; G.audio.click();
  if (lock.fails >= 2) { const v = lock.v; lock = null; G.hud.lockpick(null); G.audio.alarm(); v.alarm = 6; G.wanted.crime('theft', G.playerPos()); G.hud.note('Alarm tripped. Smash in with E or walk away.'); }
  else G.hud.note('Slipped. One more try before the alarm.');
}
function smash(v) {
  G.audio.burst('highpass', 3000, 0.4, 0.8); G.audio.alarm(); v.alarm = 4;
  for (let k = 0; k < 8; k++) G.fx.emit(v.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xcfe8ff, 0.15, 0.6, new THREE.Vector3(rand(-2, 2), rand(1, 3), rand(-2, 2)), 0, 0.9);
  G.wanted.crime('theft', G.playerPos()); enterCar(v, 'steal');
}

const _camDir = new THREE.Vector3();
function updateOnFoot(dt, rdt) {
  const P = G.player(), ch = P.ch, K = G.keys;
  if (ch.dead) { ch.updateDeath(dt); return; }
  const aiming = G.mouse.r && G.weapon !== 'fists' && !ch.swimming;
  // move relative to what is actually on screen: W = into the screen, D = screen right, whatever the camera is doing
  const f = { x: Math.sin(G.camYaw), z: Math.cos(G.camYaw) }, r = { x: -Math.cos(G.camYaw), z: Math.sin(G.camYaw) };
  camera.getWorldDirection(_camDir); _camDir.y = 0; if (_camDir.lengthSq() > 0.02) { _camDir.normalize(); f.x = _camDir.x; f.z = _camDir.z; r.x = -_camDir.z; r.z = _camDir.x; }
  let mx = 0, mz = 0; const fw = (K.has('KeyW') ? 1 : 0) - (K.has('KeyS') ? 1 : 0), st = (K.has('KeyD') ? 1 : 0) - (K.has('KeyA') ? 1 : 0);
  if (G.riding) { ch.animate(dt, 0); return; }
  if (lock) { lockpickUpdate(rdt); ch.animate(dt, 0); return; }
  mx = f.x * fw + r.x * st; mz = f.z * fw + r.z * st; const ml = Math.hypot(mx, mz);
  let speed = 0;
  const backing = fw < 0 && !ch.swimming && !aiming; // S steps backwards facing forward, like a person would
  if (ml > 0.01) { mx /= ml; mz /= ml; speed = aiming ? 2.2 : (K.has('ShiftLeft') || K.has('ShiftRight') || G.pad?.sprint) && G.life.canSprint() ? 12.5 * (1 + (G.stats?.strength || 0) / 900) * (1 + G.life.body().muscle * 0.1 - G.life.body().weight * 0.08) : 6.4 * (1 - G.life.body().weight * 0.05) * (G.pad?.mag ?? 1); } // brisk walk, and Shift really runs
  if (backing) speed = Math.min(speed, 2.6);
  const comp = 1 / Math.max(G.slowmo, 0.45);
  const depth = onDeck(ch.pos.x, ch.pos.z) ? -1 : waterDepth(ch.pos.x, ch.pos.z);
  ch.swimming = depth > 1.15;
  // swimming: strong, efficient strokes; Shift for a fast crawl; hold Q (or B on a controller) to dive under and hide from the cops
  const diveKey = ch.swimming && (K.has('KeyQ') || G.pad?.dive);
  if (ch.swimming) {
    if (ch.breath == null) ch.breath = 30;
    ch.diving = diveKey && ch.breath > 0;
    ch.breath = ch.diving ? Math.max(0, ch.breath - dt) : Math.min(30, ch.breath + dt * 4);
    if (diveKey && ch.breath <= 0 && !ch._outOfAir) { ch._outOfAir = true; G.hud.note('Out of air. Surfacing.'); } if (!diveKey) ch._outOfAir = false;
    speed = ml > 0.01 ? ((K.has('ShiftLeft') || K.has('ShiftRight') || G.pad?.sprint) ? 9.5 : 5.8) * (ch.diving ? 1.1 : 1) * (G.pad?.mag ?? 1) : 0;
    G.hud.breath?.(ch.diving || ch.breath < 30 ? ch.breath / 30 : null);
  } else { ch.diving = false; ch.breath = 30; G.hud.breath?.(null); }
  // smooth acceleration and braking instead of instant start/stop
  ch._pv = ch._pv || { x: 0, z: 0 }; const accK = 1 - Math.exp(-(ml > 0.01 ? (ch.swimming ? 4.5 : 10) : ch.swimming ? 2.2 : 13) * dt); // in water you glide between strokes
  ch._pv.x += (mx * speed - ch._pv.x) * accK; ch._pv.z += (mz * speed - ch._pv.z) * accK;
  ch.pos.x += ch._pv.x * dt * comp; ch.pos.z += ch._pv.z * dt * comp;
  const moveSpeed = Math.hypot(ch._pv.x, ch._pv.z); ch._moving = moveSpeed > 0.6;
  ch.root.rotation.x = lerp(ch.root.rotation.x, ch.swimming && speed > 0 ? 1.25 : 0, 1 - Math.exp(-6 * rdt));
  if (aiming || (G.mouse.l && G.weapon !== 'fists')) ch.yaw = lerpAngle(ch.yaw, G.camYaw, 1 - Math.exp(-20 * rdt));
  else if (ml > 0.01) ch.yaw = lerpAngle(ch.yaw, backing ? Math.atan2(-mx, -mz) : Math.atan2(mx, mz), 1 - Math.exp(-12 * rdt));
  ch.backpedal = backing && ml > 0.01;
  // jump & gravity
  const floor = ch.swimming ? WATER_Y - (ch.diving ? 3.4 : 1.32) : (onDeck(ch.pos.x, ch.pos.z) ? 0 : Math.min(0, heightAt(ch.pos.x, ch.pos.z)));
  if (K.has('Space') && ch.onGround && !ch.swimming) { ch.vy = 5.2; ch.onGround = false; }
  ch.vy -= 15 * dt; ch.pos.y += ch.vy * dt; if (ch.pos.y <= floor || ch.swimming) { ch.pos.y = ch.swimming ? lerp(ch.pos.y, floor, 1 - Math.exp(-5 * dt)) : floor; ch.vy = 0; ch.onGround = true; }
  if (ch.swimming && Math.random() < 0.08 && speed > 0) G.fx.emit(new THREE.Vector3(ch.pos.x, WATER_Y + 0.05, ch.pos.z), 0xffffff, 0.5, 0.8, new THREE.Vector3(0, 0.3, 0), 2, 0.5);
  // world bounds & collisions
  ch.pos.x = clamp(ch.pos.x, SWAMP_X - 30, 2400); ch.pos.z = clamp(ch.pos.z, -1300, 1300);
  G.world.col.circle(ch.pos, ch.r, ch.pos.y);
  for (const v of G.vehicles) { // vehicles block
    const dx = ch.pos.x - v.pos.x, dz = ch.pos.z - v.pos.z; if (Math.abs(dx) > 4 || Math.abs(dz) > 4) continue;
    const c = Math.cos(v.heading), s = Math.sin(v.heading); let lx = dx * c - dz * s, lz = dx * s + dz * c; const hw = v.m.W / 2 + 0.3, hl = v.m.L / 2 + 0.3;
    if (Math.abs(lx) < hw && Math.abs(lz) < hl && ch.pos.y < 1.2) { if (hw - Math.abs(lx) < hl - Math.abs(lz)) lx = Math.sign(lx) * hw; else lz = Math.sign(lz) * hl; ch.pos.x = v.pos.x + lx * c + lz * s; ch.pos.z = v.pos.z - lx * s + lz * c; }
  }
  ch.aimDir = aiming || (shootCD > WEAPONS[G.weapon].rate * 0.3 && G.weapon !== 'fists') ? G.camFwd.clone() : (G.punchT > 0 ? new THREE.Vector3(Math.sin(ch.yaw), 0, Math.cos(ch.yaw)) : null);
  G.punchT = (G.punchT || 0) - rdt;
  if (G.petPose && !ch.aimDir && ml <= 0.01) { ch.aimDir = G.petPose.dir; ch.lean = G.petPose.lean; } else ch.lean = 0;
  ch.animate(dt, moveSpeed > 0.15 ? moveSpeed : 0);
  // regen
  if (ch.health < (G._hpPrev ?? 100) - 0.01) G._hurtT = G.t;
  if (ch.health > 0 && ch.health < 100) ch.health = Math.min(100, ch.health + dt * (G.t - (G._hurtT || -99) > 5 ? 6 : 1.2));
  G._hpPrev = ch.health;
  // shooting
  shootCD -= rdt;
  const w = WEAPONS[G.weapon];
  if ((G.mouse.lOnce || (w.auto && G.mouse.l)) && shootCD <= 0 && !phoneOpen && !ch.swimming && !G.wheelOpen && !G.hands?.holding()) {
    if (G.weapon === 'fists') { shootCD = w.rate; punch(); }
    else if (G.ammo[G.weapon] > 0) { shootCD = w.rate; fire(w); }
    else { G.audio.click(); shootCD = 0.3; G.hud.note('Out of ammo. Kwik Stops sell more.'); }
  }
  G.hud.reticle(aiming ? (G.retHit ? 'hit' : 'aim') : 'dot');
  // weapons
  if (G.keysOnce.has('Digit1') && !shopOpen) setWeapon('fists'); if (G.keysOnce.has('Digit2') && !shopOpen) { setWeapon('pistol'); G._pickedWeapon = true; } if (G.keysOnce.has('Digit3') && !shopOpen) setWeapon('smg');
  weaponWheel();
  // enter vehicle
  if (G.keysOnce.has('KeyF')) { const v = nearestVehicle(ch.pos, 4.6); if (v) { if (v.mode === 'parked' && v.locked && v.role !== 'free' && v.role !== 'player') startLockpick(v); else enterCar(v, v === G.lastCar ? 'own' : 'steal'); } }
}
function lockpickUpdate(dt) {
  const l = lock;
  if (G.keys.has('KeyW') || G.keys.has('KeyS') || Math.hypot(l.v.pos.x - G.playerChar().pos.x, l.v.pos.z - G.playerChar().pos.z) > 4) { lock = null; G.hud.lockpick(null); return; }
  if (G.keysOnce.has('KeyE') && l.kind !== 'hotwire') { const v = l.v; lock = null; G.hud.lockpick(null); smash(v); return; }
  if (l.kind === 'hotwire') { l.t = G.keys.has('KeyF') ? l.t + dt : Math.max(0, l.t - dt * 0.6); G.hud.lockpick({ kind: 'hotwire', p: l.t / l.need }); if (l.t >= l.need) lockSuccess('Hotwired.'); return; }
  if (l.kind === 'slim') {
    l.x += l.dir * l.speed * dt; if (l.x > 1) { l.x = 1; l.dir = -1; } if (l.x < 0) { l.x = 0; l.dir = 1; }
    G.hud.lockpick(l);
    if (G.keysOnce.has('KeyF')) { if (l.x >= l.z0 && l.x <= l.z1) lockSuccess('Clean entry.'); else { lockFail(); if (lock) { l.z0 = rand(0.25, 0.7); l.z1 = l.z0 + 0.12; } } }
    return;
  }
  l.t -= dt; G.hud.lockpick(l);
  for (const k of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']) if (G.keysOnce.has(k)) {
    if (k === l.seq[l.i]) { l.i++; if (l.i >= l.seq.length) { lockSuccess('Key cloned. The car thinks you are the owner.'); return; } }
    else { lockFail(); if (lock) { l.seq = cloneSeq(); l.i = 0; l.t = 5; } return; }
  }
  if (l.t <= 0) { lockFail(); if (lock) { l.seq = cloneSeq(); l.i = 0; l.t = 5; } }
}
const _ray = new THREE.Vector3(), _o = new THREE.Vector3();
function raySphere(o, d, c, r) { const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z; const b = ox * d.x + oy * d.y + oz * d.z; const cc = ox * ox + oy * oy + oz * oz - r * r; const h = b * b - cc; if (h < 0) return Infinity; const t = -b - Math.sqrt(h); return t > 0 ? t : Infinity; }
function castShot(spread = 0) {
  _o.copy(camera.position); _ray.copy(G.camFwd).add(new THREE.Vector3(rand(-spread, spread), rand(-spread, spread), rand(-spread, spread))).normalize();
  const ch = G.playerChar(); const tMin = camera.position.distanceTo(ch.pos.clone().setY(1.5)) + 0.6;
  let best = G.world.col.ray(_o, _ray, 300), hit = null, part = '';
  if (_o.y + _ray.y * best < 0 && _ray.y < 0) best = Math.min(best, -_o.y / _ray.y);
  const targets = [...G.npcs.peds, ...G.npcs.cops, ...G.npcs.gang, ...(G.interiors ? G.interiors.targets() : [])];
  for (const p of targets) { if (p.ch.dead || !p.ch.root.visible) continue; const c = p.ch.pos;
    for (const [y, r, nm] of [[1.62, 0.17, 'head'], [1.2, 0.34, 'body'], [0.6, 0.3, 'legs']]) { const t = raySphere(_o, _ray, { x: c.x, y: c.y + y, z: c.z }, r); if (t > tMin && t < best) { best = t; hit = p; part = nm; } } }
  // relaxed: gentle aim assist pulls a near miss onto the closest hostile (gangs, cops, people squaring up to you)
  if (!hit && G.diff === 'relaxed') { let bestA = 0.07; for (const p of [...G.npcs.gang, ...(G.wanted.level ? G.npcs.cops : []), ...G.npcs.peds.filter(q => q.ai?.mode === 'confront')]) { if (p.ch.dead || !p.ch.root.visible) continue; const c = p.ch.pos, v = new THREE.Vector3(c.x - _o.x, c.y + 1.2 - _o.y, c.z - _o.z), dist = v.length(); if (dist > 70 || dist < tMin) continue; const ang = Math.acos(Math.min(1, v.dot(_ray) / dist)); if (ang < bestA && G.world.col.los(_o.x, _o.z, c.x, c.z)) { bestA = ang; hit = p; part = 'body'; best = dist; } } if (hit) _ray.copy(new THREE.Vector3(hit.ch.pos.x - _o.x, hit.ch.pos.y + 1.2 - _o.y, hit.ch.pos.z - _o.z).normalize()); }
  let carHit = null;
  for (const v of G.vehicles) { if (v === G.inCar()) continue; const t = raySphere(_o, _ray, { x: v.pos.x, y: 0.9, z: v.pos.z }, Math.max(v.m.W, 1.6) * 0.75); if (t > tMin && t < best) { best = t; carHit = v; hit = null; } }
  return { t: best, ped: hit, part, car: carHit, point: _o.clone().addScaledVector(_ray, best) };
}
function fire(w) {
  G.ammo[G.weapon]--; G.lastShot = { t: G.t, x: G.playerPos().x, z: G.playerPos().z };
  const s = castShot(w.spread * (G.mouse.r ? 0.4 : 1.6));
  const hand = new THREE.Vector3(); (G.playerChar().bones.RightHand || G.playerChar().root).getWorldPosition(hand);
  G.fx.tracer(hand, s.point); G.audio.gunshot(0, G.weapon === 'smg'); G.shake = Math.max(G.shake || 0, 0.12);
  G.fx.emit(hand, 0xffc070, 0.35, 0.06, new THREE.Vector3(), 0, 1, true);
  const pos = G.playerPos();
  if (s.ped) {
    const dmg = w.dmg * (s.part === 'head' ? 3 : s.part === 'legs' ? 0.7 : 1); s.ped.ch.health -= dmg;
    for (let k = 0; k < 5; k++) G.fx.emit(s.point, 0x7a0a0a, 0.25, 0.4, new THREE.Vector3(rand(-1, 1), rand(0, 2), rand(-1, 1)), 1.5, 0.8);
    if (s.ped.ch.health <= 0 && s.part === 'legs') { s.ped.ch.die(_ray.clone()); s.ped.downed = true; G.profile.add('wound'); G.wanted.crime(s.ped.cop ? 'copAssault' : 'assault', pos, { weapon: true }); G.hud.note('Incapacitated, not killed.'); }
    else if (s.ped.ch.health <= 0) { s.ped.ch.die(_ray.clone()); G.wanted.crime(s.ped.cop ? 'copAssault' : 'murder', pos, { weapon: true }); if (s.ped.cop) { G.profile.stats.cops++; G.wanted.escalate(1); } }
    else { s.ped.fleeT = 8; s.ped.threat = { x: pos.x, z: pos.z }; G.voices?.say(s.ped.ch, G.voices.line('hurt'), { urgent: true }); G.wanted.crime(s.ped.cop ? 'copAssault' : 'assault', pos, { weapon: true }); }
  } else if (s.car) {
    s.car.damage(w.dmg * 1.2); for (let k = 0; k < 3; k++) G.fx.emit(s.point, 0xffd080, 0.12, 0.25, new THREE.Vector3(rand(-3, 3), rand(0, 3), rand(-3, 3)), 0, 1, true);
    if (s.car.mode === 'ai' && Math.random() < 0.3) G.npcs.loosen(s.car);
    if (s.car.m.police) G.wanted.crime('copAssault', pos, { weapon: true }); else G.wanted.crime('gunfire', pos, { weapon: true });
  } else {
    for (let k = 0; k < 4; k++) G.fx.emit(s.point, 0xd8c8a8, 0.18, 0.35, new THREE.Vector3(rand(-1.5, 1.5), rand(0, 2), rand(-1.5, 1.5)), 2, 0.7);
    G.wanted.crime('gunfire', pos, { weapon: true });
  }
  G.npcs.scare(pos, 55, null, s.ped && s.ped.ch.dead ? s.ped.ch : null);
}
function punch() {
  const ch = G.playerChar(); G.punchT = 0.18; const f = { x: Math.sin(ch.yaw), z: Math.cos(ch.yaw) };
  for (const p of [...G.npcs.peds, ...G.npcs.cops, ...G.npcs.gang, ...(G.interiors ? G.interiors.targets() : [])]) {
    if (p.ch.dead) continue; const dx = p.ch.pos.x - ch.pos.x, dz = p.ch.pos.z - ch.pos.z, d = Math.hypot(dx, dz);
    if (d < 1.8 && (dx * f.x + dz * f.z) / d > 0.4) {
      G.audio.punch(); p.ch.health -= 34 * (1 + (G.stats?.strength || 0) / 100); p.ch.pos.x += dx / d * 0.6; p.ch.pos.z += dz / d * 0.6;
      if (p.ch.health <= 0) { p.ch.die(new THREE.Vector3(dx, 0, dz).normalize()); p.downed = true; G.profile.add('wound'); G.wanted.crime(p.cop ? 'copAssault' : 'assault', ch.pos); G.hud.note('Knocked out cold.'); }
      else { p.fleeT = 8; p.threat = { x: ch.pos.x, z: ch.pos.z }; G.wanted.crime(p.cop ? 'copAssault' : 'assault', ch.pos); }
      return;
    }
  }
}

function updateDriving(dt, rdt) {
  const v = G.inCar(), K = G.keys;
  const fwd = K.has('KeyW') ? 1 : 0, back = K.has('KeyS') ? 1 : 0;
  v.throttle = fwd ? 1 : back ? -1 : 0; v.brake = 0;
  if (back && v.speed > 1) { v.throttle = 0; v.brake = 1; }
  if (fwd && v.speed < -1) { v.throttle = 0; v.brake = 1; }
  const steerT = (K.has('KeyA') ? 1 : 0) - (K.has('KeyD') ? 1 : 0);
  v.steer = lerp(v.steer, steerT, 1 - Math.exp(-(steerT ? 6 : 9) * dt));
  v.handbrake = K.has('Space');
  if (G.keysOnce.has('KeyE')) G.audio.horn();
  if (G.keysOnce.has('KeyR')) G.hud.radio(G.audio.nextStation());
  const impact = v.m.boat ? v.boatPhysics(dt, G.t) : v.physics(dt, G.world.col);
  if (v.m.boat && Math.abs(v.speed) > 4 && Math.random() < 0.6) { const back = new THREE.Vector3(v.pos.x - Math.sin(v.heading) * v.lenHalf, WATER_Y + 0.1, v.pos.z - Math.cos(v.heading) * v.lenHalf); G.fx.emit(back, 0xffffff, 0.9, 1.4, new THREE.Vector3(rand(-1, 1), 0.6, rand(-1, 1)), 3, 0.55); }
  if (impact > 4) { G.audio.crash(impact / 14); G.shake = Math.min(1, impact / 15); for (let k = 0; k < 4; k++) G.fx.emit(v.pos.clone().add(new THREE.Vector3(Math.sin(v.heading) * 2, 0.8, Math.cos(v.heading) * 2)), 0xffd080, 0.1, 0.3, new THREE.Vector3(rand(-4, 4), rand(1, 4), rand(-4, 4)), 0, 1, true); }
  if (v.trackerT > 0) { v.trackerT -= dt; if (v.trackerT <= 0 && v === G.inCar()) { G.hud.note('This car had a tracker. Police have its location.'); G.wanted.crime('theft', v.pos, { forceReport: true }); } }
  if (G.keysOnce.has('KeyF')) exitCar();
  G.hud.reticle(null);
  // tire smoke & skid
  if (!v.m.boat && (v.slip > 4.5 || (v.handbrake && Math.abs(v.speed) > 6))) {
    for (const w of v.wheels) if (!w.front) { const wp = new THREE.Vector3(); w.g.getWorldPosition(wp); G.fx.skid(wp.x, wp.z, v.heading); if (Math.random() < 0.35) G.fx.emit(wp.setY(0.3), 0xdddddd, 0.8, 1.2, new THREE.Vector3(rand(-0.5, 0.5), rand(0.3, 1), rand(-0.5, 0.5)), 3, 0.35); }
  }
  // in-car damage to player
  if (impact > 18) G.damagePlayer((impact - 18) * 2.5);
}
function vehicleCollisions(dt) {
  const vs = G.vehicles;
  for (let a = 0; a < vs.length; a++) for (let b = a + 1; b < vs.length; b++) {
    const A = vs[a], B = vs[b]; const dx = B.pos.x - A.pos.x, dz = B.pos.z - A.pos.z; if (Math.abs(dx) > 8 || Math.abs(dz) > 8) continue;
    const kA = A.mode === 'ai', kB = B.mode === 'ai'; if (kA && kB) continue;
    for (const oa of [A.lenHalf - A.r, -(A.lenHalf - A.r)]) for (const ob of [B.lenHalf - B.r, -(B.lenHalf - B.r)]) {
      const ax = A.pos.x + Math.sin(A.heading) * oa, az = A.pos.z + Math.cos(A.heading) * oa, bx = B.pos.x + Math.sin(B.heading) * ob, bz = B.pos.z + Math.cos(B.heading) * ob;
      const ddx = bx - ax, ddz = bz - az, d = Math.hypot(ddx, ddz), rr = A.r + B.r;
      if (d < rr && d > 1e-3) {
        const nx = ddx / d, nz = ddz / d, pen = rr - d; const mA = kA ? 50 : A.m.mass, mB = kB ? 50 : B.m.mass, tot = mA + mB;
        A.pos.x -= nx * pen * mB / tot; A.pos.z -= nz * pen * mB / tot; B.pos.x += nx * pen * mA / tot; B.pos.z += nz * pen * mA / tot;
        const rv = (B.vel.x - A.vel.x) * nx + (B.vel.y - A.vel.y) * nz;
        if (rv < 0) {
          const imp = -rv * 1.3; if (!kA) { A.vel.x -= nx * imp * mB / tot; A.vel.y -= nz * imp * mB / tot; } if (!kB) { B.vel.x += nx * imp * mA / tot; B.vel.y += nz * imp * mA / tot; }
          if (-rv > 3) { A.damage(rv * rv * 0.9); B.damage(rv * rv * 0.9); if (A === G.inCar() || B === G.inCar()) { G.life?.onCrash(-rv * 2.4, A.pos); if (-rv > 6) G.life2?.ambient.onEvent(A.pos.x, A.pos.z); { const o = A === G.inCar() ? B : A; if (o.mode === 'ai' || o.mode === 'loose') { o.hazard = true; setTimeout(() => G.audio.horn(), 700); } } G.audio.crash(-rv / 14); G.shake = Math.min(1, -rv / 14); const other = A === G.inCar() ? B : A; if (other.m.police && G.wanted.level === 0) G.wanted.crime('copAssault', G.playerPos()); } }
          if (-rv > 4) { if (kA) { G.npcs.loosen(A); A.vel.set(-nx * -rv * 0.4, -nz * -rv * 0.4); } if (kB) { G.npcs.loosen(B); B.vel.set(nx * -rv * 0.4, nz * -rv * 0.4); } }
        }
      }
    }
  }
  // vehicles vs people
  for (const v of vs) {
    const sp = Math.hypot(v.vel.x, v.vel.y); if (sp < 5) continue;
    const c = Math.cos(v.heading), s = Math.sin(v.heading);
    const hitTest = ch => { const dx = ch.pos.x - v.pos.x, dz = ch.pos.z - v.pos.z; if (Math.abs(dx) > 4 || Math.abs(dz) > 4) return false; const lx = dx * c - dz * s, lz = dx * s + dz * c; return Math.abs(lx) < v.m.W / 2 + 0.35 && Math.abs(lz) < v.m.L / 2 + 0.35; };
    for (const p of [...G.npcs.peds, ...G.npcs.cops, ...G.npcs.gang]) {
      if (p.ch.dead || !hitTest(p.ch)) continue;
      p.ch.die(new THREE.Vector3(v.vel.x, 0, v.vel.y).normalize()); p.ch.pos.x += v.vel.x * 0.12; p.ch.pos.z += v.vel.y * 0.12; v.vel.multiplyScalar(0.92); G.audio.punch();
      if (v === G.inCar()) { G.wanted.crime(p.cop ? 'copAssault' : 'hitPed', v.pos); G.npcs.scare(v.pos, 40); }
    }
    const pc = G.playerChar(); if (!G.inCar() && !pc.dead && v.mode !== 'player' && hitTest(pc)) { G.damagePlayer(sp * 3, v.pos); pc.pos.x += v.vel.x * 0.15; pc.pos.z += v.vel.y * 0.15; v.vel.multiplyScalar(0.8); }
  }
  // burning / exploding cars
  for (const v of vs) {
    if (v.health < 250 && v.health > 0 && Math.random() < 0.15) G.fx.emit(v.pos.clone().add(new THREE.Vector3(Math.sin(v.heading) * v.lenHalf * 0.6, 1.1, Math.cos(v.heading) * v.lenHalf * 0.6)), 0x333333, 0.8, 1.6, new THREE.Vector3(0, 2, 0), 3, 0.45);
    if (v.health <= 0 && !v.exploded) { v.burnT = (v.burnT ?? 2.5) - dt; if (Math.random() < 0.5) G.fx.emit(v.pos.clone().setY(1.2), 0xff7a20, 1, 0.6, new THREE.Vector3(0, 3, 0), 2, 0.9, true); if (v.burnT <= 0) { v.exploded = true; v.paint.color.set(0x111111); v.paint.metalness = 0; v.paint.roughness = 1; G.explode(v.pos.clone()); if (v === G.inCar()) wasted(); else if (v.mode === 'ai') G.npcs.loosen(v); v.vel.multiplyScalar(0.2); } }
  }
}

// ---------------- interactions ----------------
function interactions(dt) {
  const P = G.player(), p = G.playerPos(); let help = null;
  shopOpen = null;
  for (const poi of G.world.pois) {
    if (!poi.mpos) continue; const d = Math.hypot(p.x - poi.mpos.x, p.z - poi.mpos.z);
    poi.marker.visible = d < 120 && !(robbing && robbing.store === poi); poi.marker.userData.mat.uniforms.uT.value = G.t;
    const inR = d < poi.marker.userData.r + 0.6;
    if (!inR) { if (robbing && robbing.store === poi) cancelRob(); continue; }
    if (poi.type === 'store' && !G.inCar()) {
      if (poi.cooldown > G.t) { help = 'The clerk is still shaking. Come back later.'; continue; }
      if (G.weapon !== 'fists') {
        help = '<b>Hold E</b> to rob the till. Keep aiming (<b>RMB</b>) so the clerk can\'t hit the panic button.';
        if (G.keys.has('KeyE')) {
          if (!robbing) robbing = { store: poi, t: 0, threat: true, alarm: false };
          robbing.t += dt / 6; if (!G.mouse.r) robbing.threat = false;
          if (!robbing.threat && !robbing.alarm && robbing.t > 0.35) { robbing.alarm = true; G.audio.alarm(); G.wanted.crime('robbery', p, { cctv: true, weapon: true }); }
          G.hud.progress(robbing.t, robbing.threat ? 'Bagging cash. Clerk is cooperating.' : 'Bagging cash. Alarm tripped!');
          if (robbing.t >= 1) { const amt = Math.round(rand(robbing.threat ? 1400 : 700, robbing.threat ? 3200 : 1800) / 10) * 10; G.cash += amt; G.audio.cash(); G.hud.note(`+$${amt.toLocaleString()} bagged`); if (!robbing.alarm) G.wanted.crime('robbery', p, { cctv: true, weapon: true }); poi.cooldown = G.t + 300; G.missions.onEvent('robbery', poi); G.npcs.scare(p, 40); robbing = null; G.hud.progress(null); }
        } else if (robbing) cancelRob();
      } else {
        shopOpen = poi;
        help = `<b>Kwik Stop</b><br><b>4</b> Snack $15 · <b>5</b> Armor $250<br><b>6</b> Ammo $200 · <b>7</b> ATM: deposit cash<br><span style="opacity:.7">Draw a gun to rob it instead.</span>`;
        const buy = (cost, fn) => { const from = G.cash >= cost ? 'cash' : G.bank >= cost ? 'bank' : null; if (!from) { G.hud.note('Not enough money.'); return; } G[from] -= cost; fn(); G.audio.cash(); };
        if (G.keysOnce.has('Digit4')) buy(15, () => { P.ch.health = Math.min(100, P.ch.health + 35); G.hud.note('Mango smoothie. +35 health'); });
        if (G.keysOnce.has('Digit5')) buy(250, () => { P.ch.armor = 100; G.hud.note('Body armor equipped.'); });
        if (G.keysOnce.has('Digit6')) buy(200, () => { G.ammo.pistol += 48; G.ammo.smg += 120; G.hud.note('Ammo restocked.'); });
        if (G.keysOnce.has('Digit7')) { G.bank += G.cash; G.hud.note(`Deposited $${Math.floor(G.cash).toLocaleString()}.`); G.cash = 0; G.audio.cash(); G.persist(); }
      }
    }
    if (poi.type === 'respray' && G.inCar()) {
      const v = G.inCar();
      if (G.wanted.status === 'seen') help = 'Spray Bros won\'t touch it with cops watching.';
      else if (Math.abs(v.speed) < 3) {
        const cost = 500; if (G.cash + G.bank < cost) help = 'A respray is $500.'; else if (!v.justSprayed) {
          v.justSprayed = true; if (G.cash >= cost) G.cash -= cost; else G.bank -= cost;
          G.hud.fade(true); setTimeout(() => { v.paint.color.setHSL(Math.random(), 0.7, 0.55); v.health = 1000; v.identified = false; v.resprayed = true; v.trackerT = 0; v.exploded = false; G.wanted.desc.vehicle = null; if (G.wanted.level) { G.wanted.reset(); G.hud.note('New paint, new plates. Heat is off.'); } else G.hud.note('Fresh paint. $500'); G.hud.fade(false); G.audio.cash(); }, 600);
        }
      } else help = 'Slow down to pull in.';
    }
    if (poi.type === 'safe' && !G.inCar()) {
      help = `<b>${poi.name}</b><br>Press <b>E</b> to sleep and save.`;
      if (G.keysOnce.has('KeyE')) { if (G.wanted.level) G.hud.note('Not with the cops looking for you.'); else { G.hud.fade(true); setTimeout(() => { G.hours = (G.hours + 7) % 24; P.ch.health = 100; G.persist(); G.hud.fade(false); G.hud.big('SAVED', `Woke up at ${G.clockStr()}`, '#2ad4c4', 2.5); }, 800); } }
    }
  }
  if (robbing && !G.keys.has('KeyE')) cancelRob();
  return help;
}
function cancelRob() { if (robbing) { if (robbing.t > 0.2 && !robbing.alarm) { G.audio.alarm(); G.wanted.crime('robbery', G.playerPos(), { cctv: true }); } robbing = null; G.hud.progress(null); } }

// ---------------- death / busted ----------------
let deadT = 0, deadKind = null;
function wasted() {
  if (deadKind) return; G.duo?.onDown(); const ch = G.playerChar(); ch.health = 0; deadKind = 'wasted'; deadT = 0; if (!G.inCar()) ch.die(); G.audio.wasted();
  G.hud.big('WASTED', '', '#d61f1f', 5); G.missions.fail('You died.'); G.quests.fail('You died.');
}
function busted() { if (deadKind) return; G.duo?.onDown(); deadKind = 'busted'; deadT = 0; G.audio.wasted(); G.hud.big('BUSTED', '', '#ffffff', 5); G.missions.fail('You got arrested.'); G.quests.fail('You got arrested.'); }
function respawn() {
  const P = G.player(), ch = P.ch; const kind = deadKind; deadKind = null;
  const poi = G.world.pois.find(p => p.type === (kind === 'busted' ? 'police' : 'hospital'));
  if (P.car) { P.car.mode = 'parked'; P.car.role = 'free'; P.car = null; }
  ch.dead = false; ch.root.quaternion.identity(); ch.root.visible = true; ch.health = 100; ch.armor = 0; ch.pos.set(poi.pos.x - 1, 0, poi.pos.z); ch.yaw = -Math.PI / 2;
  const lost = Math.floor(G.cash); G.cash = 0; if (kind === 'busted') { G.ammo.pistol = Math.floor(G.ammo.pistol / 2); G.ammo.smg = Math.floor(G.ammo.smg / 2); } else G.bank = Math.max(0, G.bank - 500);
  G.wanted.reset(); for (const c of G.npcs.cops) c.ch.remove(); G.npcs.cops.length = 0;
  for (const v of G.npcs.policeCars) { v.mode = 'parked'; v.role = 'parked'; } G.npcs.policeCars.length = 0;
  G.hours = (G.hours + 2) % 24; G.camYaw = -Math.PI / 2;
  G.hud.note(kind === 'busted' ? `Released from Solana PD. Lost $${lost.toLocaleString()} and half your ammo.` : `Solana General patched you up. Lost $${lost.toLocaleString()} cash and a $500 bill.`, 6);
  G.hud.fade(false); G.persist();
}
let bustT = 0;
function checkBusted(dt) {
  if (!G.wanted.level || deadKind) { bustT = 0; return; }
  const p = G.playerPos(); let close = false;
  if (G.inCar()) { const v = G.inCar(); if (Math.abs(v.speed) < 1.5) for (const pc of G.npcs.policeCars) if (pc.health > 0 && Math.hypot(pc.pos.x - p.x, pc.pos.z - p.z) < 6.5) close = true; }
  else { const sp = G.playerChar().speedAnim; if (sp < 1.6) for (const c of G.npcs.cops) if (!c.ch.dead && Math.hypot(c.ch.pos.x - p.x, c.ch.pos.z - p.z) < 2.6) close = true; }
  bustT = close ? bustT + dt : Math.max(0, bustT - dt * 2);
  if (close && bustT > 0.5) G.hud.help('Police: <b>"Hands where I can see them!"</b>');
  if (bustT > (G.inCar() ? 3 : 1.6)) busted();
}

// ---------------- switching ----------------
let sw = null;
function startSwitch() {
  if (G.wanted.level) { G.hud.note('Can\'t switch while wanted.'); return; }
  if (G.missions.active) { G.hud.note('Finish or fail the job first.'); return; }
  if (lock || robbing) return;
  const to = 1 - G.cur; const from = camera.position.clone();
  sw = { t: 0, to, from, mid: false }; G.audio.tone('sine', 300, 1200, 0.5, 0.15);
}
function updateSwitch(dt) {
  sw.t += dt; const T1 = 0.9, T2 = 0.9, T3 = 1.0;
  const tgt = G.players[sw.to]; const tp = tgt.car ? tgt.car.pos : tgt.ch.pos;
  const a = sw.from, top1 = new THREE.Vector3(a.x, 260, a.z), top2 = new THREE.Vector3(tp.x, 260, tp.z);
  const ease = x => x * x * (3 - 2 * x);
  if (sw.t < T1) camera.position.lerpVectors(a, top1, ease(sw.t / T1));
  else if (sw.t < T1 + T2) { camera.position.lerpVectors(top1, top2, ease((sw.t - T1) / T2)); if (!sw.mid) { sw.mid = true; G.cur = sw.to; G.hud.area(districtName(tp.x, tp.z)); setTimeout(() => { if (!G.dialogue?.busy()) G.daily?.switchLine(); }, 1600); } }
  else { const k = ease(Math.min(1, (sw.t - T1 - T2) / T3)); const end = new THREE.Vector3(tp.x - Math.sin(G.camYaw) * 4, tp.y + 2.2, tp.z - Math.cos(G.camYaw) * 4); camera.position.lerpVectors(top2, end, k); if (k >= 1) { sw = null; G.playerChar().attachWeapon(G.weapon); return; } }
  camera.lookAt(sw.t < T1 ? new THREE.Vector3(a.x, 0, a.z) : sw.t < T1 + T2 ? camera.position.clone().setY(0) : new THREE.Vector3(tp.x, 1.2, tp.z));
  if (sw.t < T1 + T2 && sw.t > T1 * 0.6) camera.lookAt(camera.position.x, 0, camera.position.z + 0.01);
}

// ---------------- camera ----------------
let lastMouseT = -9;
const camTarget = new THREE.Vector3(), camWant = new THREE.Vector3();
function updateCamera(rdt) {
  if (G.camOverride) { G.camOverride(camera, rdt); return; } // scripted camera for trailers and screenshots
  const sens = 0.0024, md = G.mouse;
  if (!phoneOpen) { G.camYaw -= md.dx * sens; G.camPitch = clamp(G.camPitch + md.dy * sens, -0.7, 1.2); if (Math.abs(md.dx) + Math.abs(md.dy) > 0) lastMouseT = G.t; }
  if (G.keys.has('ArrowLeft')) G.camYaw += rdt * 2; if (G.keys.has('ArrowRight')) G.camYaw -= rdt * 2;
  md.dx = md.dy = 0;
  const v = G.inCar() || G.riding, ch = G.playerChar();
  let dist, fov = 62, right = 0;
  if (v) {
    camTarget.set(v.pos.x, 1.3 + v.m.L * 0.08 + (v.pos.y || 0), v.pos.z);
    if (G.t - lastMouseT > 1.4) { const want = Math.abs(v.speed) > 1 || true ? (v.speed < -2 ? v.heading + Math.PI : v.heading) : G.camYaw; G.camYaw = lerpAngle(G.camYaw, want, 1 - Math.exp(-2.6 * rdt)); G.camPitch = lerp(G.camPitch, 0.16, 1 - Math.exp(-2 * rdt)); }
    dist = 5.4 + v.m.L * 0.45; fov = 62 + clamp(Math.abs(v.speed), 0, 55) * 0.32;
  } else {
    const aiming = G.mouse.r && G.weapon !== 'fists';
    camTarget.set(ch.pos.x, ch.pos.y + (aiming ? 1.6 : 1.55), ch.pos.z);
    dist = aiming ? 1.7 : 3.7; right = aiming ? 0.6 : 0.4; fov = aiming ? 48 : 62;
    if (G.interiors?.inside) { dist = Math.min(dist, 2.5); fov = aiming ? 50 : 70; }
  }
  // follow cam: while you walk and leave the mouse alone, the camera swings in behind you (faster when squeezed by a wall)
  if (!v && ch && ch._moving && G.t - lastMouseT > 0.8 && !(G.mouse.r && G.weapon !== 'fists')) {
    let dy = ch.yaw - G.camYaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    if (Math.abs(dy) < (G._camJam ? 2.4 : 1.15)) G.camYaw += dy * (1 - Math.exp(-((G._camJam ? 3.2 : 1.3) * rdt))); // mostly-forward walking only, so strafing doesn't circle
  }
  G._camDist = lerp(G._camDist || dist, dist, 1 - Math.exp(-8 * rdt));
  const cp = Math.cos(G.camPitch), f = new THREE.Vector3(Math.sin(G.camYaw) * cp, -Math.sin(G.camPitch), Math.cos(G.camYaw) * cp);
  const r = new THREE.Vector3(-Math.cos(G.camYaw), 0, Math.sin(G.camYaw));
  G._camRight = lerp(G._camRight || right, right, 1 - Math.exp(-8 * rdt));
  const base = camTarget.clone().addScaledVector(r, G._camRight);
  let d = G._camDist; const back = f.clone().negate();
  // collision with a little thickness (three rays), eased so the camera never pops: pulls in fast, drifts back out slowly
  let hit = G.world.col.ray(base, back, d + 0.4); const side = r.clone().multiplyScalar(0.28);
  hit = Math.min(hit, G.world.col.ray(base.clone().add(side), back, d + 0.4), G.world.col.ray(base.clone().sub(side), back, d + 0.4));
  const want = hit < d + 0.4 ? Math.max(0.55, hit - 0.4) : d;
  G._camHitD = G._camHitD == null ? want : want < G._camHitD ? lerp(G._camHitD, want, 1 - Math.exp(-30 * rdt)) : lerp(G._camHitD, want, 1 - Math.exp(-3.5 * rdt));
  d = Math.min(d, G._camHitD); G._camJam = !v && d < 1.7;
  camWant.copy(base).addScaledVector(back, d);
  if (!v) { const lift = clamp((2.1 - d) / 2.1, 0, 1); camWant.y += lift * 1.15; camWant.addScaledVector(r, -G._camRight * lift); } // squeezed: rise over the shoulder instead of sitting inside her head
  camWant.y = Math.max(camWant.y, 0.35);
  G.interiors?.clampCam(camWant);
  camera.position.copy(camWant);
  // shake
  if (G.shake > 0) { camera.position.x += rand(-1, 1) * G.shake * 0.25; camera.position.y += rand(-1, 1) * G.shake * 0.25; G.shake = Math.max(0, G.shake - rdt * 2.5); }
  camera.lookAt(base.clone().addScaledVector(f, 30));
  camera.fov = lerp(camera.fov, fov, 1 - Math.exp(-6 * rdt)); camera.updateProjectionMatrix();
  G.camFwd.copy(f);
}

// ---------------- main loop ----------------
let last = performance.now(), routeT = 0, areaT = 0, saveT = 0;
function loop(now) {
  requestAnimationFrame(loop);
  let rdt = Math.min(0.05, (now - last) / 1000); last = now;
  G.t += rdt; G.pad?.poll(rdt);
  if (G.state === 'title' || G.state === 'title-pause') {
    const SHOTS = [
      [[760, 12, -160], [700, 16, -60], [660, 10, 40]], [[870, 18, 30], [980, 10, 12], [1250, 30, 0]],
      [[60, 40, 160], [20, 26, -40], [-30, 60, -120]], [[805, 6, -380], [830, 8, -470], [1000, 30, -560]], [[1180, 30, 230], [1230, 22, 300], [1255, 8, 350]]];
    const k = Math.floor(G.t / 9) % SHOTS.length, u = (G.t % 9) / 9, sh = SHOTS[k];
    camera.position.set(lerp(sh[0][0], sh[1][0], u), lerp(sh[0][1], sh[1][1], u), lerp(sh[0][2], sh[1][2], u)); camera.lookAt(sh[2][0], sh[2][1], sh[2][2]);
    camera.fov = 50; camera.updateProjectionMatrix();
    const fadeK = Math.min(u, 1 - u) * 9; $('fade').style.opacity = Math.max(0, 1 - fadeK * 1.5).toFixed(2);
    G.world.setTime(19.0, camera.position); G.world.update(rdt, G.t); G.props.update(G.t);
    G.npcs.update(rdt * 0.6); for (const v of G.vehicles) v.syncVisual(rdt, G.night, v._braking);
    G.fx.update(rdt); render(rdt); G.keysOnce.clear(); G.mouse.lOnce = false; G.mouse.rOnce = false; return;
  }
  if (G.state === 'map') { G.hud.drawBigMap(); if (G.keysOnce.has('KeyM')) toggleMap(false); G.keysOnce.clear(); return; }
  if (G.state === 'pause') { G.keysOnce.clear(); return; }
  if (G.state !== 'play') return;

  // focus / slow motion
  const wantSlow = G.keys.has('KeyV') && G.focus > 1 && !deadKind;
  G.slowmo = lerp(G.slowmo, wantSlow ? 0.3 : 1, 1 - Math.exp(-8 * rdt));
  G.focus = clamp(G.focus + (wantSlow ? -22 : 5) * rdt, 0, 100);
  const dt = rdt * G.slowmo;

  G.hours = (G.hours + dt / 120) % 24; // 48 real minutes per in-game day
  const tod = G.world.setTime(G.hours, G.playerPos()); G.night = tod.night; G.dusk = tod.dusk;
  // indoors: the sky's ambient light fades so rooms are lit by their own lamps
  G._inF = (G._inF || 0) + ((G.interiors?.inside ? 1 : 0) - (G._inF || 0)) * Math.min(1, dt * 3);
  if (G._inF > 0.001) G.world.hemi.intensity *= 1 - 0.55 * G._inF;
  if (G.world.envBase !== undefined) scene.environmentIntensity = G.world.envBase * (1 - 0.6 * G._inF);
  G.world.update(dt, G.t); G.props.update(G.t);

  // global keys
  if (!deadKind && !sw && !G.director.active) {
    if (G.keysOnce.has('KeyM')) toggleMap(true);
    if (G.keysOnce.has('KeyP') || (phoneOpen && G.keysOnce.has('Backspace'))) togglePhone(!phoneOpen);
    if (G.keysOnce.has('KeyC') && !phoneOpen) startSwitch();
    if (G.keysOnce.has('KeyH') && !G.inCar()) { G.mask = !G.mask; G.audio.click(); G.hud.note(G.mask ? 'Mask on. Cameras and witnesses can\'t ID your face.' : 'Mask off.'); setMask(G.playerChar(), G.mask); }
  }

  G.dt = dt; G._lookDelta = (Math.abs(G.mouse.dx) + Math.abs(G.mouse.dy)) * 0.01;
  G.weather.update(dt, camera.position, G.audio); shared.uFlash.value = G.weather.flash;
  const inCine = G.director.update(rdt);
  const sHelp = (!inCine && !deadKind && !sw && G.social) ? G.social.update(dt) : null;
  const eHelp = (!inCine && !deadKind && !sw && G.empire) ? G.empire.update(dt) : null;
  G.story?.update(rdt); G.progress?.update(rdt); if (!inCine) G.agents?.update(dt);
  G.dialogue?.update(rdt); if (!inCine) { G.daily?.update(dt); G.storefronts?.update(dt); }
  const photo = !!G.activities.photo;
  if (G.keysOnce.has('KeyK') && !inCine && !deadKind && !sw) G.activities.togglePhoto();
  if (inCine) { /* cutscene owns the camera */ }
  else if (G.activities.photo) G.activities.updatePhoto(rdt);
  else if (G.activities.wardrobe) { G.playerChar().animate(dt, 0); }
  else if (sw) updateSwitch(rdt);
  else if (deadKind) { deadT += rdt; const ch = G.playerChar(); ch.updateDeath(rdt); if (deadT > 3.5) G.hud.fade(true); if (deadT > 4.3) respawn(); }
  else if (G.activities.photo || G.activities.wardrobe) { /* menus */ }
  else if (G.inCar()) updateDriving(dt, rdt);
  else updateOnFoot(dt, rdt);

  // idle partner
  const other = G.players[1 - G.cur]; if (!other.car && !G.social?.partnerActive() && !G.agents?.ready) other.ch.animate(dt, 0); // otherwise the off-duty protagonist animates themselves
  for (const pl of G.players) if (pl.car) { pl.ch.pos.copy(pl.car.pos); }

  G.npcs.update(dt);
  vehicleCollisions(dt);
  G.wanted.update(dt);
  checkBusted(dt);
  for (const v of G.vehicles) { v.syncVisual(dt, G.night, v === G.inCar() ? (v.brake > 0 || (G.keys.has('KeyS') && v.speed > 0.5)) : v._braking); if (v.alarm > 0) { v.alarm -= dt; v.headMat.color.setScalar(Math.floor(G.t * 4) % 2 ? 5 : 0.3); } }
  G.fx.update(dt);

  // help / missions / feed
  let help = null;
  if (!deadKind && !sw) {
    const aHelp = inCine ? null : G.animals.update(dt);
    const qHelp = inCine ? null : G.quests.update(dt);
    const actHelp = inCine ? null : G.activities.update(dt);
    const iHelp = G.interiors ? G.interiors.update(dt) : null;
    if (!inCine) G.life.update(dt); const lHelp = inCine ? null : (G.life2.update(dt) || G.life.help);
    const mHelp = inCine ? null : G.missions.update(dt); // always tick the active mission, whatever else is prompting
    help = inCine ? null : (lHelp || mHelp || qHelp || aHelp || actHelp || interactions(dt) || iHelp || eHelp || sHelp);
    if (!inCine && G.hands) { const hh = G.hands.update(dt, help); if (!help) help = hh; }
    if (!help && !G.inCar() && !lock) { const v = nearestVehicle(G.playerChar().pos, 4.6); if (v) help = v.mode === 'ai' || (v.driver && v.mode !== 'player') ? `Press <b>F</b> to carjack the ${v.m.name}.` : v.locked && v.mode === 'parked' && v.role !== 'free' && v.role !== 'player' ? `Press <b>F</b> to break into the ${v.m.name}.` : `Press <b>F</b> to drive the ${v.m.name}.`; }
    G.feed.update(dt);
  }
  G.hud.shop(null);
  G.hud.help(G.activities.photo ? null : help);
  // GPS
  routeT -= rdt; if (routeT < 0) { routeT = 0.8; const p = G.playerPos(); if (G.waypoint) { if (Math.hypot(G.waypoint.x - p.x, G.waypoint.z - p.z) < 12) { G.waypoint = null; G.route = null; } else G.route = [...trimPath(navPath(p.x, p.z, G.waypoint.x, G.waypoint.z), p.x, p.z), G.waypoint]; } else G.route = null; }
  areaT -= rdt; if (areaT < 0) { areaT = 1; const p = G.playerPos(); G.hud.area(districtName(p.x, p.z)); }
  saveT -= rdt; if (saveT < 0) { saveT = 20; G.persist(); }

  if (!sw && !inCine && !G.activities.photo) updateCamera(rdt);
  G.hud.updateBubbles(rdt, camera);
  if (!inCine) G.tutorial.update();
  floodCheck(dt);
  // aim reticle hit check
  if (G.mouse.r && !G.inCar() && G.weapon !== 'fists') { const s = castShot(0); G.retHit = !!s.ped; } else G.retHit = false;
  G.hud.update(rdt);
  G.audio.update({ inCar: !!G.inCar(), speed: G.inCar()?.speed || 0, throttle: G.inCar() ? G.inCar().throttle > 0 : false, slip: G.inCar()?.slip || 0, sirenDist: G.npcs.policeCars.reduce((m, v) => Math.min(m, v.pos.distanceTo(camera.position)), 999), beach: clamp((G.playerPos().x - (BEACH_X - 80)) / 120, 0, 1), heliDist: G.npcs.heli ? G.npcs.heli.g.position.distanceTo(camera.position) : 999, slowmo: G.slowmo < 0.8 });
  { const ins = G.interiors?.inside, pp = G.playerPos(); const moved = G._lastPP ? Math.hypot(pp.x - G._lastPP.x, pp.z - G._lastPP.z) : 0; G._lastPP = { x: pp.x, z: pp.z };
    const bch = clamp((pp.x - (BEACH_X - 80)) / 120, 0, 1);
    G.audio.scape?.update({ indoor: !!ins, space: ins ? (ins.kind === 'mall' ? 'hall' : 'room') : 'street', venue: ins ? ins.kind : null, crowd: ins?.life ? ins.life.actors.length : 0, night: G.night || 0, rain: G.weather?.rain || 0, inCar: !!G.inCar(), onFoot: !G.inCar() && moved < 2, moved, running: G.keys.has('ShiftLeft'), surface: ins ? (['house', 'safe', 'books', 'records', 'bar', 'yoga'].includes(ins.kind) ? 'wood' : 'tile') : (bch > 0.6 ? 'sand' : 'street'), beach: bch }, rdt); }
  grade.uniforms.uWasted.value = lerp(grade.uniforms.uWasted.value, deadKind ? 1 : G.hurtT > 0 ? 0.35 : 0, 1 - Math.exp(-4 * rdt)); G.hurtT = (G.hurtT || 0) - rdt;
  grade.uniforms.uSlow.value = 1 - (G.slowmo - 0.3) / 0.7;
  { const v = G.inCar(); const sp = v && !v.m.boat ? Math.abs(v.speed) : 0; grade.uniforms.uSpeed.value = lerp(grade.uniforms.uSpeed.value, clamp((sp - 22) / 30, 0, 1), 1 - Math.exp(-3 * rdt)); }
  render(rdt);
  G.keysOnce.clear(); G.mouse.lOnce = false; G.mouse.rOnce = false;
}
// Local reflection probe: a low-res cube map of the real street around the camera, refreshed a few
// times a second and used by car paint + glass (live reflections of buildings, palms, neon).
const probeRT = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const probeCam = new THREE.CubeCamera(1.5, 450, probeRT); let probeT = 0;
REFLECT.tex = probeRT.texture;
let probeFace = -1, probeTick = 0;
function updateProbe(rdt) {
  if (qName === 'low') return;
  if (probeFace < 0) { probeCam.position.copy(camera.position).setY(1.4); probeCam.update(renderer, scene); probeRT.texture.needsPMREMUpdate = true; probeFace = 0; return; }
  if ((G._frame % 4) !== 1 && !(qName === 'ultra' && G._frame % 2 === 1)) return;
  const v = G.inCar();
  if (probeFace === 0) { const at = v ? v.pos : camera.position; probeCam.position.set(at.x, 1.4, at.z); probeCam.updateMatrixWorld(true); }
  const hidden = []; if (v) { v.group.visible = false; hidden.push(v.group); }
  const pc = G.playerChar?.(); if (pc && !v) { pc.root.visible = false; hidden.push(pc.root); }
  for (const c of G.chunks || []) if (c.visible && c.userData._small) { c.visible = false; hidden.push(c); }
  for (const ch of G.CharacterClass.all) if (ch.model.visible) { ch.model.visible = false; hidden.push(ch.model); }
  const prev = renderer.getRenderTarget(), sm = renderer.shadowMap.needsUpdate, gm = probeRT.texture.generateMipmaps;
  renderer.shadowMap.needsUpdate = false; probeRT.texture.generateMipmaps = probeFace === 5 && gm;
  renderer.setRenderTarget(probeRT, probeFace); renderer.render(scene, probeCam.children[probeFace]);
  renderer.setRenderTarget(prev); renderer.shadowMap.needsUpdate = sm; probeRT.texture.generateMipmaps = gm;
  for (const h of hidden) h.visible = true;
  if (probeFace === 5) probeRT.texture.needsPMREMUpdate = true;
  probeFace = (probeFace + 1) % 6;
}
function render(rdt) {
  if (G.noRender) return;
  G._frame = (G._frame || 0) + 1;
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = qName === 'ultra' || G._frame % 2 === 0;
  if (G.chunks) cullChunks(G.chunks, camera, qName === 'low' ? 240 : qName === 'high' ? 340 : 460);
  lodCharacters(G.CharacterClass.all, camera, G.playerChar?.());
  if (G.vehicles) lodVehicles(G.vehicles, camera, (qName === 'low' ? 130 : qName === 'high' ? 170 : 260) * (G.interiors?.inside ? 0.7 : 1));
  updateProbe(rdt);
  grade.uniforms.uTime.value = G.t; grade.uniforms.uDusk.value = G.dusk;
  bloom.strength = 0.4 + G.night * 0.35 + G.dusk * 0.15; bloom.threshold = 3.0 - G.night * 1.9 - G.dusk * 0.6;
  renderer.toneMappingExposure = 0.72 + G.night * 0.4 + G.dusk * 0.14;
  composer.render(rdt);
  dynamicResolution(rdt);
}
// pick a render resolution once, a few seconds into play, from the measured frame rate (switching it live would flash the screen)
function dynamicResolution(rdt) {
  if (!G.quality || G.noRender || G.state !== 'play') return;
  _dynT += rdt; _dynN++; if (_dynT >= 1) { G.fps = Math.round(_dynN / _dynT); if (!_dynDone && G.t > 6) calibrate(G.fps); _dynT = 0; _dynN = 0; }
}
function calibrate(fps) {
  _dynDone = true; if (fps >= 50) return;
  const sc = fps < 30 ? 0.72 : fps < 40 ? 0.8 : 0.9; G.dynScale = sc; const pr = G.quality.pr * sc; renderer.setPixelRatio(pr); composer.setPixelRatio(pr); resize();
}
function setMask(ch, on) {
  if (ch.maskMesh) { ch.maskMesh.parent?.remove(ch.maskMesh); ch.maskMesh = null; }
  if (!on) return; const head = ch.bones.Head; if (!head) return;
  const ws = new THREE.Vector3(); head.getWorldScale(ws);
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.11, 0.2), new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.9 }));
  m.scale.setScalar(1 / ws.x); m.position.set(0, 0.06 / ws.x, 0.04 / ws.x); head.add(m); ch.maskMesh = m;
}

// ---------------- weapon wheel (hold Tab) ----------------
const WHEEL = ['fists', 'pistol', 'smg'];
G.wheelVec = { x: 0, y: 0 };
function weaponWheel() {
  const open = G.keys.has('Tab') && !G.inCar();
  if (open && !G.wheelOpen) { G.wheelOpen = true; G.wheelVec = { x: 0, y: 0 }; $('wheel').style.display = 'flex'; }
  if (G.wheelOpen) {
    const v = G.wheelVec; let sel = WHEEL.indexOf(G.weapon);
    if (Math.hypot(v.x, v.y) > 25) { const a = Math.atan2(v.y, v.x); sel = a < -Math.PI / 6 && a > -5 * Math.PI / 6 ? 1 : (Math.abs(a) < Math.PI / 2 ? 2 : 0); }
    G.wheelSel = sel;
    document.querySelectorAll('#wheel .ws').forEach((el, i) => el.classList.toggle('on', i === sel));
    document.querySelectorAll('#wheel .ammo').forEach((el, i) => el.textContent = i === 0 ? '∞' : G.ammo[WHEEL[i]]);
    G.slowmo = Math.min(G.slowmo, 0.35);
    if (!open) { G.wheelOpen = false; $('wheel').style.display = 'none'; if (WHEEL[G.wheelSel] !== G.weapon) { setWeapon(WHEEL[G.wheelSel]); G._wheelUsed = true; } else G._wheelUsed = true; }
  }
}
// ---------------- cars in water ----------------
function floodCheck(dt) {
  for (const v of G.vehicles) {
    if (v.m.boat) continue;
    const d = onDeck(v.pos.x, v.pos.z) ? -1 : waterDepth(v.pos.x, v.pos.z);
    if (d > 0.7) {
      if (!v.flooded) { v.flooded = true; v.health = 0; v.exploded = true; v.mode = 'parked'; if (v.ai) G.npcs.loosen?.(v); G.audio.burst('lowpass', 400, 1.5, 0.6); for (let k = 0; k < 10; k++) G.fx.emit(new THREE.Vector3(v.pos.x, WATER_Y + 0.2, v.pos.z), 0xffffff, 1, 1.2, new THREE.Vector3(rand(-2, 2), rand(1, 3), rand(-2, 2)), 2, 0.7); }
      v.vel.multiplyScalar(Math.exp(-2.5 * dt)); v.pos.x += v.vel.x * dt; v.pos.z += v.vel.y * dt;
      v.pos.y = Math.max(heightAt(v.pos.x, v.pos.z) + 0.2, v.pos.y - dt * 0.7);
      if (v === G.inCar()) { exitCar(true); G.hud.note('The car is sinking. Swim for it.'); }
    } else if (d > 0.05) v.vel.multiplyScalar(Math.exp(-1.2 * dt));
  }
}
