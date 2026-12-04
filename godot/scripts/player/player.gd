class_name Player
extends CharacterBody3D
## Frida / Rafa on foot: walk, jog, sprint, crouch, jump, mantle ledges (truck beds, parapets), swim and dive,
## climb placed ladders onto roofs, carry / place / throw props, punch, shoot, pet animals, talk, drive.

enum State { NORMAL, SWIM, CLIMB, MANTLE, VEHICLE, DEAD, FROZEN }

const WALK := 1.6
const JOG := 4.3
const SPRINT := 7.4
const CROUCH_SPEED := 1.4
const SWIM_SPEED := 2.4
const SWIM_SPRINT := 4.0
const JUMP_V := 5.0
const GRAVITY := 18.0
const ACCEL := 9.0
const AIR_ACCEL := 2.5
const TURN := 10.0

var state: State = State.NORMAL
var character_id: String = "frida"
var model: CharacterModel
var cam: CameraRig
var world: WorldData
var health: float = 100.0
var max_health: float = 100.0
var held: Prop = null
var ladder: Prop = null              # ladder being climbed
var ladder_s: float = 0.0
var vehicle: Node = null
var inside: bool = false
var weapon: int = 0                  # WeaponData.FISTS / PISTOL / SMG / SHOTGUN
var owned: Array[int] = [WeaponData.FISTS, WeaponData.PISTOL]
var mag: Dictionary = {WeaponData.PISTOL: 12}          # rounds in each weapon
var reserve: Dictionary = {"9mm": 48, "shells": 0}     # spare ammo by type
var ammo: int:                                          # legacy: spare + loaded 9mm, used by older save files and shops
	get:
		return int(reserve.get("9mm", 0)) + int(mag.get(WeaponData.PISTOL, 0))
	set(v):
		reserve["9mm"] = maxi(0, v - int(mag.get(WeaponData.PISTOL, 0)))
var reloading: float = 0.0
var in_cover: bool = false
var bloom: float = 0.0               # current extra spread from sustained fire
var _combo_i: int = 0
var _combo_t: float = 0.0
var _trigger_held: bool = false
var interact_target: Node = null
var interact_text: String = ""
var breath: float = 30.0
var _mantle_from = Vector3.ZERO
var _mantle_to = Vector3.ZERO
var _mantle_t: float = 0.0
var _last_pos = Vector3.ZERO
var _roofs_seen: Dictionary = {}
var _punch_cd: float = 0.0
var _shoot_cd: float = 0.0
var _footstep_t: float = 0.0
var _hurt_t: float = 0.0
var _respawn_t: float = 0.0
var _talk_cd: float = 0.0
var hand: Node3D
var shoulder: Node3D
var wanted: Node = null
signal died
signal shot_fired(origin: Vector3, hit: Vector3)
signal hit_confirmed(kind: String)     # "hit", "head", "kill" for the HUD hit marker
signal damaged_from(pos: Vector3)      # for the HUD damage direction arcs

func _init() -> void:
	floor_max_angle = deg_to_rad(66.0)      # curb edges count as floor, so you walk up onto sidewalks
	floor_snap_length = 0.45
	wall_min_slide_angle = deg_to_rad(10.0)
	safe_margin = 0.02
	collision_layer = 1 << 1
	collision_mask = 1 | (1 << 2) | (1 << 3) | (1 << 6)

func setup(world_data: WorldData, camera: CameraRig, cid: String = "frida") -> void:
	world = world_data
	cam = camera
	character_id = cid
	var shape: CollisionShape3D = CollisionShape3D.new()
	var cap: CapsuleShape3D = CapsuleShape3D.new()
	cap.radius = 0.3
	cap.height = 1.72
	shape.shape = cap
	shape.position = Vector3(0, 0.86, 0)
	add_child(shape)
	model = CharacterModel.new()
	model.name = "Model"
	add_child(model)
	model.setup(cid)
	hand = Node3D.new()
	hand.name = "Hands"
	hand.position = Vector3(0, 1.15, -0.55)
	model.add_child(hand)
	shoulder = Node3D.new()
	shoulder.name = "Shoulder"
	shoulder.position = Vector3(0.22, 1.5, 0.0)
	model.add_child(shoulder)
	add_to_group("player")
	_last_pos = global_position

func switch_character(cid: String) -> void:
	if model:
		model.queue_free()
	model = CharacterModel.new()
	add_child(model)
	model.setup(cid)
	hand.reparent(model, false)
	shoulder.reparent(model, false)
	character_id = cid

