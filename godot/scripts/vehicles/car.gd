class_name Car
extends RigidBody3D
## Raycast-suspension car (works for the player and for traffic AI): springs and dampers per wheel,
## tyre grip with a friction circle, engine/brake/handbrake, speed-sensitive steering, spinning wheels.
## Pickups have a cargo bed: props and ladders dropped on it are strapped down and ride along.

const VEH_DIR := "res://assets/vehicles/"
const FRONT_NEG := ["sedan", "police"]   # these models face -Z in their files; the rest face +Z
static var _list: Array = []
static var _cache: Dictionary = {}

var vid: String = "sedan"
var info: Dictionary = {}
var display_name: String = ""
var model: Node3D
var wheels: Array = []        # [{pos: Vector3 (car space, at rest top), r, steer, drive, node, spin, contact}]
var driver: Node = null       # Player or null
var ai: TrafficAI = null
var throttle: float = 0.0
var brake: float = 0.0
var steer: float = 0.0
var handbrake: bool = false
var speed_kmh: float = 0.0
var health: float = 100.0
var engine_force: float = 9000.0
var max_speed: float = 52.0
var susp_rest: float = 0.32
var spring_k: float = 42000.0
var damper: float = 3800.0
var grip: float = 1.6
var cargo: Array = []
var bed: AABB = AABB()        # car space
var _engine: AudioStreamPlayer3D
var _headlights: Array[SpotLight3D] = []
var _tail_mat: StandardMaterial3D
var _cargo_last = Vector3.ZERO
var _horn_cd: float = 0.0
var _steer_vis: float = 0.0
var _crash_cd: float = 0.0
var damage: CarDamage = null
var _prev_vel: Vector3 = Vector3.ZERO

static func vehicle_list() -> Array:
	if _list.is_empty():
		var f = FileAccess.open(VEH_DIR + "vehicles.json", FileAccess.READ)
		if f:
			var d: Variant = JSON.parse_string(f.get_as_text())
			if d is Array:
				_list = d
	return _list

static func info_of(id: String) -> Dictionary:
	for e: Dictionary in vehicle_list():
		if String(e["id"]) == id:
			return e
	return {}

