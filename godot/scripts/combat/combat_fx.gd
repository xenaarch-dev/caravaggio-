class_name CombatFX
extends Node3D
## Combat feedback: muzzle flashes, tracers, impact sparks / dust / blood, bullet-hole and scorch decals,
## glass shards, explosions with area damage, persistent smoke and fire emitters, and hit-stop.
## One instance lives under main; reach it through CombatFX.inst. Everything is pooled or self-freeing
## and capped, so a long firefight cannot pile up nodes.

static var inst: CombatFX = null

const MAX_DECALS := 96
const MAX_LIVE_FX := 48
const STOP_TIME := {0: 0.035, 1: 0.065, 2: 0.12}     # hit-stop tiers: small, medium, large
const STOP_SCALE := 0.05

var _decals: Array[Decal] = []
var _decal_i: int = 0
var _live: int = 0
var _hole_tex: ImageTexture
var _scorch_tex: ImageTexture
var _blood_tex: ImageTexture
var _flash_tex: ImageTexture
var _smoke_tex: ImageTexture
var _mat_spark: StandardMaterial3D
var _mat_dust: StandardMaterial3D
var _mat_blood: StandardMaterial3D
var _mat_glass: StandardMaterial3D
var _mat_fire: StandardMaterial3D
var _mat_smoke: StandardMaterial3D
var _mat_flash: StandardMaterial3D
var _mat_tracer: StandardMaterial3D
var _mat_debris: StandardMaterial3D
var _stop_until_ms: int = 0
var _stopped: bool = false

func _ready() -> void:
	inst = self
	name = "CombatFX"
	process_mode = Node.PROCESS_MODE_ALWAYS
	_hole_tex = _radial_tex(64, Color(0.05, 0.05, 0.05, 1.0), Color(0.25, 0.24, 0.22, 0.0), 0.28, 0.5, 0.35)
	_scorch_tex = _radial_tex(128, Color(0.02, 0.02, 0.02, 0.95), Color(0.1, 0.09, 0.08, 0.0), 0.15, 0.5, 0.6)
	_blood_tex = _radial_tex(64, Color(0.28, 0.0, 0.01, 0.95), Color(0.2, 0.0, 0.0, 0.0), 0.2, 0.5, 0.75)
	_flash_tex = _radial_tex(64, Color(1.0, 0.95, 0.75, 1.0), Color(1.0, 0.5, 0.1, 0.0), 0.05, 0.5, 0.2)
	_smoke_tex = _radial_tex(64, Color(1, 1, 1, 0.8), Color(1, 1, 1, 0.0), 0.0, 0.5, 0.5)
	_mat_spark = _unshaded(Color(1.0, 0.72, 0.3), 6.0)
	_mat_tracer = _unshaded(Color(1.0, 0.85, 0.55), 4.0)
	_mat_flash = _billboard(_flash_tex, Color(1.0, 0.85, 0.55), true, 5.0)
	_mat_fire = _billboard(_smoke_tex, Color(1.0, 0.55, 0.18), true, 4.0)
	_mat_smoke = _billboard(_smoke_tex, Color(0.16, 0.15, 0.14, 0.75), false, 0.0)
	_mat_dust = _billboard(_smoke_tex, Color(0.72, 0.68, 0.6, 0.6), false, 0.0)
	_mat_blood = StandardMaterial3D.new()
	_mat_blood.albedo_color = Color(0.4, 0.0, 0.02)
	_mat_blood.roughness = 0.3
	_mat_glass = StandardMaterial3D.new()
	_mat_glass.albedo_color = Color(0.75, 0.88, 0.92, 0.7)
	_mat_glass.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	_mat_glass.metallic = 0.6
	_mat_glass.roughness = 0.05
	_mat_debris = StandardMaterial3D.new()
	_mat_debris.albedo_color = Color(0.2, 0.19, 0.18)
	_mat_debris.roughness = 0.9
	for i in MAX_DECALS:
		var d: Decal = Decal.new()
		d.visible = false
		d.cull_mask = 1
		d.distance_fade_enabled = true
		d.distance_fade_begin = 60.0
		d.distance_fade_length = 20.0
		add_child(d)
		_decals.append(d)

func _process(_delta: float) -> void:
	if _stopped and Time.get_ticks_msec() >= _stop_until_ms:
		_stopped = false
		Engine.time_scale = 1.0