# ---------------------------------------------------------------------------- main loop
func _physics_process(delta: float) -> void:
	_punch_cd -= delta
	_shoot_cd -= delta
	_combo_t -= delta
	bloom = move_toward(bloom, 0.0, delta * 0.12)
	if reloading > 0.0:
		reloading -= delta
		if reloading <= 0.0:
			_finish_reload()
	_talk_cd -= delta
	_hurt_t -= delta
	match state:
		State.NORMAL: _walk(delta)
		State.SWIM: _swim(delta)
		State.CLIMB: _climb(delta)
		State.MANTLE: _mantle(delta)
		State.VEHICLE: _in_vehicle(delta)
		State.DEAD: _dead(delta)
		State.FROZEN:
			velocity = Vector3.ZERO
	_track_stats(delta)
	if state in [State.NORMAL, State.SWIM]:
		_scan_interactables()
	if health < max_health and _hurt_t < -6.0 and state != State.DEAD:
		health = minf(max_health, health + delta * 4.0)

func _input_dir() -> Vector2:
	return Input.get_vector("move_left", "move_right", "move_forward", "move_back")

func _cam_basis() -> Basis:
	return Basis(Vector3.UP, cam.yaw) if cam else Basis()

func _walk(delta: float) -> void:
	var in2 = _input_dir()
	var dir = _cam_basis() * Vector3(in2.x, 0, in2.y)
	var crouch = Input.is_action_pressed("crouch")
	var sprint = Input.is_action_pressed("sprint") and not crouch and held == null
	var speed = JOG
	if Input.is_action_pressed("walk"):
		speed = WALK
	if sprint:
		speed = SPRINT
	if crouch:
		speed = CROUCH_SPEED
	if held != null:
		speed = minf(speed, 3.2 if held.heavy else JOG)
	var aiming = Input.is_action_pressed("aim") and weapon != WeaponData.FISTS and held == null
	if aiming:
		speed = minf(speed, 2.6)
	_update_cover(crouch, aiming, delta)
	var target_v = dir * speed * minf(1.0, in2.length())
	var hv: Vector3 = Vector3(velocity.x, 0, velocity.z)
	var acc = ACCEL if is_on_floor() else AIR_ACCEL
	hv = hv.lerp(target_v, 1.0 - exp(-acc * delta))
	velocity.x = hv.x
	velocity.z = hv.z
	if not is_on_floor():
		velocity.y -= GRAVITY * delta
	elif velocity.y < 0.0:
		velocity.y = -0.5
	if Input.is_action_just_pressed("jump"):
		if not _try_mantle() and is_on_floor():
			velocity.y = JUMP_V
	move_and_slide()
	# facing: toward movement, or toward the camera when aiming
	var face_dir = hv
	if aiming:
		face_dir = -_cam_basis().z
	if face_dir.length() > 0.2:
		var yaw_target: float = atan2(-face_dir.x, -face_dir.z)
		model.rotation.y = lerp_angle(model.rotation.y, yaw_target, 1.0 - exp(-TURN * delta))
	model.speed = Vector3(velocity.x, 0, velocity.z).length()
	model.crouched = crouch
	model.procedural.set_pose("carry", held != null and not held.is_ladder)
	model.procedural.set_pose("aim", aiming)
	if aiming:
		model.procedural.aim_dir = (model.global_transform.basis.inverse() * -cam.camera.global_transform.basis.z).normalized()
	_actions()
	# water?
	if world and global_position.y < world.water_y - 1.05 and world.is_water(global_position.x, global_position.z):
		_enter_swim()
	if global_position.y < -40.0:
		_respawn_safe()

func _actions() -> void:
	if Input.is_action_just_pressed("interact"):
		_interact()
	if Input.is_action_just_pressed("vehicle"):
		_try_vehicle()
	if held != null:
		if Input.is_action_just_pressed("throw") or (Input.is_action_just_pressed("attack") and not held.is_ladder):
			_throw()
		elif Input.is_action_just_pressed("drop"):
			_drop()
		return
	if Input.is_action_just_pressed("slot_next"):
		_cycle_weapon(1)
	elif Input.is_action_just_pressed("slot_prev"):
		_cycle_weapon(-1)
	if Input.is_action_just_pressed("reload"):
		_start_reload()
	var aiming: bool = Input.is_action_pressed("aim")
	if weapon != WeaponData.FISTS and aiming:
		var auto: bool = bool(WeaponData.def(weapon)["auto"])
		if Input.is_action_just_pressed("attack") or (auto and Input.is_action_pressed("attack")):
			_shoot()
	elif Input.is_action_just_pressed("attack"):
		_punch()
	if Input.is_action_just_pressed("phone_photo"):
		_photo()

