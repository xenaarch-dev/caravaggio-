extends Node
## Procedural sound (autoload "Audio"): every effect is synthesised at startup, so the game ships no audio files.
## Footsteps per surface, punches, gunshots, glass, crashes, horns, ladder clanks, camera shutter, cat meows and
## purring, dog barks, engine loop, and ambient beds (Atlantic surf, city hum) that follow the camera.

const RATE := 22050
var streams: Dictionary = {}
var _pool: Array[AudioStreamPlayer3D] = []
var _next: int = 0
var ambience_surf: AudioStreamPlayer
var ambience_city: AudioStreamPlayer
var _rng: RandomNumberGenerator = RandomNumberGenerator.new()

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_rng.seed = 99
	_build()
	for i in 24:
		var p: AudioStreamPlayer3D = AudioStreamPlayer3D.new()
		p.unit_size = 4.0
		p.max_distance = 120.0
		p.attenuation_model = AudioStreamPlayer3D.ATTENUATION_INVERSE_DISTANCE
		add_child(p)
		_pool.append(p)
	ambience_surf = AudioStreamPlayer.new()
	ambience_surf.stream = streams["surf"]
	ambience_surf.volume_db = -60.0
	add_child(ambience_surf)
	ambience_city = AudioStreamPlayer.new()
	ambience_city.stream = streams["city"]
	ambience_city.volume_db = -60.0
	add_child(ambience_city)
	if not Game.qa_mode:
		ambience_surf.play()
		ambience_city.play()

func _wav(samples: PackedFloat32Array, loop: bool = false) -> AudioStreamWAV:
	var bytes: PackedByteArray = PackedByteArray()
	bytes.resize(samples.size() * 2)
	for i in samples.size():
		bytes.encode_s16(i * 2, int(clampf(samples[i], -1.0, 1.0) * 32000.0))
	var w: AudioStreamWAV = AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = RATE
	w.stereo = false
	w.data = bytes
	if loop:
		w.loop_mode = AudioStreamWAV.LOOP_FORWARD
		w.loop_begin = 0
		w.loop_end = samples.size()
	return w

func _noise_burst(dur: float, decay: float, lp: float, gain: float = 0.8) -> PackedFloat32Array:
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	var y: float = 0.0
	for i in n:
		var t = float(i) / RATE
		var x = _rng.randf_range(-1.0, 1.0)
		y += (x - y) * lp
		out[i] = y * exp(-t * decay) * gain
	return out

func _tone(dur: float, f0: float, f1: float, decay: float, gain: float, harm: float = 0.3) -> PackedFloat32Array:
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	var ph: float = 0.0
	for i in n:
		var t = float(i) / RATE
		var f: float = lerpf(f0, f1, t / dur)
		ph += TAU * f / RATE
		out[i] = (sin(ph) + harm * sin(ph * 2.0) + harm * 0.5 * sin(ph * 3.0)) * exp(-t * decay) * gain
	return out