# ---------------------------------------------------------------------------- hit-stop
## Freeze-frame on impact: tier 0 small (any hit), 1 medium (kill, headshot, combo finisher), 2 large (explosion).
static func hit_stop(tier: int) -> void:
	if inst == null or Game.qa_mode or get_tree_paused() or not bool(Game.settings.get("hit_stop", true)):
		return
	var ms: int = int(float(STOP_TIME.get(tier, 0.035)) * 1000.0)
	inst._stop_until_ms = maxi(inst._stop_until_ms, Time.get_ticks_msec() + ms)
	inst._stopped = true
	Engine.time_scale = STOP_SCALE

static func get_tree_paused() -> bool:
	return inst != null and inst.is_inside_tree() and inst.get_tree().paused

static func trauma(amount: float, at: Vector3 = Vector3.INF) -> void:
	if inst == null or not inst.is_inside_tree():
		return
	var cam: Camera3D = inst.get_viewport().get_camera_3d()
	if cam == null or not (cam.get_parent() is CameraRig):
		return
	var a: float = amount
	if at != Vector3.INF:
		a *= clampf(1.0 - cam.global_position.distance_to(at) / 60.0, 0.0, 1.0)
	if a > 0.01:
		(cam.get_parent() as CameraRig).add_trauma(a)

# ---------------------------------------------------------------------------- shots
func muzzle_flash(pos: Vector3, dir: Vector3, big: bool = false) -> void:
	if not _budget():
		return
	var root: Node3D = Node3D.new()
	add_child(root)
	root.global_position = pos
	var q: MeshInstance3D = MeshInstance3D.new()
	var qm: QuadMesh = QuadMesh.new()
	var s: float = 0.55 if big else 0.32
	qm.size = Vector2(s, s)
	q.mesh = qm
	q.material_override = _mat_flash
	q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	q.rotation.z = randf() * TAU
	root.add_child(q)
	var l: OmniLight3D = OmniLight3D.new()
	l.light_color = Color(1.0, 0.78, 0.45)
	l.light_energy = 7.0 if big else 4.5
	l.omni_range = 7.0 if big else 5.0
	l.shadow_enabled = false
	l.position = dir * 0.1
	root.add_child(l)
	_free_after(root, 0.05)

func tracer(from: Vector3, to: Vector3) -> void:
	var d: float = from.distance_to(to)
	if d < 3.0 or not _budget():
		return
	var mi: MeshInstance3D = MeshInstance3D.new()
	var bm: BoxMesh = BoxMesh.new()
	var seg: float = minf(6.0, d * 0.5)
	bm.size = Vector3(0.018, 0.018, seg)
	mi.mesh = bm
	mi.material_override = _mat_tracer
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mi)
	var dir: Vector3 = (to - from) / d
	var start: Vector3 = from + dir * (seg * 0.5 + 0.6)
	var finish: Vector3 = to - dir * seg * 0.5
	mi.global_position = start
	if absf(dir.dot(Vector3.UP)) < 0.99:
		mi.look_at(to, Vector3.UP)
	var t: float = clampf(d / 650.0, 0.02, 0.3)
	var tw: Tween = mi.create_tween()
	tw.tween_property(mi, "global_position", finish, t)
	tw.tween_callback(mi.queue_free)
	tw.tween_callback(_release)

## Bullet impact on a surface. kind: "concrete", "metal", "glass", "flesh", "wood", "sand", "water", "foliage".
func impact(pos: Vector3, normal: Vector3, kind: String, decal: bool = true) -> void:
	match kind:
		"flesh":
			_burst(pos, normal, 9, 0.35, Vector2(1.5, 4.0), 9.8, _droplet_mesh(0.025), _mat_blood, 30.0)
			Audio.play_at("impact_soft", pos, -4.0)
			blood_splat(pos)
		"metal":
			_burst(pos, normal, 16, 0.3, Vector2(5.0, 11.0), 9.8, _streak_mesh(), _mat_spark, 40.0, true)
			Audio.play_at("impact_metal", pos, -3.0)
			if randf() < 0.25:
				Audio.play_at("ricochet", pos, -6.0)
		"glass":
			glass(pos, -normal, 0.6)
		"water":
			_burst(pos, Vector3.UP, 14, 0.6, Vector2(2.0, 5.0), 9.8, _droplet_mesh(0.04), _mat_glass, 18.0)
		"sand", "foliage":
			_burst(pos, normal, 8, 0.6, Vector2(1.0, 3.0), 4.0, _quad(0.3), _mat_dust, 35.0, false, true)
		_:
			_burst(pos, normal, 7, 0.22, Vector2(4.0, 9.0), 9.8, _streak_mesh(), _mat_spark, 30.0, true)
			_burst(pos, normal, 6, 0.7, Vector2(0.6, 1.8), 1.0, _quad(0.35), _mat_dust, 25.0, false, true)
			_burst(pos, normal, 5, 0.6, Vector2(2.0, 5.0), 9.8, _box_mesh(0.025), _mat_debris, 35.0)
			Audio.play_at("impact_soft", pos, -8.0, 1.4)
			if randf() < 0.12:
				Audio.play_at("ricochet", pos, -8.0)
	if decal and kind != "flesh" and kind != "water":
		place_decal(pos, normal, _hole_tex, randf_range(0.09, 0.14), 40.0)