# ---------------------------------------------------------------------------- mantle (vault onto ledges, truck beds, parapets)
func _try_mantle() -> bool:
	var space = get_world_3d().direct_space_state
	var fwd = -model.global_transform.basis.z
	fwd.y = 0
	fwd = fwd.normalized()
	var chest = global_position + Vector3(0, 0.9, 0)
	var q = PhysicsRayQueryParameters3D.create(chest, chest + fwd * 0.9, 1 | (1 << 2) | (1 << 3))
	q.exclude = [get_rid()]
	var hit = space.intersect_ray(q)
	if hit.is_empty():
		# low obstacle (truck bed edge, low wall)?
		q = PhysicsRayQueryParameters3D.create(global_position + Vector3(0, 0.45, 0), global_position + Vector3(0, 0.45, 0) + fwd * 0.9, 1 | (1 << 2) | (1 << 3))
		q.exclude = [get_rid()]
		hit = space.intersect_ray(q)
		if hit.is_empty():
			return false
	var probe = (hit.position as Vector3) + fwd * 0.45 + Vector3(0, 2.3, 0)
	var down = PhysicsRayQueryParameters3D.create(probe, probe + Vector3(0, -2.4, 0), 1 | (1 << 2) | (1 << 3))
	down.exclude = [get_rid()]
	var top = space.intersect_ray(down)
	if top.is_empty():
		return false
	var rise: float = (top.position as Vector3).y - global_position.y
	if rise < 0.35 or rise > 2.15:
		return false
	if (top.normal as Vector3).y < 0.6:
		return false
	# room to stand?
	var shape: PhysicsShapeQueryParameters3D = PhysicsShapeQueryParameters3D.new()
	var cap: CapsuleShape3D = CapsuleShape3D.new()
	cap.radius = 0.28
	cap.height = 1.6
	shape.shape = cap
	shape.transform = Transform3D(Basis(), (top.position as Vector3) + Vector3(0, 0.85, 0))
	shape.collision_mask = 1 | (1 << 2)
	shape.exclude = [get_rid()]
	if not space.intersect_shape(shape, 1).is_empty():
		return false
	_mantle_from = global_position
	_mantle_to = (top.position as Vector3) + Vector3(0, 0.02, 0)
	_mantle_t = 0.0
	state = State.MANTLE
	velocity = Vector3.ZERO
	model.procedural.set_pose("climb", true)
	if top.collider is Node and (top.collider as Node).is_in_group("vehicle"):
		Game.stat_add("truck_mantles")
	return true

func _mantle(delta: float) -> void:
	_mantle_t += delta / 0.55
	var t: float = clampf(_mantle_t, 0.0, 1.0)
	var up_first: Vector3 = Vector3(_mantle_from.x, lerpf(_mantle_from.y, _mantle_to.y + 0.15, smoothstep(0.0, 0.6, t)), _mantle_from.z)
	var p = up_first.lerp(Vector3(_mantle_to.x, up_first.y, _mantle_to.z), smoothstep(0.45, 1.0, t))
	global_position = p
	model.procedural.climb_phase += delta * 9.0
	model.speed = 0.0
	if t >= 1.0:
		global_position = _mantle_to
		state = State.NORMAL
		model.procedural.set_pose("climb", false)

# ---------------------------------------------------------------------------- swimming
func _enter_swim() -> void:
	state = State.SWIM
	velocity *= 0.3
	model.procedural.set_pose("swim", true)
	if held:
		_drop()

func _swim(delta: float) -> void:
	var in2 = _input_dir()
	var dir = _cam_basis() * Vector3(in2.x, 0, in2.y)
	var spd = SWIM_SPRINT if Input.is_action_pressed("sprint") else SWIM_SPEED
	var surface = world.water_y - 1.1
	var diving = Input.is_action_pressed("dive") or Input.is_action_pressed("crouch")
	var target = dir * spd * minf(1.0, in2.length())
	velocity.x = lerpf(velocity.x, target.x, 1.0 - exp(-3.0 * delta))
	velocity.z = lerpf(velocity.z, target.z, 1.0 - exp(-3.0 * delta))
	var floor_y = world.terrain_height(global_position.x, global_position.z)
	if diving and global_position.y > floor_y + 0.6:
		velocity.y = lerpf(velocity.y, -2.0, 1.0 - exp(-3.0 * delta))
		breath -= delta
	else:
		velocity.y = lerpf(velocity.y, (surface - global_position.y) * 3.0 + sin(Time.get_ticks_msec() * 0.003) * 0.15, 1.0 - exp(-4.0 * delta))
		breath = minf(30.0, breath + delta * 6.0)
	if breath <= 0.0:
		take_damage(delta * 12.0, Vector3.ZERO)
	move_and_slide()
	var hv: Vector3 = Vector3(velocity.x, 0, velocity.z)
	if hv.length() > 0.2:
		model.rotation.y = lerp_angle(model.rotation.y, atan2(-hv.x, -hv.z), 1.0 - exp(-4.0 * delta))
	var stroke = hv.length()
	model.procedural.swim_phase += delta * (2.2 + stroke * 1.4)
	model.speed = clampf(stroke * 0.8, 0.0, 1.6)    # legs kick with the walk cycle
	# lie flat while swimming forward
	model.rotation.x = lerp_angle(model.rotation.x, -1.25 if stroke > 0.4 or diving else -0.35, 1.0 - exp(-3.0 * delta))
	var depth = surface - global_position.y
	Game.stat_set_max("max_depth", depth + 1.1)
	if Input.is_action_just_pressed("interact"):
		_interact()
	# back on land when the floor comes up
	if global_position.y - floor_y < 0.9 or not world.is_water(global_position.x, global_position.z):
		state = State.NORMAL
		model.rotation.x = 0.0
		model.procedural.set_pose("swim", false)