func setup(id: String) -> bool:
	vid = id
	info = info_of(id)
	if info.is_empty():
		return false
	display_name = {"compact": "Bambino", "coupe": "Sentinel", "hatch": "Pixie", "sedan": "Cortez", "wagon": "Coastal", "offroad": "Mesa",
		"pickup": "Bison pickup", "suv": "Granger", "goblin": "Mako V12", "concept1": "Prototipo", "hero": "Vespera", "citybus": "City bus",
		"ambulance": "Ambulance", "police": "Police cruiser", "taxi": "Taxi", "firetruck": "Fire truck", "garbage": "Garbage truck",
		"postvan": "Post van", "towtruck": "Tow truck", "schoolbus": "School bus"}.get(id, id)
	var path = VEH_DIR + id + ".glb"
	var ps: PackedScene = _cache.get(path)
	if ps == null and ResourceLoader.exists(path):
		ps = load(path)
		_cache[path] = ps
	if ps == null:
		return false
	model = ps.instantiate() as Node3D
	add_child(model)
	var front_neg = id in FRONT_NEG
	if not front_neg:
		model.rotation.y = PI
	var L: float = float(info.get("L", 4.6))
	var W: float = float(info.get("W", 2.0))
	var H: float = float(info.get("H", 1.5))
	var kind: String = String(info.get("kind", "car"))
	mass = 1350.0 if kind == "car" else (3600.0 if kind == "truck" else 9000.0)
	if id in ["goblin", "hero", "concept1"]:
		engine_force = 16000.0
		max_speed = 78.0
		grip = 1.9
	elif kind != "car":
		engine_force = 14000.0 * mass / 3600.0
		max_speed = 32.0
		spring_k = 42000.0 * mass / 1350.0
		damper = 3800.0 * mass / 1350.0
	else:
		engine_force = 9500.0
		spring_k = 42000.0
		damper = 3800.0
	if id == "pickup":
		engine_force = 11000.0
	linear_damp = 0.05
	angular_damp = 0.8
	center_of_mass_mode = RigidBody3D.CENTER_OF_MASS_MODE_CUSTOM
	center_of_mass = Vector3(0, 0.45, 0)
	collision_layer = 1 << 3
	collision_mask = 1 | (1 << 1) | (1 << 2) | (1 << 3) | (1 << 6)
	contact_monitor = true
	max_contacts_reported = 4
	continuous_cd = true
	add_to_group("vehicle")
	# collision: body box (+ separate cab box for pickups so the bed is open)
	if id == "pickup":
		_box(Vector3(W - 0.15, H - 0.45, L * 0.55), Vector3(0, 0.45 + (H - 0.45) * 0.5, -L * 0.22))
		_box(Vector3(W - 0.15, 0.55, L * 0.45), Vector3(0, 0.72, L * 0.27))
		_box(Vector3(0.08, 0.5, L * 0.42), Vector3(-W * 0.46, 1.2, L * 0.27))
		_box(Vector3(0.08, 0.5, L * 0.42), Vector3(W * 0.46, 1.2, L * 0.27))
		_box(Vector3(W - 0.2, 0.5, 0.08), Vector3(0, 1.2, L * 0.48))
		bed = AABB(Vector3(-W * 0.44, 0.95, L * 0.06), Vector3(W * 0.88, 2.5, L * 0.42))
	else:
		_box(Vector3(W - 0.12, H - 0.42, L - 0.1), Vector3(0, 0.42 + (H - 0.42) * 0.5, 0))
	# wheels
	var wdict: Dictionary = info.get("wheels", {})
	var named = {}
	for n: Node in model.find_children("wheel_*", "", true, false):
		named[String(n.name)] = n
	var flip = 1.0 if front_neg else -1.0
	if not wdict.is_empty():
		for key: String in wdict:
			var wp: Array = wdict[key]["pos"]
			var r: float = float(wdict[key]["r"])
			var p: Vector3 = Vector3(float(wp[0]) * flip, float(wp[1]), float(wp[2]) * flip)
			var wn: Node3D = named.get("wheel_" + key)
			wheels.append({"pos": p + Vector3(0, susp_rest - 0.08, 0), "r": r, "steer": p.z < 0.0, "drive": p.z > 0.0 or kind != "car",
				"node": wn, "orig": wn.basis if wn else Basis(), "spin": 0.0, "contact": false, "base": p})
	else:
		var r2 = 0.45 if kind != "car" else 0.36
		for sx in [-1, 1]:
			for sz in [-1, 1]:
				var p2: Vector3 = Vector3(sx * (W * 0.5 - 0.3), r2, sz * (L * 0.5 - 1.05))
				wheels.append({"pos": p2 + Vector3(0, susp_rest - 0.08, 0), "r": r2, "steer": sz < 0, "drive": true, "node": null, "orig": Basis(), "spin": 0.0, "contact": false, "base": p2})
	# engine + lights
	_engine = AudioStreamPlayer3D.new()
	_engine.stream = Audio.engine_stream()
	_engine.unit_size = 6.0
	_engine.max_distance = 90.0
	_engine.volume_db = -8.0
	add_child(_engine)
	for sx in [-1, 1]:
		var sl: SpotLight3D = SpotLight3D.new()
		sl.position = Vector3(sx * W * 0.32, 0.75, -L * 0.5)
		sl.rotation_degrees = Vector3(-6, 0, 0)
		sl.spot_range = 38.0
		sl.spot_angle = 32.0
		sl.light_energy = 0.0
		sl.light_color = Color(1.0, 0.95, 0.85)
		sl.shadow_enabled = false
		add_child(sl)
		_headlights.append(sl)
	_tail_mat = StandardMaterial3D.new()
	_tail_mat.albedo_color = Color(0.5, 0.02, 0.02)
	_tail_mat.emission_enabled = true
	_tail_mat.emission = Color(1, 0.05, 0.02)
	_tail_mat.emission_energy_multiplier = 0.5
	for sx in [-1, 1]:
		var tl: MeshInstance3D = MeshInstance3D.new()
		var bm: BoxMesh = BoxMesh.new()
		bm.size = Vector3(0.28, 0.1, 0.03)
		tl.mesh = bm
		tl.material_override = _tail_mat
		tl.position = Vector3(sx * W * 0.36, 0.9, L * 0.5 + 0.01)
		add_child(tl)
	body_entered.connect(_on_body_entered)
	damage = CarDamage.new()
	add_child(damage)
	damage.setup(self)
	return true