func place_decal(pos: Vector3, normal: Vector3, tex: Texture2D, size: float, life: float) -> void:
	var d: Decal = _decals[_decal_i]
	_decal_i = (_decal_i + 1) % MAX_DECALS
	d.texture_albedo = tex
	d.size = Vector3(size, 0.25, size)
	var n: Vector3 = normal.normalized() if normal.length_squared() > 0.01 else Vector3.UP
	var x: Vector3 = n.cross(Vector3.UP) if absf(n.dot(Vector3.UP)) < 0.95 else n.cross(Vector3.FORWARD)
	x = x.normalized()
	var z: Vector3 = x.cross(n).normalized()
	d.global_transform = Transform3D(Basis(x, n, z).rotated(n, randf() * TAU), pos)
	d.modulate = Color(1, 1, 1, 1)
	d.visible = true
	if d.has_meta("tw"):
		var old: Tween = d.get_meta("tw") as Tween
		if old != null and old.is_valid():
			old.kill()
	if life > 0.0:
		var tw: Tween = d.create_tween()
		d.set_meta("tw", tw)
		tw.tween_interval(life)
		tw.tween_property(d, "modulate:a", 0.0, 3.0)
		tw.tween_callback(d.hide)

func blood_splat(pos: Vector3) -> void:
	# project onto the ground below the hit
	var space: PhysicsDirectSpaceState3D = get_world_3d().direct_space_state
	var q: PhysicsRayQueryParameters3D = PhysicsRayQueryParameters3D.create(pos, pos + Vector3(0, -3.0, 0), 1)
	var hit: Dictionary = space.intersect_ray(q)
	if not hit.is_empty():
		place_decal(hit["position"], hit["normal"], _blood_tex, randf_range(0.5, 0.9), 60.0)

func glass(pos: Vector3, dir: Vector3, amount: float = 1.0) -> void:
	_burst(pos, dir.normalized() + Vector3(0, 0.3, 0), int(28 * amount) + 4, 0.9, Vector2(1.5, 4.5), 9.8, _box_mesh(0.04), _mat_glass, 55.0)
	Audio.play_at("glass", pos, -2.0)

# ---------------------------------------------------------------------------- explosions
## Area explosion: fireball, smoke column, debris, scorch mark, light flash, falloff damage and impulses.
func explosion(pos: Vector3, radius: float = 7.0, damage: float = 140.0, source: Node = null) -> void:
	Audio.play_at("explosion", pos, 6.0)
	hit_stop(2)
	trauma(0.85, pos)
	var root: Node3D = Node3D.new()
	add_child(root)
	root.global_position = pos
	var l: OmniLight3D = OmniLight3D.new()
	l.light_color = Color(1.0, 0.62, 0.25)
	l.light_energy = 22.0
	l.omni_range = radius * 3.0
	l.shadow_enabled = true
	root.add_child(l)
	var tw: Tween = l.create_tween()
	tw.tween_property(l, "light_energy", 0.0, 0.9).set_ease(Tween.EASE_OUT).set_trans(Tween.TRANS_EXPO)
	_burst(pos, Vector3.UP, 40, 0.9, Vector2(3.0, 10.0), -1.5, _quad(1.6), _mat_fire, 80.0, false, true, root)
	_burst(pos, Vector3.UP, 26, 4.5, Vector2(1.0, 4.0), -0.8, _quad(3.2), _mat_smoke, 50.0, false, true, root)
	_burst(pos, Vector3.UP, 30, 2.2, Vector2(6.0, 16.0), 9.8, _box_mesh(0.12), _mat_debris, 70.0, false, false, root)
	_burst(pos, Vector3.UP, 30, 0.5, Vector2(8.0, 20.0), 9.8, _streak_mesh(), _mat_spark, 90.0, true, false, root)
	_free_after(root, 5.0)
	var space: PhysicsDirectSpaceState3D = get_world_3d().direct_space_state
	var down: PhysicsRayQueryParameters3D = PhysicsRayQueryParameters3D.create(pos + Vector3.UP, pos + Vector3(0, -4.0, 0), 1)
	var g: Dictionary = space.intersect_ray(down)
	if not g.is_empty():
		place_decal(g["position"], g["normal"], _scorch_tex, radius * 0.8, 120.0)
	var sq: PhysicsShapeQueryParameters3D = PhysicsShapeQueryParameters3D.new()
	var sph: SphereShape3D = SphereShape3D.new()
	sph.radius = radius
	sq.shape = sph
	sq.transform = Transform3D(Basis(), pos)
	sq.collision_mask = (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5) | (1 << 6)
	var seen: Dictionary = {}
	for r: Dictionary in space.intersect_shape(sq, 48):
		var c: Object = r["collider"]
		if c == null or seen.has(c):
			continue
		seen[c] = true
		var n3: Node3D = c as Node3D
		if n3 == null:
			continue
		var to: Vector3 = n3.global_position - pos
		var dist: float = to.length()
		var fall: float = clampf(1.0 - dist / radius, 0.0, 1.0)
		var push: Vector3 = (to.normalized() + Vector3(0, 0.7, 0)).normalized() * (6.0 + 14.0 * fall)
		if n3.has_method("take_hit"):
			n3.call("take_hit", damage * fall * fall + 8.0 * fall, push, source if source != null else self)
		elif n3 is RigidBody3D:
			(n3 as RigidBody3D).apply_central_impulse(push * (n3 as RigidBody3D).mass * 0.6)