# ---------------------------------------------------------------------------- ladders
func start_climb(l: Prop) -> void:
	ladder = l
	var base = l.ladder_base()
	var axis = l.ladder_axis()
	ladder_s = clampf((global_position - base).dot(axis), 0.0, l.ladder_length - 0.8)
	state = State.CLIMB
	velocity = Vector3.ZERO
	model.procedural.set_pose("climb", true)
	Game.notify("W / S to climb, Space to let go", "hint")

func _climb(delta: float) -> void:
	if ladder == null or not is_instance_valid(ladder) or not ladder.placed:
		_stop_climb()
		return
	var in2 = _input_dir()
	var climb_speed = 1.9 if Input.is_action_pressed("sprint") else 1.3
	ladder_s += -in2.y * climb_speed * delta
	var base = ladder.ladder_base()
	var axis = ladder.ladder_axis()
	var out = ladder.ladder_out()          # points away from the wall, toward the climber
	var L = ladder.ladder_length
	if ladder_s <= 0.0 and in2.y > 0.0:
		global_position = base + out * 0.6
		_stop_climb()
		return
	ladder_s = clampf(ladder_s, 0.0, L - 0.55)
	global_position = base + axis * ladder_s + out * 0.42 - Vector3(0, 0.15, 0)
	var face = -out
	model.rotation.y = atan2(-face.x, -face.z)
	model.rotation.x = 0.0
	model.procedural.climb_phase += -in2.y * delta * 6.0
	model.speed = 0.0
	velocity = Vector3.ZERO
	if ladder_s >= L - 0.6 and in2.y < 0.0:
		_ladder_top_exit(base + axis * L, -out)
	if Input.is_action_just_pressed("jump"):
		velocity = out * 2.5 + Vector3(0, 1.0, 0)
		_stop_climb()

func _ladder_top_exit(top: Vector3, toward_wall: Vector3) -> void:
	var space = get_world_3d().direct_space_state
	for reach in [0.9, 1.4, 2.0]:
		var probe = top + toward_wall * reach + Vector3(0, 1.9, 0)
		var q = PhysicsRayQueryParameters3D.create(probe, probe + Vector3(0, -3.2, 0), 1 | (1 << 3))
		q.exclude = [get_rid(), ladder.get_rid()]
		var hit = space.intersect_ray(q)
		var hy: float = (hit.position as Vector3).y if not hit.is_empty() else 0.0
		if not hit.is_empty() and hy > top.y - 1.4 and hy < top.y + 1.05 and (hit.normal as Vector3).y > 0.6:
			_mantle_from = global_position
			_mantle_to = (hit.position as Vector3) + Vector3(0, 0.02, 0)
			_mantle_t = 0.0
			var on_truck = ladder.get_parent() != null and ladder.get_parent().is_in_group("vehicle")
			if on_truck:
				Game.unlock("ladder_logic")
			Game.stat_add("ladders_climbed")
			ladder = null
			state = State.MANTLE
			return

func _stop_climb() -> void:
	ladder = null
	if state == State.CLIMB:
		state = State.NORMAL
	model.procedural.set_pose("climb", false)

# ---------------------------------------------------------------------------- vehicles
func _try_vehicle() -> void:
	var best: Node = null
	var bd: float = 4.0
	for v: Node in get_tree().get_nodes_in_group("vehicle"):
		var d = (v as Node3D).global_position.distance_to(global_position)
		if d < bd:
			bd = d
			best = v
	if best and best.has_method("enter"):
		if held:
			_drop()
		best.enter(self)

func enter_vehicle(v: Node) -> void:
	vehicle = v
	state = State.VEHICLE
	visible = false
	for c in get_children():
		if c is CollisionShape3D:
			(c as CollisionShape3D).disabled = true
	Game.unlock("wheels")

func exit_vehicle(at: Vector3) -> void:
	vehicle = null
	state = State.NORMAL
	visible = true
	for c in get_children():
		if c is CollisionShape3D:
			(c as CollisionShape3D).disabled = false
	global_position = at
	reset_physics_interpolation()
	velocity = Vector3.ZERO

func _in_vehicle(_delta: float) -> void:
	if vehicle and is_instance_valid(vehicle):
		global_position = (vehicle as Node3D).global_position + Vector3(0, 0.3, 0)
	else:
		exit_vehicle(global_position + Vector3(0, 1, 0))

# ---------------------------------------------------------------------------- carry / throw / place
func pick_up(p: Prop) -> void:
	if held != null:
		return
	held = p
	p.on_picked(self)
	model.procedural.set_pose("carry", not p.is_ladder)

func _drop(lean: bool = false) -> void:
	if held == null:
		return
	var p = held
	held = null
	model.procedural.set_pose("carry", false)
	if p.is_ladder:
		p.place_from(self, lean)
	else:
		p.on_dropped(self, -model.global_transform.basis.z * 0.6 + velocity * 0.5)