func _box(size: Vector3, pos: Vector3) -> void:
	var cs: CollisionShape3D = CollisionShape3D.new()
	var bs: BoxShape3D = BoxShape3D.new()
	bs.size = size
	cs.shape = bs
	cs.position = pos
	add_child(cs)

# ---------------------------------------------------------------------------- physics
func _physics_process(delta: float) -> void:
	_crash_cd -= delta
	_horn_cd -= delta
	if driver != null:
		_player_input(delta)
	elif ai != null:
		ai.drive(self, delta)
	else:
		throttle = 0.0
		brake = 0.3
		steer = 0.0
	var space = get_world_3d().direct_space_state
	var xf = global_transform
	var up = xf.basis.y
	var v_fwd = -xf.basis.z.dot(linear_velocity)
	speed_kmh = absf(v_fwd) * 3.6
	var steer_max: float = lerpf(0.6, 0.12, clampf(absf(v_fwd) / 40.0, 0.0, 1.0))
	_steer_vis = move_toward(_steer_vis, steer * steer_max, delta * 2.5)
	var grounded: int = 0
	for w: Dictionary in wheels:
		var top: Vector3 = xf * (w["pos"] as Vector3)
		var r: float = w["r"]
		var len = susp_rest + r
		var q = PhysicsRayQueryParameters3D.create(top, top - up * (len + 0.05), 1 | (1 << 3))
		q.exclude = [get_rid()]
		var hit = space.intersect_ray(q)
		w["contact"] = not hit.is_empty()
		if hit.is_empty():
			_wheel_visual(w, susp_rest)
			continue
		grounded += 1
		var hp: Vector3 = hit.position
		var dist = top.distance_to(hp)
		var comp: float = clampf(len - dist, 0.0, len)
		var rel = hp - global_position
		var pv = linear_velocity + angular_velocity.cross(rel)
		var spring = spring_k * comp - damper * pv.dot(up)
		spring = maxf(spring, 0.0)
		apply_force(up * spring, rel)
		# tyre frame
		var steer_a: float = _steer_vis if w["steer"] else 0.0
		var fwd = (xf.basis * Basis(Vector3.UP, -steer_a) * Vector3.FORWARD).normalized()
		var right = fwd.cross(up).normalized()
		var v_long = pv.dot(fwd)
		var v_lat = pv.dot(right)
		var load = spring
		var mu = grip * (0.55 if (handbrake and not w["steer"]) else 1.0)
		var f_lat = -v_lat * mass * 0.25 * 9.0
		var f_long: float = 0.0
		if w["drive"]:
			var drive_wheels: float = 0.0
			for w2: Dictionary in wheels:
				if w2["drive"]:
					drive_wheels += 1.0
			var top_ratio: float = clampf(1.0 - absf(v_fwd) / max_speed, 0.0, 1.0)
			f_long += throttle * engine_force * top_ratio / drive_wheels
		if brake > 0.0:
			f_long -= signf(v_long) * minf(absf(v_long) * mass * 2.0, brake * 14000.0) / 4.0
		if handbrake and not w["steer"]:
			f_long -= signf(v_long) * minf(absf(v_long) * mass, 9000.0) / 2.0
		f_long -= v_long * 22.0  # rolling resistance
		var f: Vector2 = Vector2(f_long, f_lat)
		var limit = mu * load
		if f.length() > limit:
			f = f.normalized() * limit
		apply_force(fwd * f.x + right * f.y, hp - global_position)
		w["spin"] = float(w["spin"]) + v_long / maxf(r, 0.1) * delta
		_wheel_visual(w, dist - r)
	# air drag + keep upright-ish when airborne
	apply_central_force(-linear_velocity * linear_velocity.length() * 0.42)
	if grounded == 0:
		apply_torque(-angular_velocity * mass * 0.3)
	if global_transform.basis.y.y < 0.2 and linear_velocity.length() < 1.0 and driver != null:
		# flipped: let the player right the car
		if Input.is_action_just_pressed("jump"):
			global_transform = Transform3D(Basis(Vector3.UP, rotation.y), global_position + Vector3(0, 1.2, 0))
			reset_physics_interpolation()
	_engine_audio()
	_lights()
	_cargo_tick()
	_prev_vel = linear_velocity

