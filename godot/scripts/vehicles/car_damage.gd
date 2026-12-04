class_name CarDamage
extends Node
## Visual and mechanical car damage: crumples the body mesh at the impact point, shatters windows,
## smokes when hurt, catches fire when critical, and explodes into a burnt-out wreck at zero health.
## Meshes are duplicated on first damage so other cars sharing the same model stay pristine.

var car: Car
var _meshes: Array[MeshInstance3D] = []
var _unique: bool = false
var _smoke: CPUParticles3D = null
var _fire: CPUParticles3D = null
var _fire_sound: AudioStreamPlayer3D = null
var _windows_left: int = 4
var _burn_t: float = -1.0
var wrecked: bool = false
var _charred: StandardMaterial3D

func setup(c: Car) -> void:
	car = c
	name = "Damage"
	if car.model:
		for n: Node in car.model.find_children("*", "MeshInstance3D", true, false):
			if not String(n.name).begins_with("wheel"):
				_meshes.append(n as MeshInstance3D)

func _process(delta: float) -> void:
	if car == null or wrecked:
		return
	if _burn_t >= 0.0:
		_burn_t -= delta
		if _burn_t <= 0.0:
			explode()

## Crash: deform toward the car centre around the point the car was moving into.
func impact(prev_vel: Vector3, strength: float) -> void:
	if car == null or prev_vel.length_squared() < 0.01:
		return
	var local_dir: Vector3 = (car.global_transform.basis.inverse() * prev_vel).normalized()
	var L: float = float(car.info.get("L", 4.6))
	var W: float = float(car.info.get("W", 2.0))
	var H: float = float(car.info.get("H", 1.5))
	# point on the body box along the travel direction (front bumper for head-on hits, a door for T-bones)
	var half: Vector3 = Vector3(W * 0.5, H * 0.5, L * 0.5)
	var centre: Vector3 = Vector3(0, H * 0.45, 0)
	var t: float = 1e9
	for ax in 3:
		var comp: float = local_dir[ax]
		if absf(comp) > 0.001:
			t = minf(t, half[ax] / absf(comp))
	var p_car: Vector3 = centre + local_dir * t
	deform(p_car, -local_dir, clampf(strength / 28.0, 0.05, 0.42), clampf(0.6 + strength / 20.0, 0.7, 1.8))
	if strength > 14.0:
		glass_hit(car.global_transform * p_car, prev_vel.normalized())

## Push vertices within `radius` of `p_car` (car space) along `inward` by up to `depth` metres.
func deform(p_car: Vector3, inward: Vector3, depth: float, radius: float) -> void:
	if not _unique:
		_unique = true
		for mi: MeshInstance3D in _meshes:
			if mi.mesh is ArrayMesh:
				mi.mesh = (mi.mesh as ArrayMesh).duplicate()
	var car_xf: Transform3D = car.global_transform
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = int(p_car.x * 1000.0) ^ int(p_car.z * 777.0)
	for mi: MeshInstance3D in _meshes:
		var am: ArrayMesh = mi.mesh as ArrayMesh
		if am == null:
			continue
		var to_mesh: Transform3D = mi.global_transform.affine_inverse() * car_xf
		var p: Vector3 = to_mesh * p_car
		var dir: Vector3 = (to_mesh.basis * inward).normalized()
		var scale_f: float = (to_mesh.basis * Vector3(1, 0, 0)).length()
		var r: float = radius * scale_f
		var dep: float = depth * scale_f
		var surfaces: Array = []
		var changed: bool = false
		for si in am.get_surface_count():
			var arrays: Array = am.surface_get_arrays(si)
			var verts: PackedVector3Array = arrays[Mesh.ARRAY_VERTEX]
			for vi in verts.size():
				var d: float = verts[vi].distance_to(p)
				if d < r:
					var f: float = 1.0 - d / r
					var crumple: float = 0.75 + 0.5 * sin(verts[vi].x * 23.0 + verts[vi].y * 17.0 + verts[vi].z * 29.0)
					verts[vi] += dir * dep * f * f * crumple
					changed = true
			arrays[Mesh.ARRAY_VERTEX] = verts
			surfaces.append([am.surface_get_primitive_type(si), arrays, am.surface_get_material(si), am.surface_get_name(si)])
		if not changed:
			continue
		am.clear_surfaces()
		for sd: Array in surfaces:
			am.add_surface_from_arrays(sd[0], sd[1])
			var idx: int = am.get_surface_count() - 1
			if sd[2] != null:
				am.surface_set_material(idx, sd[2])
			am.surface_set_name(idx, sd[3])

func glass_hit(pos: Vector3, dir: Vector3) -> void:
	if _windows_left <= 0:
		return
	_windows_left -= 1
	if CombatFX.inst:
		CombatFX.inst.glass(pos, dir, 0.8)

## Called whenever health changes: smoke below 50, fire below 20, a short burn then explosion at 0.
func on_health(hp: float) -> void:
	if wrecked or car == null:
		return
	var L: float = float(car.info.get("L", 4.6))
	var H: float = float(car.info.get("H", 1.5))
	var hood: Vector3 = Vector3(0, H * 0.75, -L * 0.36)
	if hp < 50.0 and _smoke == null and CombatFX.inst:
		_smoke = CombatFX.inst.attach_smoke(car, hood, 0.0)
	if hp < 20.0 and _fire == null and CombatFX.inst:
		_fire = CombatFX.inst.attach_fire(car, hood + Vector3(0, 0.1, 0))
		_fire_sound = AudioStreamPlayer3D.new()
		_fire_sound.stream = Audio.streams.get("fire_loop")
		_fire_sound.unit_size = 4.0
		_fire_sound.max_distance = 50.0
		car.add_child(_fire_sound)
		_fire_sound.position = hood
		_fire_sound.play()
		if _smoke:
			_smoke.scale_amount_min = 1.6
			_smoke.scale_amount_max = 3.2
		car.engine_force *= 0.5
		_burn_t = 6.0          # a burning car gives you a few seconds to get clear
	if hp <= 0.0 and _burn_t < 0.0:
		_burn_t = 0.4

func explode() -> void:
	if wrecked:
		return
	wrecked = true
	_burn_t = -1.0
	var pos: Vector3 = car.global_position + Vector3(0, 0.8, 0)
	if car.driver != null:
		car.exit_driver()
	car.ai = null
	car.throttle = 0.0
	car.brake = 1.0
	car.health = 0.0
	car.apply_central_impulse(Vector3(randf_range(-1, 1), 6.0, randf_range(-1, 1)) * car.mass * 0.9)
	car.apply_torque_impulse(Vector3(randf_range(-1, 1), 0.2, randf_range(-1, 1)) * car.mass * 1.4)
	if CombatFX.inst:
		CombatFX.inst.explosion(pos, 8.0, 160.0, car)
		if _smoke == null:
			_smoke = CombatFX.inst.attach_smoke(car, Vector3(0, 1.0, 0), 1.0)
		else:
			_smoke.scale_amount_min = 2.0
			_smoke.scale_amount_max = 4.0
	_charred = StandardMaterial3D.new()
	_charred.albedo_color = Color(0.07, 0.065, 0.06)
	_charred.roughness = 0.95
	_charred.metallic = 0.2
	for mi: MeshInstance3D in _meshes:
		mi.material_override = _charred
	for l: Node in car.find_children("*", "SpotLight3D", true, false):
		(l as SpotLight3D).visible = false
	car.set_meta("wrecked", true)
	Game.stat_add("cars_destroyed", 1.0)