func _throw() -> void:
	if held == null:
		return
	var p = held
	held = null
	model.procedural.set_pose("carry", false)
	model.procedural.pulse("throw")
	var dir = -cam.camera.global_transform.basis.z if cam else -model.global_transform.basis.z
	dir = (dir + Vector3(0, 0.25, 0)).normalized()
	p.on_thrown(self, dir * (13.0 if not p.heavy else 6.0) + velocity)
	Audio.play_at("whoosh", global_position)

# ---------------------------------------------------------------------------- combat
func _punch() -> void:
	if _punch_cd > 0.0:
		return
	# chain jab -> cross -> hook -> uppercut while hits keep landing inside the combo window
	if _combo_t <= 0.0:
		_combo_i = 0
	var step: Dictionary = WeaponData.COMBO[_combo_i]
	_punch_cd = float(step["cd"])
	model.procedural.punch_style = _combo_i
	model.procedural.punch_side = -model.procedural.punch_side if _combo_i != 2 else 1.0
	model.procedural.pulse("punch")
	Audio.play_at("swing", global_position + Vector3(0, 1.3, 0), -6.0, 1.0 + 0.08 * _combo_i)
	var space = get_world_3d().direct_space_state
	var fwd = -model.global_transform.basis.z
	var shape: PhysicsShapeQueryParameters3D = PhysicsShapeQueryParameters3D.new()
	var sph: SphereShape3D = SphereShape3D.new()
	sph.radius = 0.5 if _combo_i < 2 else 0.65
	shape.shape = sph
	shape.transform = Transform3D(Basis(), global_position + Vector3(0, 1.3, 0) + fwd * 0.8)
	shape.collision_mask = (1 << 2) | (1 << 3) | (1 << 5) | (1 << 6)
	shape.exclude = [get_rid()]
	var landed: bool = false
	for r: Dictionary in space.intersect_shape(shape, 6):
		var c: Object = r.collider
		if c is Knockable:
			(c as Knockable).knock(fwd * (1.5 + float(step["push"]) * 0.3))
			Audio.play_at("punch", global_position, -4.0, 1.2)
			landed = true
			break
		if c is Node and (c as Node).has_method("take_hit"):
			var victim: Node = c as Node
			var was_alive: bool = not _is_dead(victim)
			victim.take_hit(float(step["damage"]), fwd * float(step["push"]) + Vector3(0, float(step["lift"]), 0), self)
			Audio.play_at("punch", global_position, 0.0, 1.0 - 0.06 * _combo_i)
			CombatFX.hit_stop(int(step["stop"]))
			if cam:
				cam.add_trauma(float(step["trauma"]))
			hit_confirmed.emit("kill" if was_alive and _is_dead(victim) else "hit")
			if wanted:
				wanted.crime("assault", global_position)
			landed = true
			break
		if c is RigidBody3D:
			(c as RigidBody3D).apply_central_impulse(fwd * (6.0 + float(step["push"])))
			landed = true
	if landed:
		if _combo_i == WeaponData.COMBO.size() - 1:
			Game.stat_add("combo_finishers", 1.0)
		_combo_t = WeaponData.COMBO_WINDOW
		_combo_i = (_combo_i + 1) % WeaponData.COMBO.size()
	else:
		_combo_i = 0

func _is_dead(n: Node) -> bool:
	if n is Player:
		return (n as Player).state == State.DEAD
	if n.has_method("is_dead"):
		return bool(n.call("is_dead"))
	var hp: Variant = n.get("health")
	return hp != null and float(hp) <= 0.0

func _cycle_weapon(step: int) -> void:
	if reloading > 0.0:
		reloading = 0.0
	var i: int = owned.find(weapon)
	i = (i + step + owned.size()) % owned.size()
	weapon = owned[i]
	Game.notify(WeaponData.display_name(weapon), "info")
	Audio.play_at("reload", global_position + Vector3(0, 1.2, 0), -10.0, 1.4)

func give_weapon(w: int, rounds: int = 0) -> void:
	if not owned.has(w):
		owned.append(w)
		owned.sort()
		mag[w] = int(WeaponData.def(w)["mag"])
	var t: String = String(WeaponData.def(w).get("ammo_type", ""))
	if t != "" and rounds > 0:
		reserve[t] = int(reserve.get(t, 0)) + rounds

func _start_reload() -> void:
	if weapon == WeaponData.FISTS or reloading > 0.0:
		return
	var d: Dictionary = WeaponData.def(weapon)
	var t: String = String(d["ammo_type"])
	if int(mag.get(weapon, 0)) >= int(d["mag"]) or int(reserve.get(t, 0)) <= 0:
		return
	reloading = float(d["reload"])
	Audio.play_at("reload", global_position + Vector3(0, 1.2, 0), -4.0)

func _finish_reload() -> void:
	reloading = 0.0
	var d: Dictionary = WeaponData.def(weapon)
	var t: String = String(d["ammo_type"])
	var need: int = int(d["mag"]) - int(mag.get(weapon, 0))
	var take: int = mini(need, int(reserve.get(t, 0)))
	mag[weapon] = int(mag.get(weapon, 0)) + take
	reserve[t] = int(reserve.get(t, 0)) - take
	Audio.play_at("reload", global_position + Vector3(0, 1.2, 0), -4.0, 1.2)