## Place and spin a wheel mesh. `drop` = distance from the suspension top to the wheel centre.
func _wheel_visual(w: Dictionary, drop: float) -> void:
	var node: Node3D = w["node"]
	if node == null:
		return
	var c: Vector3 = (w["pos"] as Vector3) - Vector3(0, drop, 0)       # car space
	var front_neg = vid in FRONT_NEG
	var flip = 1.0 if front_neg else -1.0                                 # car space -> model space
	node.position = Vector3(c.x * flip, c.y, c.z * flip)
	var spin: float = float(w["spin"]) if not front_neg else -float(w["spin"])
	var yaw: float = -_steer_vis if w["steer"] else 0.0
	node.basis = Basis(Vector3.UP, yaw) * Basis(Vector3.RIGHT, spin) * (w["orig"] as Basis)

func _player_input(_delta: float) -> void:
	var acc = Input.get_action_strength("accelerate")
	var brk = Input.get_action_strength("brake")
	var v_fwd = -global_transform.basis.z.dot(linear_velocity)
	if brk > 0.1 and v_fwd < 1.0:
		throttle = -brk * 0.6      # reverse
		brake = 0.0
	else:
		throttle = acc
		brake = brk
	steer = Input.get_axis("steer_left", "steer_right")
	handbrake = Input.is_action_pressed("handbrake")
	if Input.is_action_just_pressed("horn") and _horn_cd <= 0.0:
		_horn_cd = 0.6
		Audio.play_at("horn", global_position)
		for n: Node in get_tree().get_nodes_in_group("npc"):
			if (n as Node3D).global_position.distance_to(global_position) < 18.0 and n.has_method("hear_horn"):
				n.hear_horn(global_position)
	if Input.is_action_just_pressed("vehicle"):
		exit_driver()
	Game.stat_set_max("max_speed_kmh", speed_kmh)

func _engine_audio() -> void:
	if _engine == null:
		return
	var active = driver != null or (ai != null and global_position.distance_to(get_viewport().get_camera_3d().global_position if get_viewport().get_camera_3d() else global_position) < 60.0)
	if active and not _engine.playing:
		_engine.play()
	elif not active and _engine.playing:
		_engine.stop()
	var rpm = 0.6 + absf(speed_kmh) / 70.0 + throttle * 0.25
	_engine.pitch_scale = clampf(fmod(rpm, 1.4) + 0.6, 0.5, 2.2)
	_engine.volume_db = -14.0 + throttle * 6.0 if driver == null else -6.0 + throttle * 4.0

func _lights() -> void:
	var n = Game.night_factor()
	var on = n > 0.3 and (driver != null or ai != null)
	for sl in _headlights:
		sl.light_energy = 2.2 if on else 0.0
		sl.visible = on and (driver != null or _near_camera(70.0))
	_tail_mat.emission_energy_multiplier = (4.0 if brake > 0.1 else (1.5 if on else 0.3))

func _near_camera(r: float) -> bool:
	var c = get_viewport().get_camera_3d()
	return c != null and c.global_position.distance_to(global_position) < r

# ---------------------------------------------------------------------------- driver
func enter(p: Player) -> void:
	if driver != null:
		return
	if has_meta("wrecked"):
		Game.notify("It's a burnt-out shell", "info")
		return
	if ai != null and ai.has_driver:
		# carjacking: the driver jumps out and runs
		ai.has_driver = false
		var crowd = get_tree().get_first_node_in_group("crowd")
		if crowd and crowd.has_method("spawn_fleeing"):
			crowd.spawn_fleeing(global_position + global_transform.basis.x * -1.8, global_position)
		Game.unlock("carjacker")
		if p.wanted:
			p.wanted.crime("carjack", global_position)
	ai = null
	driver = p
	p.enter_vehicle(self)
	sleeping = false
	Game.notify(display_name, "vehicle")