func _build() -> void:
	streams["step_concrete"] = _wav(_noise_burst(0.09, 55.0, 0.35, 0.55))
	streams["step_sand"] = _wav(_noise_burst(0.14, 28.0, 0.12, 0.4))
	streams["step_grass"] = _wav(_noise_burst(0.12, 35.0, 0.2, 0.35))
	streams["step_metal"] = _wav(_mix(_noise_burst(0.08, 60.0, 0.6, 0.4), _tone(0.25, 620.0, 600.0, 18.0, 0.25, 0.6)))
	streams["step_wood"] = _wav(_mix(_noise_burst(0.08, 50.0, 0.3, 0.45), _tone(0.12, 180.0, 150.0, 30.0, 0.35)))
	streams["punch"] = _wav(_mix(_noise_burst(0.12, 40.0, 0.25, 0.9), _tone(0.12, 90.0, 50.0, 30.0, 0.7)))
	streams["gunshot"] = _wav(_mix(_noise_burst(0.5, 11.0, 0.7, 1.0), _tone(0.2, 140.0, 40.0, 20.0, 0.8)))
	# weapons: distinct bodies so each gun reads by ear (pistol crack, smg rattle, shotgun boom)
	streams["pistol"] = _wav(_mix(_noise_burst(0.35, 16.0, 0.8, 1.0), _tone(0.12, 220.0, 60.0, 28.0, 0.7)))
	streams["smg"] = _wav(_mix(_noise_burst(0.16, 30.0, 0.75, 0.9), _tone(0.08, 260.0, 90.0, 40.0, 0.5)))
	streams["shotgun"] = _wav(_mix(_noise_burst(0.9, 6.5, 0.45, 1.0), _tone(0.35, 110.0, 32.0, 9.0, 1.0)))
	streams["dry_fire"] = _wav(_mix(_noise_burst(0.03, 150.0, 0.95, 0.4), _tone(0.04, 2400.0, 2000.0, 80.0, 0.2)))
	streams["reload"] = _wav(_mix(_tone(0.09, 900.0, 700.0, 40.0, 0.3, 0.9), _noise_burst(0.12, 45.0, 0.7, 0.5)))
	streams["ricochet"] = _wav(_tone(0.35, 3400.0, 1500.0, 9.0, 0.22, 0.2))
	streams["impact_soft"] = _wav(_noise_burst(0.07, 70.0, 0.3, 0.6))
	streams["impact_metal"] = _wav(_mix(_noise_burst(0.05, 90.0, 0.8, 0.5), _tone(0.3, 1900.0, 1750.0, 14.0, 0.3, 0.7)))
	streams["explosion"] = _wav(_mix(_noise_burst(2.2, 2.4, 0.25, 1.0), _tone(1.2, 70.0, 22.0, 3.0, 1.0)))
	streams["fire_loop"] = _wav(_noise_burst(2.0, 0.0, 0.15, 0.35), true)
	streams["hit_marker"] = _wav(_tone(0.05, 1500.0, 1500.0, 60.0, 0.25))
	streams["swing"] = _wav(_noise_burst(0.18, 16.0, 0.1, 0.45))
	streams["water_spray"] = _wav(_noise_burst(2.0, 0.0, 0.6, 0.3), true)
	streams["glass"] = _wav(_mix(_noise_burst(0.3, 14.0, 0.95, 0.5), _tone(0.4, 3200.0, 2800.0, 9.0, 0.25, 0.8)))
	streams["crash"] = _wav(_mix(_noise_burst(0.7, 6.0, 0.5, 1.0), _tone(0.5, 70.0, 40.0, 6.0, 0.6)))
	streams["whoosh"] = _wav(_noise_burst(0.25, 9.0, 0.08, 0.6))
	streams["shutter"] = _wav(_mix(_noise_burst(0.03, 120.0, 0.9, 0.6), _tone(0.05, 1800.0, 1500.0, 60.0, 0.2)))
	streams["ladder"] = _wav(_mix(_tone(0.6, 410.0, 405.0, 7.0, 0.35, 0.9), _noise_burst(0.1, 40.0, 0.5, 0.5)))
	streams["horn"] = _wav(_mix(_tone(0.55, 410.0, 410.0, 0.8, 0.35, 0.7), _tone(0.55, 520.0, 520.0, 0.8, 0.3, 0.7)))
	streams["cash"] = _wav(_mix(_tone(0.12, 1300.0, 1300.0, 18.0, 0.3), _tone(0.3, 1760.0, 1760.0, 9.0, 0.3)))
	streams["achievement"] = _wav(_mix(_tone(0.6, 660.0, 660.0, 4.0, 0.25), _tone(0.6, 990.0, 990.0, 4.0, 0.2)))
	streams["meow"] = _wav(_meow())
	streams["bark"] = _wav(_bark())
	streams["purr"] = _wav(_purr(), true)
	streams["engine"] = _wav(_engine(), true)
	streams["surf"] = _wav(_surf(), true)
	streams["city"] = _wav(_city(), true)

func _mix(a: PackedFloat32Array, b: PackedFloat32Array) -> PackedFloat32Array:
	var n: int = maxi(a.size(), b.size())
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	for i in n:
		out[i] = (a[i] if i < a.size() else 0.0) + (b[i] if i < b.size() else 0.0)
	return out

func _meow() -> PackedFloat32Array:
	# rising-falling pitch with a vowel-ish formant: "mi-AOW"
	var dur: float = 0.7
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	var ph: float = 0.0
	for i in n:
		var t = float(i) / RATE
		var u = t / dur
		var f = 520.0 + 420.0 * sin(PI * minf(u * 1.3, 1.0)) - 180.0 * u
		ph += TAU * f / RATE
		var env = smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.7, 1.0, u))
		var formant = 0.6 + 0.4 * sin(TAU * 3.0 * u)
		out[i] = (sin(ph) * 0.6 + sin(ph * 2.0) * 0.3 * formant + sin(ph * 3.0) * 0.15) * env * 0.5
	return out

func _bark() -> PackedFloat32Array:
	var out = _mix(_tone(0.22, 420.0, 260.0, 12.0, 0.6, 0.8), _noise_burst(0.2, 18.0, 0.4, 0.35))
	return out