## Current spread cone (radians) for the crosshair and for shots.
func current_spread() -> float:
	if weapon == WeaponData.FISTS:
		return 0.0
	var d: Dictionary = WeaponData.def(weapon)
	var move: float = clampf(Vector3(velocity.x, 0, velocity.z).length() / SPRINT, 0.0, 1.0)
	var s: float = float(d["spread"]) + bloom + float(d["move_spread"]) * move
	if model and model.crouched:
		s *= 0.7
	if not is_on_floor():
		s += 0.05
	return s

func _shoot() -> void:
	if _shoot_cd > 0.0 or reloading > 0.0 or weapon == WeaponData.FISTS:
		return
	var d: Dictionary = WeaponData.def(weapon)
	if int(mag.get(weapon, 0)) <= 0:
		_shoot_cd = 0.25
		Audio.play_at("dry_fire", global_position + Vector3(0, 1.3, 0), -6.0)
		_start_reload()
		return
	_shoot_cd = float(d["rate"])
	mag[weapon] = int(mag[weapon]) - 1
	var origin = cam.camera.global_position
	var aim_dir: Vector3 = -cam.camera.global_transform.basis.z
	var muzzle: Vector3 = global_position + Vector3(0, 1.42, 0) + aim_dir * 0.75 + model.global_transform.basis.x * 0.18
	var space = get_world_3d().direct_space_state
	var spread: float = current_spread()
	var cb: Basis = cam.camera.global_transform.basis
	var pellets: int = int(d["pellets"])
	var any_hit: String = ""
	for i in pellets:
		var ang: float = randf() * TAU
		var r: float = sqrt(randf()) * spread
		var dir: Vector3 = (aim_dir + cb.x * cos(ang) * r + cb.y * sin(ang) * r).normalized()
		var range_m: float = float(d["range"])
		var q = PhysicsRayQueryParameters3D.create(origin, origin + dir * range_m, 1 | (1 << 2) | (1 << 3) | (1 << 4) | (1 << 5) | (1 << 6))
		q.exclude = [get_rid()]
		var hit = space.intersect_ray(q)
		var end = origin + dir * range_m
		if not hit.is_empty():
			end = hit.position
			var res: String = _bullet_hit(hit, dir, origin.distance_to(end), d)
			if res == "kill" or (res == "head" and any_hit != "kill") or (res == "hit" and any_hit == ""):
				any_hit = res
		if CombatFX.inst and (i == 0 or randf() < 0.35):
			CombatFX.inst.tracer(muzzle, end)
		if i == 0:
			shot_fired.emit(muzzle, end)
	if CombatFX.inst:
		CombatFX.inst.muzzle_flash(muzzle, aim_dir, weapon == WeaponData.SHOTGUN)
	model.procedural.pulse("recoil")
	bloom = minf(bloom + float(d["bloom"]), 0.09)
	Audio.play_at(String(d["sound"]), global_position)
	if cam:
		cam.add_trauma(float(d["trauma"]))
		cam.add_recoil(float(d["recoil"]) * randf_range(0.8, 1.2))
		cam.yaw += randf_range(-1.0, 1.0) * float(d["recoil"]) * 0.25
	if any_hit != "":
		if any_hit == "head":
			Game.stat_add("headshots", 1.0)
		hit_confirmed.emit(any_hit)
		Audio.play_ui("hit_marker")
		CombatFX.hit_stop(1 if any_hit != "hit" else 0)
	if wanted:
		wanted.crime("gunfire", global_position)
	for npc: Node in get_tree().get_nodes_in_group("npc"):
		if (npc as Node3D).global_position.distance_to(global_position) < 55.0 and npc.has_method("hear_danger"):
			npc.hear_danger(global_position)
	if int(mag[weapon]) == 0:
		_start_reload()