func exit_driver() -> void:
	if driver == null:
		return
	var p: Player = driver as Player
	driver = null
	throttle = 0.0
	brake = 1.0
	var side = -global_transform.basis.x
	var out = global_position + side * (float(info.get("W", 2.0)) * 0.5 + 0.7) + Vector3(0, 0.3, 0)
	p.exit_vehicle(out)

func _on_body_entered(body: Node) -> void:
	if body is Knockable:
		# smash straight through sidewalk props instead of stopping dead
		if _prev_vel.length() > 3.0:
			(body as Knockable).knock(_prev_vel)
			linear_velocity = _prev_vel * 0.9
		return
	var v = linear_velocity.length()
	if v > 4.0 and body.has_method("take_hit") and body != driver:
		body.take_hit(v * 6.0, linear_velocity * 1.2, self)
		if driver != null and (driver as Player).wanted:
			(driver as Player).wanted.crime("hit_ped", global_position)
	var hit_speed: float = maxf(v, _prev_vel.length())
	if hit_speed > 9.0 and _crash_cd <= 0.0 and not has_meta("wrecked"):
		_crash_cd = 0.6
		health -= hit_speed * 0.6
		Audio.play_at("crash", global_position)
		if damage:
			damage.impact(_prev_vel, hit_speed)
			damage.on_health(health)
		var cam = get_viewport().get_camera_3d()
		if driver and cam and cam.get_parent() is CameraRig:
			(cam.get_parent() as CameraRig).shake(clampf(v / 25.0, 0.1, 0.6))

func take_hit(amount: float, impulse: Vector3, _from: Node) -> void:
	if has_meta("wrecked"):
		apply_central_impulse(impulse * 4.0)
		return
	health -= amount * 0.2
	apply_central_impulse(impulse * 4.0)
	if damage:
		damage.on_health(health)
		if amount > 60.0:
			damage.deform(global_transform.affine_inverse() * (global_position - impulse.normalized() * 1.2), impulse.normalized() * global_transform.basis, 0.25, 1.6)

func glass_hit(pos: Vector3, dir: Vector3) -> void:
	if damage:
		damage.glass_hit(pos, dir)

func is_dead() -> bool:
	return has_meta("wrecked")

# ---------------------------------------------------------------------------- cargo bed
func bed_contains(p: Vector3, margin: float = 0.15) -> bool:
	if bed.size == Vector3.ZERO:
		return false
	return bed.grow(margin).has_point(global_transform.affine_inverse() * p)

func add_cargo(prop: Prop, keep_transform: bool = true) -> void:
	if prop in cargo:
		return
	var gt = prop.global_transform
	prop.reparent(self, keep_transform)
	if keep_transform:
		prop.global_transform = gt
	prop.freeze = true
	prop.freeze_mode = RigidBody3D.FREEZE_MODE_KINEMATIC
	if not prop.placed:
		if prop.is_ladder:
			# lie it along the truck: foot at the front of the bed, the rest overhanging the tailgate
			prop.transform = Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(0.0, bed.position.y + 0.1, bed.position.z + 0.15))
		else:
			var lp = global_transform.affine_inverse() * prop.global_position
			lp.x = clampf(lp.x, bed.position.x + 0.3, bed.end.x - 0.3)
			lp.z = clampf(lp.z, bed.position.z + 0.3, bed.end.z - 0.3)
			lp.y = bed.position.y + 0.3
			prop.transform = Transform3D(Basis(), lp)
	cargo.append(prop)
	_cargo_last = global_position
	Game.notify("Strapped to the truck bed.", "hint")

func cargo_removed(prop: Prop) -> void:
	cargo.erase(prop)

func _cargo_tick() -> void:
	if cargo.is_empty() or driver == null:
		_cargo_last = global_position
		return
	var d = global_position.distance_to(_cargo_last)
	if d < 10.0:
		Game.stat_add("cargo_distance", d)
	_cargo_last = global_position