func _purr() -> PackedFloat32Array:
	# ~25 Hz amplitude-modulated low rumble, alternating inhale/exhale every ~1 s
	var dur: float = 2.0
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	var y: float = 0.0
	for i in n:
		var t = float(i) / RATE
		var x = _rng.randf_range(-1.0, 1.0)
		y += (x - y) * 0.06
		var am = 0.5 + 0.5 * sin(TAU * 26.0 * t)
		var breath = 0.65 + 0.35 * sin(TAU * 0.5 * t)
		out[i] = y * am * breath * 2.2 + sin(TAU * 26.0 * t) * 0.08 * breath
	return out

func _engine() -> PackedFloat32Array:
	var dur: float = 1.0
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	for i in n:
		var t = float(i) / RATE
		var f: float = 55.0
		var s = sin(TAU * f * t) * 0.5 + sin(TAU * f * 2.0 * t) * 0.3 + sin(TAU * f * 3.0 * t) * 0.15 + sin(TAU * f * 0.5 * t) * 0.2
		s += _rng.randf_range(-1.0, 1.0) * 0.06
		out[i] = s * 0.45
	return out

func _surf() -> PackedFloat32Array:
	var dur: float = 9.0
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	var y: float = 0.0
	var y2: float = 0.0
	for i in n:
		var t = float(i) / RATE
		var x = _rng.randf_range(-1.0, 1.0)
		y += (x - y) * 0.05
		y2 += (x - y2) * 0.3
		var wave: float = pow(0.5 + 0.5 * sin(TAU * t / 4.5 - 1.2), 3.0)
		out[i] = (y * 1.6 + y2 * 0.35 * wave) * (0.35 + 0.65 * wave) * 0.7
	# crossfade the loop seam
	var fade: int = int(0.3 * RATE)
	for i in fade:
		var a = float(i) / fade
		out[i] = out[i] * a + out[n - fade + i] * (1.0 - a)
	return out

func _city() -> PackedFloat32Array:
	var dur: float = 6.0
	var n: int = int(dur * RATE)
	var out: PackedFloat32Array = PackedFloat32Array()
	out.resize(n)
	var y: float = 0.0
	for i in n:
		var t = float(i) / RATE
		var x = _rng.randf_range(-1.0, 1.0)
		y += (x - y) * 0.02
		out[i] = y * 1.8 + sin(TAU * 60.0 * t) * 0.01
	var fade: int = int(0.3 * RATE)
	for i in fade:
		var a = float(i) / fade
		out[i] = out[i] * a + out[n - fade + i] * (1.0 - a)
	return out

func engine_stream() -> AudioStream:
	return streams["engine"]

func play_at(name: String, pos: Vector3, volume_db: float = 0.0, pitch: float = 1.0) -> AudioStreamPlayer3D:
	if not streams.has(name) or _pool.is_empty():
		return null
	var p = _pool[_next]
	_next = (_next + 1) % _pool.size()
	p.stream = streams[name]
	p.global_position = pos
	p.volume_db = volume_db
	p.pitch_scale = pitch * _rng.randf_range(0.94, 1.06)
	p.play()
	return p

func play_ui(name: String) -> void:
	var cam = get_viewport().get_camera_3d()
	play_at(name, cam.global_position if cam else Vector3.ZERO, -4.0)

func footstep(pos: Vector3, surface: String) -> void:
	var key: String = "step_concrete"
	match surface:
		"sand": key = "step_sand"
		"terrain": key = "step_grass"
		"pier": key = "step_wood"
		"roof", "parapet": key = "step_concrete"
	if surface.begins_with("vehicle") or surface == "ladder":
		key = "step_metal"
	play_at(key, pos, -16.0)

## Called each frame by main with the camera position: blend surf vs city by distance to the beach.
func update_ambience(cam: Vector3, world: WorldData) -> void:
	if world == null or not ambience_surf.playing:
		return
	var near_sea: float = 0.0
	for dx in [-60.0, 0.0, 60.0]:
		if world.terrain_height(cam.x + 80.0 + dx, cam.z) < world.water_y - 0.3:
			near_sea = 1.0
	if world.terrain_height(cam.x, cam.z) < -0.05:
		near_sea = 1.0
	var target_s: float = lerpf(-34.0, -14.0, near_sea)
	var target_c: float = lerpf(-20.0, -32.0, near_sea)
	ambience_surf.volume_db = lerpf(ambience_surf.volume_db, target_s, 0.02)
	ambience_city.volume_db = lerpf(ambience_city.volume_db, target_c, 0.02)