## Resolve one projectile: damage with distance falloff and headshots, surface FX, physics push.
func _bullet_hit(hit: Dictionary, dir: Vector3, dist: float, d: Dictionary) -> String:
	var c: Object = hit.collider
	var pos: Vector3 = hit.position
	var nrm: Vector3 = hit.normal
	var n: Node = c as Node
	while n != null and not n.has_method("take_hit"):
		n = n.get_parent()
	var falloff: float = clampf(1.25 - dist / float(d["range"]), 0.35, 1.0)
	var dmg: float = float(d["damage"]) * falloff
	var fx: CombatFX = CombatFX.inst
	if n != null:
		var res: String = "hit"
		var is_char: bool = n is CharacterBody3D
		if is_char:
			var rel_y: float = pos.y - (n as Node3D).global_position.y
			if rel_y > 1.52:
				dmg *= 2.6
				res = "head"
			elif rel_y < 0.85:
				dmg *= 0.7
			if fx:
				fx.impact(pos, nrm, "flesh", false)
			if n.get("model") != null:
				var m: Node = n.get("model")
				var pr: Variant = m.get("procedural")
				if pr != null and pr is ProceduralPose:
					var pp: ProceduralPose = pr as ProceduralPose
					pp.flinch_dir = ((m as Node3D).global_transform.basis.inverse() * dir).normalized()
					pp.pulse("flinch")
		elif fx:
			fx.impact(pos, nrm, "metal", false)
			if n.has_method("glass_hit") and randf() < 0.5:
				n.call("glass_hit", pos, dir)
		if n is Knockable:
			n.take_hit(dmg, dir * float(d["impulse"]), self)
			return ""
		var was_alive: bool = not _is_dead(n)
		n.take_hit(dmg, dir * float(d["impulse"]), self)
		if was_alive and _is_dead(n):
			res = "kill"
		return res
	if c is RigidBody3D:
		(c as RigidBody3D).apply_impulse(dir * float(d["impulse"]) * 0.6, pos - (c as RigidBody3D).global_position)
		if fx:
			fx.impact(pos, nrm, "metal" if (c as Node).is_in_group("metal") else "wood", false)
		return ""
	if fx:
		var surf: String = "concrete"
		if c is Node:
			var sm: Variant = (c as Node).get_meta("surface", "")
			match String(sm):
				"terrain":
					surf = "sand" if pos.y < 0.4 else "foliage"
				"rail", "awning":
					surf = "glass" if String(sm) == "rail" else "foliage"
				"pier", "pier_side":
					surf = "wood"
		if world and pos.y < world.water_y + 0.05 and world.is_water(pos.x, pos.z):
			surf = "water"
		fx.impact(pos, nrm, surf, surf != "glass")
	return ""

# ---------------------------------------------------------------------------- cover
## Auto cover: crouching with a wall or low obstacle right in front of you. Hunkers the pose and makes
## enemy fire much less likely to land until you pop up to aim.
func _update_cover(crouch: bool, aiming: bool, delta: float) -> void:
	var was: bool = in_cover
	in_cover = false
	if crouch and is_on_floor():
		var space = get_world_3d().direct_space_state
		var fwd: Vector3 = -model.global_transform.basis.z
		var from: Vector3 = global_position + Vector3(0, 0.7, 0)
		var q = PhysicsRayQueryParameters3D.create(from, from + fwd * 0.95, 1 | (1 << 3) | (1 << 5))
		q.exclude = [get_rid()]
		in_cover = not space.intersect_ray(q).is_empty()
	model.procedural.set_pose("cover", in_cover and not aiming)
	if in_cover and not was:
		Audio.footstep(global_position, "concrete")

func cover_factor() -> float:
	if not in_cover:
		return 1.0
	return 0.55 if Input.is_action_pressed("aim") else 0.15

func take_hit(amount: float, impulse: Vector3, from: Node) -> void:
	if from is Node3D and from != self:
		damaged_from.emit((from as Node3D).global_position)
	take_damage(amount, impulse)

func take_damage(amount: float, impulse: Vector3) -> void:
	if state == State.DEAD:
		return
	if model and model.procedural and impulse.length_squared() > 0.01:
		model.procedural.flinch_dir = (model.global_transform.basis.inverse() * impulse.normalized()).normalized()
		model.procedural.pulse("flinch")
	var mult = 0.5 if String(Game.settings.difficulty) == "relaxed" else 1.0
	health -= amount * mult
	_hurt_t = 0.0
	velocity += impulse * 0.3
	if cam:
		cam.shake(0.2)
	if health <= 0.0:
		_die(impulse)

func _die(impulse: Vector3) -> void:
	state = State.DEAD
	health = 0.0
	if held:
		_drop()
	model.go_ragdoll(impulse * 2.0)
	_respawn_t = 5.0
	Game.notify("WASTED", "wasted")
	died.emit()

func _dead(delta: float) -> void:
	_respawn_t -= delta
	if _respawn_t <= 0.0:
		var fee: int = mini(Game.cash, 500)
		Game.add_cash(-fee, "Hospital bill")
		model.stop_ragdoll()
		health = max_health
		state = State.NORMAL
		var p = world.spawn_point("alton", Vector2(-506, 805))
		global_position = Vector3(p.x + 18.0, 1.0, p.y)
		reset_physics_interpolation()
		if wanted:
			wanted.clear()

func _respawn_safe() -> void:
	var p = world.spawn_point("ocean_drive", Vector2(465, -133))
	global_position = Vector3(p.x, 1.0, p.y)
	reset_physics_interpolation()
	velocity = Vector3.ZERO