## Persistent emitters for burning wrecks and damaged engines. Returns the node so the owner can free it.
func attach_smoke(parent: Node3D, offset: Vector3, thick: float) -> CPUParticles3D:
	var p: CPUParticles3D = _emitter(16, 2.6, _quad(1.4), _mat_smoke, 12.0, Vector2(1.0, 2.5), -0.9)
	p.scale_amount_min = 0.6 + thick
	p.scale_amount_max = 1.4 + thick * 2.0
	parent.add_child(p)
	p.position = offset
	return p

func attach_fire(parent: Node3D, offset: Vector3) -> CPUParticles3D:
	var p: CPUParticles3D = _emitter(24, 0.7, _quad(0.9), _mat_fire, 18.0, Vector2(1.0, 2.8), -2.0)
	parent.add_child(p)
	p.position = offset
	var l: OmniLight3D = OmniLight3D.new()
	l.light_color = Color(1.0, 0.55, 0.2)
	l.light_energy = 3.0
	l.omni_range = 6.0
	p.add_child(l)
	return p

# ---------------------------------------------------------------------------- particle helpers
func _burst(pos: Vector3, dir: Vector3, amount: int, life: float, vel: Vector2, grav: float, mesh: Mesh, mat: Material,
		spread: float, align: bool = false, grow: bool = false, parent: Node3D = null) -> void:
	if parent == null and not _budget():
		return
	var p: CPUParticles3D = CPUParticles3D.new()
	p.amount = maxi(1, amount)
	p.lifetime = life
	p.one_shot = true
	p.explosiveness = 0.95
	p.randomness = 0.6
	p.mesh = mesh
	p.material_override = mat
	p.direction = dir.normalized() if dir.length_squared() > 0.001 else Vector3.UP
	p.spread = spread
	p.initial_velocity_min = vel.x
	p.initial_velocity_max = vel.y
	p.gravity = Vector3(0, -grav, 0)
	p.damping_min = 1.0
	p.damping_max = 3.0
	p.particle_flag_align_y = align
	p.angle_min = 0.0
	p.angle_max = 360.0
	if grow:
		var c: Curve = Curve.new()
		c.add_point(Vector2(0.0, 0.4))
		c.add_point(Vector2(1.0, 1.6))
		p.scale_amount_curve = c
		var g: Gradient = Gradient.new()
		g.set_color(0, Color(1, 1, 1, 1))
		g.set_color(1, Color(1, 1, 1, 0))
		p.color_ramp = g
	p.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	if parent != null:
		parent.add_child(p)
		p.global_position = pos
		p.emitting = true
		return
	add_child(p)
	p.global_position = pos
	p.emitting = true
	_free_after(p, life + 0.4)