# ---------------------------------------------------------------------------- interaction
func _scan_interactables() -> void:
	interact_target = null
	interact_text = ""
	var best: float = 2.6
	var fwd = -model.global_transform.basis.z
	var here = global_position
	if held:
		if held.is_ladder:
			interact_text = "E  Place ladder    Q  Lay it down"
		else:
			interact_text = "LMB/G  Throw    Q  Drop"
		return
	for group in ["interactable", "carryable", "ladder", "talkable", "animal", "shop"]:
		for n: Node in get_tree().get_nodes_in_group(group):
			if not (n is Node3D) or n == held:
				continue
			var p = (n as Node3D).global_position
			if group == "ladder" and n is Prop and (n as Prop).placed:
				p = (n as Prop).ladder_base() + Vector3(0, 0.9, 0)
			var d = p.distance_to(here + Vector3(0, 0.9, 0))
			var reach: float = n.get_meta("reach", 2.6)
			if d > reach:
				continue
			var to = (p - here)
			to.y = 0
			var facing = fwd.dot(to.normalized()) if to.length() > 0.2 else 1.0
			var score = d - facing * 0.8
			if score < best:
				best = score
				interact_target = n
	if interact_target and interact_target.has_method("interact_prompt"):
		interact_text = interact_target.interact_prompt(self)
	if vehicle == null:
		for v: Node in get_tree().get_nodes_in_group("vehicle"):
			if (v as Node3D).global_position.distance_to(here) < 3.6:
				var t2 = "F  Drive" + ((" " + String(v.get("display_name"))) if v.get("display_name") else "")
				interact_text = t2 if interact_text == "" else interact_text + "    " + t2
				break

func _interact() -> void:
	if held and held.is_ladder:
		_drop(true)
		return
	if interact_target and is_instance_valid(interact_target) and interact_target.has_method("interact"):
		interact_target.interact(self)

func _photo() -> void:
	# tourist snapshot: counts if a landmark (park, hotel, beach) is in view
	Audio.play_at("shutter", global_position)
	Game.notify("Photo saved to your phone.", "info")
	var spot: String = ""
	for p: Dictionary in world.parks:
		var c: Array = p["c"]
		if Vector2(float(c[0]), float(c[1])).distance_to(Vector2(global_position.x, global_position.z)) < 120.0:
			spot = "park:" + String(p.get("n", ""))
	if spot == "":
		var b = world.building_at(Vector2(global_position.x, global_position.z) + Vector2(-model.global_transform.basis.z.x, -model.global_transform.basis.z.z) * 12.0)
		if not b.is_empty() and String(b.get("k", "")) == "hotel":
			spot = "hotel:" + String(b.get("n", ""))
	if spot != "" and not Game.flags.get("photo_" + spot, false):
		Game.set_flag("photo_" + spot, true)
		Game.stat_add("photos")

# ---------------------------------------------------------------------------- stats
func _track_stats(delta: float) -> void:
	var moved = Vector2(global_position.x - _last_pos.x, global_position.z - _last_pos.z).length()
	_last_pos = global_position
	if moved > 5.0:
		return
	if state == State.NORMAL and is_on_floor():
		Game.stat_add("walked", moved)
		if Input.is_action_pressed("sprint") and moved > 0.01:
			Game.stat_add("sprint_time", delta)
		var col = get_last_slide_collision()
		if col:
			var c: Object = col.get_collider()
			if c is Node and (c as Node).is_in_group("roof"):
				var key = int(global_position.x / 12.0) * 100000 + int(global_position.z / 12.0)
				if not _roofs_seen.has(key):
					_roofs_seen[key] = true
					Game.stat_add("rooftops")
				Game.stat_set_max("max_roof_h", global_position.y)
		_footstep_t -= moved
		if _footstep_t <= 0.0:
			_footstep_t = 0.75 if model.speed < 5.0 else 1.05
			Audio.footstep(global_position, _surface_under())
	elif state == State.SWIM:
		Game.stat_add("swum", moved)

func _surface_under() -> String:
	var col = get_last_slide_collision()
	if col:
		var c: Object = col.get_collider()
		if c is Node and (c as Node).has_meta("surface"):
			return String((c as Node).get_meta("surface"))
	if world and world.terrain_height(global_position.x, global_position.z) < -0.05:
		return "sand"
	return "terrain"

func save_state() -> Dictionary:
	var mags: Dictionary = {}
	for k: int in mag:
		mags[str(k)] = mag[k]
	return {"x": global_position.x, "y": global_position.y + 0.5, "z": global_position.z, "hp": health, "char": character_id,
		"owned": owned.duplicate(), "mag": mags, "reserve": reserve.duplicate()}

func load_state(d: Dictionary) -> void:
	if d.is_empty():
		return
	global_position = Vector3(float(d.get("x", global_position.x)), float(d.get("y", 1.0)), float(d.get("z", global_position.z)))
	reset_physics_interpolation()
	health = float(d.get("hp", max_health))
	if d.has("owned"):
		owned.clear()
		for w in d["owned"]:
			owned.append(int(w))
		var mags: Dictionary = d.get("mag", {})
		for k in mags:
			mag[int(k)] = int(mags[k])
		var res: Dictionary = d.get("reserve", {})
		for k in res:
			reserve[String(k)] = int(res[k])
	elif d.has("ammo"):
		ammo = int(d["ammo"])