func _emitter(amount: int, life: float, mesh: Mesh, mat: Material, spread: float, vel: Vector2, grav: float) -> CPUParticles3D:
	var p: CPUParticles3D = CPUParticles3D.new()
	p.amount = amount
	p.lifetime = life
	p.mesh = mesh
	p.material_override = mat
	p.direction = Vector3.UP
	p.spread = spread
	p.initial_velocity_min = vel.x
	p.initial_velocity_max = vel.y
	p.gravity = Vector3(0.4, -grav, 0.0)
	p.angle_max = 360.0
	var c: Curve = Curve.new()
	c.add_point(Vector2(0.0, 0.5))
	c.add_point(Vector2(1.0, 1.8))
	p.scale_amount_curve = c
	var g: Gradient = Gradient.new()
	g.set_color(0, Color(1, 1, 1, 0.9))
	g.set_color(1, Color(1, 1, 1, 0))
	p.color_ramp = g
	p.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	p.emitting = true
	return p

func _budget() -> bool:
	if _live >= MAX_LIVE_FX:
		return false
	_live += 1
	return true

func _release() -> void:
	_live = maxi(0, _live - 1)

func _free_after(n: Node, t: float) -> void:
	var timer: SceneTreeTimer = get_tree().create_timer(t, true, false, true)
	timer.timeout.connect(n.queue_free)
	timer.timeout.connect(_release)

# ---------------------------------------------------------------------------- meshes, materials, textures
var _mesh_cache: Dictionary = {}

func _quad(s: float) -> Mesh:
	var k: String = "q%.2f" % s
	if not _mesh_cache.has(k):
		var m: QuadMesh = QuadMesh.new()
		m.size = Vector2(s, s)
		_mesh_cache[k] = m
	return _mesh_cache[k]

func _box_mesh(s: float) -> Mesh:
	var k: String = "b%.3f" % s
	if not _mesh_cache.has(k):
		var m: BoxMesh = BoxMesh.new()
		m.size = Vector3(s, s * 0.4, s * 1.3)
		_mesh_cache[k] = m
	return _mesh_cache[k]

func _droplet_mesh(r: float) -> Mesh:
	var k: String = "d%.3f" % r
	if not _mesh_cache.has(k):
		var m: SphereMesh = SphereMesh.new()
		m.radius = r
		m.height = r * 2.0
		m.radial_segments = 6
		m.rings = 3
		_mesh_cache[k] = m
	return _mesh_cache[k]

func _streak_mesh() -> Mesh:
	if not _mesh_cache.has("streak"):
		var m: BoxMesh = BoxMesh.new()
		m.size = Vector3(0.012, 0.11, 0.012)
		_mesh_cache["streak"] = m
	return _mesh_cache["streak"]

func _unshaded(c: Color, energy: float) -> StandardMaterial3D:
	var m: StandardMaterial3D = StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.albedo_color = c
	m.emission_enabled = true
	m.emission = c
	m.emission_energy_multiplier = energy
	return m

func _billboard(tex: Texture2D, c: Color, additive: bool, energy: float) -> StandardMaterial3D:
	var m: StandardMaterial3D = StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED if additive else BaseMaterial3D.SHADING_MODE_PER_PIXEL
	m.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES
	m.albedo_texture = tex
	m.albedo_color = c
	m.vertex_color_use_as_albedo = true
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.blend_mode = BaseMaterial3D.BLEND_MODE_ADD if additive else BaseMaterial3D.BLEND_MODE_MIX
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	if additive and energy > 0.0:
		m.emission_enabled = true
		m.emission = c
		m.emission_energy_multiplier = energy
	return m

## Radial gradient texture with a ragged edge (bullet holes, scorch marks, blood, flashes, smoke puffs).
func _radial_tex(size: int, inner: Color, outer: Color, r0: float, r1: float, ragged: float) -> ImageTexture:
	var img: Image = Image.create(size, size, false, Image.FORMAT_RGBA8)
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = size * 31 + int(r1 * 100.0)
	var lobes: PackedFloat32Array = PackedFloat32Array()
	for i in 12:
		lobes.append(rng.randf_range(1.0 - ragged * 0.4, 1.0))
	for y in size:
		for x in size:
			var p: Vector2 = (Vector2(x, y) + Vector2(0.5, 0.5)) / float(size) - Vector2(0.5, 0.5)
			var ang: float = (atan2(p.y, p.x) + PI) / TAU * 12.0
			var i0: int = int(ang) % 12
			var lobe: float = lerpf(lobes[i0], lobes[(i0 + 1) % 12], ang - floorf(ang))
			var d: float = p.length() / lobe
			var t: float = clampf((d - r0) / maxf(r1 - r0, 0.001), 0.0, 1.0)
			img.set_pixel(x, y, inner.lerp(outer, t))
	return ImageTexture.create_from_image(img)
