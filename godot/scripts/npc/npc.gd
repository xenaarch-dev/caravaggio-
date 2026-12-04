class_name NPC
extends CharacterBody3D
## A person in South Beach. Roles: civilian, tourist, shopper, banker, jogger, beachgoer, clubber, gang (Ocean Kings),
## cartel (Los Manglares), cop, friend. They walk the real sidewalks, hang out in groups, talk (spoken lines),
## react to the player (bumps, horns, guns), flee, fight back, shoot, and ragdoll when knocked down.

enum S { WALK, HANG, FLEE, FIGHT, SHOOT, TALK, DEAD, DANCE, FOLLOW }

var role: String = "civilian"
var faction: String = "none"
var npc_name: String = ""
var friend_id: String = ""
var model: CharacterModel
var data: WorldData
var state: S = S.WALK
var health: float = 60.0
var edge: int = -1
var forward: bool = true
var side: float = 1.0
var s: float = 0.0
var walk_speed: float = 1.35
var hang_spot = Vector3.ZERO
var danger = Vector3.ZERO
var target: Node3D = null
var hostile: bool = false
var armed: bool = false
var _timer: float = 0.0
var _bark_cd: float = 0.0
var _shoot_cd: float = 0.0
var _gesture_cd: float = 0.0
var _talk_partner: NPC = null
var _dead_t: float = 0.0
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var crowd: Node = null
# perception (gangs, cartel, cops): awareness builds while they can see you, decays when they can't
var awareness: float = 0.0
var last_known: Vector3 = Vector3.ZERO
var _seen_t: float = 99.0           # seconds since they last saw the player
var _perc_t: float = 0.0
var _react_t: float = -1.0          # pending reaction (human reaction delay)
var _suspicious: bool = false

const BARKS := {
	"bump": ["Hey, watch it!", "Excuse me?", "Seriously?", "Eyes up, pal.", "Ay, cuidado!", "Do you mind?"],
	"horn": ["Relax!", "I'm walking here!", "Okay, okay!", "Calm down, it's South Beach."],
	"gun": ["He's got a gun!", "Run!", "Somebody call 911!", "Get down!", "Ay Dios mio!"],
	"hello": ["Hey.", "Morning.", "Nice day, huh?", "Hola.", "What's up?", "Hot one today.", "Love your shoes."],
	"night": ["Club's that way.", "You going to the party?", "Long night, huh?", "The music on Ocean is crazy tonight."],
	"gang_warn": ["This is Ocean Kings turf.", "Keep walking.", "You lost?", "Wrong park, friend."],
	"cartel_warn": ["Turn around. Now.", "Nothing to see here.", "Walk away while you can."],
	"cop": ["Move along.", "Everything okay here?", "Stay out of trouble."],
	"tourist": ["Can you take our picture?", "Where's the art deco museum?", "Is the beach this way?", "This place is amazing!"],
	"banker": ["I'm late for a meeting.", "Sorry, on a call.", "Markets are wild today."],
	"shopper": ["Have you been to the new boutique?", "Everything's on sale!", "My feet hurt."],
}

func setup(r: String, cid: String, wd: WorldData, seed: int) -> void:
	role = r
	data = wd
	rng.seed = seed
	collision_layer = 1 << 2
	collision_mask = 1 | (1 << 1) | (1 << 2) | (1 << 3) | (1 << 6)
	floor_max_angle = deg_to_rad(66.0)
	floor_snap_length = 0.4
	var cs: CollisionShape3D = CollisionShape3D.new()
	var cap: CapsuleShape3D = CapsuleShape3D.new()
	cap.radius = 0.28
	cap.height = 1.7
	cs.shape = cap
	cs.position = Vector3(0, 0.85, 0)
	add_child(cs)
	model = CharacterModel.new()
	add_child(model)
	model.setup(cid)
	add_to_group("npc")
	add_to_group("talkable")
	set_meta("reach", 2.2)
	match role:
		"jogger": walk_speed = 3.6
		"banker": walk_speed = 1.55
		"tourist", "beachgoer": walk_speed = 1.05
		"cop":
			faction = "police"
			armed = true
			health = 120.0
		"gang":
			faction = "ocean_kings"
			health = 90.0
			armed = rng.randf() < 0.35
		"cartel":
			faction = "manglares"
			armed = true
			health = 110.0
		"friend":
			health = 100.0
	walk_speed *= rng.randf_range(0.9, 1.12)
	_gesture_cd = rng.randf_range(3.0, 12.0)

func start_walk(ei: int, fwd: bool, along: float, sd: float) -> void:
	edge = ei
	forward = fwd
	s = along
	side = sd
	state = S.WALK
	global_position = _walk_point(s) + Vector3(0, 0.05, 0)

func start_hang(spot: Vector3, face: Vector3) -> void:
	hang_spot = spot
	state = S.HANG
	global_position = spot
	var d = face - spot
	model.rotation.y = atan2(-d.x, -d.z)

func _edge_poly() -> PackedVector2Array:
	return data.edges[edge]["poly"]

func _walk_point(dist: float) -> Vector3:
	var e: Dictionary = data.edges[edge]
	var L: float = e["len"]
	var r = WorldData.along(e["poly"], clampf(dist if forward else L - dist, 0.0, L))
	var dir: Vector2 = (r[1] as Vector2) * (1.0 if forward else -1.0)
	var right: Vector2 = Vector2(-dir.y, dir.x)
	var off = float(e.get("w", 8.0)) * 0.5 + 1.6
	var p: Vector2 = (r[0] as Vector2) + right * off * side
	return Vector3(p.x, data.walk_y, p.y)

func _next_edge() -> void:
	var e: Dictionary = data.edges[edge]
	var node = int(e["b"]) if forward else int(e["a"])
	var opts: Array = data.node_edges[node]
	if opts.size() <= 1:
		forward = not forward
		s = 0.0
		return
	var pick: int = opts[rng.randi() % opts.size()]
	if pick == edge and opts.size() > 1:
		pick = opts[(opts.find(pick) + 1) % opts.size()]
	var ne: Dictionary = data.edges[pick]
	forward = int(ne["a"]) == node
	edge = pick
	s = 0.0
	if rng.randf() < 0.25:
		side = -side    # cross the street at the corner

# ---------------------------------------------------------------------------- tick
func _physics_process(delta: float) -> void:
	_bark_cd -= delta
	_shoot_cd -= delta
	_gesture_cd -= delta
	_timer -= delta
	var player: Player = Game.player as Player
	var far = player == null or global_position.distance_to(player.global_position) > 70.0
	match state:
		S.WALK: _do_walk(delta, far)
		S.HANG: _do_hang(delta)
		S.FLEE: _do_flee(delta)
		S.FIGHT: _do_fight(delta)
		S.SHOOT: _do_shoot(delta)
		S.TALK: _do_talk(delta)
		S.DANCE: _do_dance(delta)
		S.FOLLOW: _do_follow(delta)
		S.DEAD:
			_dead_t += delta
			if _dead_t > 40.0:
				queue_free()
			return
	if not far and state != S.DEAD:
		_react_to_player(player, delta)
		if role in ["gang", "cartel", "cop"]:
			_perceive(player, delta)

func _move_toward(goal: Vector3, speed: float, delta: float, far: bool = false) -> void:
	var to = goal - global_position
	to.y = 0
	var d = to.length()
	var v = Vector3.ZERO
	if d > 0.05:
		v = to / d * minf(speed, d / maxf(delta, 0.001))
	if far:
		# cheap path far from the player: no collision
		global_position += v * delta
		global_position.y = data.walk_y if data.terrain_height(global_position.x, global_position.z) > -0.05 else data.terrain_height(global_position.x, global_position.z)
		velocity = v
	else:
		velocity.x = lerpf(velocity.x, v.x, 1.0 - exp(-8.0 * delta))
		velocity.z = lerpf(velocity.z, v.z, 1.0 - exp(-8.0 * delta))
		velocity.y = velocity.y - 18.0 * delta if not is_on_floor() else -0.5
		move_and_slide()
	var hv: Vector3 = Vector3(velocity.x, 0, velocity.z)
	if hv.length() > 0.15:
		model.rotation.y = lerp_angle(model.rotation.y, atan2(-hv.x, -hv.z), 1.0 - exp(-8.0 * delta))
	model.speed = hv.length()

func _do_walk(delta: float, far: bool) -> void:
	if edge < 0:
		state = S.HANG
		return
	var e: Dictionary = data.edges[edge]
	var L: float = e["len"]
	s += walk_speed * delta
	if s >= L:
		_next_edge()
	var goal = _walk_point(s + 1.5)
	_move_toward(goal, walk_speed, delta, far)
	# shoppers pop into shops, tourists stop for photos
	if role == "tourist" and _gesture_cd <= 0.0:
		_gesture_cd = rng.randf_range(15.0, 40.0)
		_timer = rng.randf_range(3.0, 6.0)
		hang_spot = global_position
		state = S.HANG

var _idle: String = ""
var _idle_t: float = 0.0

func _do_hang(delta: float) -> void:
	_move_toward(hang_spot, 1.2, delta)
	# idle life: scroll the phone, wave at someone, chat with gestures, glance around
	_idle_t -= delta
	if _idle_t <= 0.0:
		model.procedural.set_pose("phone", false)
		model.procedural.set_pose("wave", false)
		var roll: float = rng.randf()
		if roll < 0.35 and role != "cop":
			_idle = "phone"
			_idle_t = rng.randf_range(6.0, 16.0)
			model.procedural.set_pose("phone", true)
		elif roll < 0.42:
			_idle = "wave"
			_idle_t = rng.randf_range(1.2, 2.2)
			model.procedural.set_pose("wave", true)
		else:
			_idle = "chat"
			_idle_t = rng.randf_range(4.0, 10.0)
	if _idle == "chat" and _gesture_cd <= 0.0:
		_gesture_cd = rng.randf_range(4.0, 11.0)
		model.gesture(["Agree", "HeadShake", "Agree"][rng.randi() % 3])
	if role in ["tourist", "civilian", "shopper"] and _timer <= 0.0 and edge >= 0:
		state = S.WALK
	if role == "clubber" and Game.night_factor() > 0.5:
		state = S.DANCE

func _do_dance(delta: float) -> void:
	model.dancing = true
	_move_toward(hang_spot, 1.0, delta)
	if Game.night_factor() < 0.2:
		model.dancing = false
		state = S.HANG

func _do_flee(delta: float) -> void:
	var away = global_position - danger
	away.y = 0
	if away.length() < 0.1:
		away = Vector3(rng.randf_range(-1, 1), 0, rng.randf_range(-1, 1))
	_move_toward(global_position + away.normalized() * 6.0, 5.5, delta)
	if _timer <= 0.0:
		state = S.WALK if edge >= 0 else S.HANG
		if edge < 0:
			hang_spot = global_position

func _do_follow(delta: float) -> void:
	if target == null or not is_instance_valid(target):
		state = S.HANG
		return
	var d = global_position.distance_to(target.global_position)
	if d > 2.5:
		_move_toward(target.global_position, 4.0 if d > 6.0 else 1.6, delta)
	else:
		_move_toward(global_position, 0.0, delta)

func _do_fight(delta: float) -> void:
	if target == null or not is_instance_valid(target):
		state = S.HANG
		hostile = false
		return
	var d = global_position.distance_to(target.global_position)
	if armed and d > 4.0:
		state = S.SHOOT
		return
	if d > 1.4:
		_move_toward(target.global_position, 4.6, delta)
	else:
		_move_toward(global_position, 0.0, delta)
		var to = target.global_position - global_position
		model.rotation.y = atan2(-to.x, -to.z)
		if _shoot_cd <= 0.0:
			_shoot_cd = 1.1
			model.procedural.punch_side = -model.procedural.punch_side
			model.procedural.pulse("punch")
			if target.has_method("take_hit"):
				target.take_hit(9.0, (to.normalized() + Vector3.UP * 0.3) * 4.0, self)
				Audio.play_at("punch", global_position)
	if d > 40.0:
		state = S.HANG
		hostile = false

func _do_shoot(delta: float) -> void:
	if target == null or not is_instance_valid(target):
		state = S.HANG
		return
	# lost sight of the player: go to where they were last seen, then give up
	if target == Game.player and _seen_t > 2.5 and last_known != Vector3.ZERO:
		model.procedural.set_pose("aim", false)
		_move_toward(last_known, 3.2, delta)
		if global_position.distance_to(last_known) < 2.0 and _seen_t > 9.0:
			hostile = false
			state = S.HANG
			hang_spot = global_position
			awareness = 0.45
			bark("cop" if role == "cop" else "gang_warn")
		return
	var to = target.global_position - global_position
	var d = to.length()
	model.rotation.y = lerp_angle(model.rotation.y, atan2(-to.x, -to.z), 1.0 - exp(-10.0 * delta))
	model.procedural.set_pose("aim", true)
	model.procedural.aim_dir = (model.global_transform.basis.inverse() * to.normalized()).normalized()
	if d > 30.0:
		_move_toward(target.global_position, 4.2, delta)
	elif d < 5.0:
		_move_toward(global_position - to.normalized() * 3.0, 2.0, delta)
	else:
		_move_toward(global_position, 0.0, delta)
	if _shoot_cd <= 0.0 and d < 45.0:
		_shoot_cd = rng.randf_range(0.9, 1.8)
		Audio.play_at("gunshot", global_position, -2.0)
		# line of sight + inaccuracy that improves when the target stands still
		var space = get_world_3d().direct_space_state
		var q = PhysicsRayQueryParameters3D.create(global_position + Vector3(0, 1.4, 0), target.global_position + Vector3(0, 1.2, 0), 1 | (1 << 1) | (1 << 3))
		q.exclude = [get_rid()]
		var hit = space.intersect_ray(q)
		var moving: float = 1.0
		if target is CharacterBody3D:
			moving = clampf((target as CharacterBody3D).velocity.length() / 5.0, 0.0, 1.0)
		var chance: float = clampf(0.55 - d * 0.01 - moving * 0.25, 0.08, 0.6)
		if String(Game.settings.difficulty) == "relaxed":
			chance *= 0.6
		if target is Player:
			chance *= (target as Player).cover_factor()
		var muzzle: Vector3 = global_position + Vector3(0, 1.42, 0) + to.normalized() * 0.7
		var aim_at: Vector3 = target.global_position + Vector3(0, 1.2, 0)
		var landed: bool = not hit.is_empty() and hit.collider == target and rng.randf() < chance and target.has_method("take_hit")
		var fx: CombatFX = CombatFX.inst
		if landed:
			target.take_hit(12.0, to.normalized() * 2.0, self)
			if fx:
				fx.tracer(muzzle, aim_at)
		elif fx:
			# near miss: the round cracks past and kicks up the ground or wall behind the target
			var miss: Vector3 = aim_at + Vector3(rng.randf_range(-1.2, 1.2), rng.randf_range(-1.1, 0.8), rng.randf_range(-1.2, 1.2))
			var mq = PhysicsRayQueryParameters3D.create(muzzle, muzzle + (miss - muzzle).normalized() * 80.0, 1)
			var mh: Dictionary = space.intersect_ray(mq)
			if not mh.is_empty():
				fx.tracer(muzzle, mh["position"])
				fx.impact(mh["position"], mh["normal"], "concrete")
			if rng.randf() < 0.3 and (miss - aim_at).length() < 1.4:
				Audio.play_at("ricochet", aim_at, -6.0)
		if fx:
			fx.muzzle_flash(muzzle, to.normalized())
	if d > 70.0:
		model.procedural.set_pose("aim", false)
		state = S.HANG
		hostile = false

func _do_talk(delta: float) -> void:
	var player: Node3D = Game.player as Node3D
	_move_toward(global_position, 0.0, delta)
	if player:
		var to = player.global_position - global_position
		model.rotation.y = lerp_angle(model.rotation.y, atan2(-to.x, -to.z), 1.0 - exp(-6.0 * delta))
		model.procedural.look_target = model.global_transform.affine_inverse() * (player.global_position + Vector3(0, 1.6, 0))
		if to.length() > 6.0:
			end_talk()

func end_talk() -> void:
	model.procedural.look_target = Vector3.ZERO
	state = S.WALK if edge >= 0 else S.HANG

# ---------------------------------------------------------------------------- reactions
func _react_to_player(player: Player, _delta: float) -> void:
	if player == null:
		return
	var d = global_position.distance_to(player.global_position)
	# head turns toward the player when they pass close by
	if d < 5.0 and state in [S.WALK, S.HANG]:
		model.procedural.look_target = model.global_transform.affine_inverse() * (player.global_position + Vector3(0, 1.6, 0))
	elif state != S.TALK:
		model.procedural.look_target = Vector3.ZERO
	if d < 0.9 and player.state == Player.State.NORMAL and player.model.speed > 3.0 and _bark_cd <= 0.0 and state in [S.WALK, S.HANG]:
		_bark_cd = 6.0
		model.gesture("HeadShake")
		bark("bump")
		velocity += (global_position - player.global_position).normalized() * 2.0
	if role == "cop" and player.wanted and player.wanted.get("level") > 0 and d < 35.0 and state != S.SHOOT and state != S.FIGHT:
		target = player
		hostile = true
		state = S.SHOOT if player.wanted.get("level") >= 2 else S.FIGHT
	if d < 3.5 and state == S.WALK and _bark_cd <= 0.0 and rng.randf() < 0.004:
		_bark_cd = 25.0
		var bank = "night" if Game.night_factor() > 0.5 else (role if BARKS.has(role) else "hello")
		bark(bank)

## Sight-based awareness at ~8 Hz with a view cone, line of sight, distance, darkness and stance.
## Thresholds use hysteresis (suspicious at 0.35, calm again below 0.2) and alerts wait a human
## reaction delay before they act.
func _perceive(player: Player, delta: float) -> void:
	_seen_t += delta
	if _react_t >= 0.0:
		_react_t -= delta
		if _react_t < 0.0 and not hostile and state != S.DEAD:
			provoke(player)
	_perc_t -= delta
	if _perc_t > 0.0:
		return
	var dt: float = 0.125 + rng.randf() * 0.02
	_perc_t = dt
	if player.state == Player.State.DEAD:
		awareness = maxf(0.0, awareness - dt * 0.5)
		return
	var to: Vector3 = player.global_position - global_position
	var d: float = to.length()
	var sight: float = lerpf(40.0, 22.0, Game.night_factor())
	if player.model and player.model.crouched:
		sight *= 0.6
	var visible: bool = false
	if d < sight:
		var fwd: Vector3 = -model.global_transform.basis.z
		var cone_ok: bool = d < 3.0 or fwd.dot(to.normalized()) > 0.5
		if cone_ok:
			var q = PhysicsRayQueryParameters3D.create(global_position + Vector3(0, 1.6, 0), player.global_position + Vector3(0, 1.2, 0), 1)
			q.exclude = [get_rid()]
			visible = get_world_3d().direct_space_state.intersect_ray(q).is_empty()
	var threat: bool = _player_aims_at_me(player)
	if visible:
		_seen_t = 0.0
		last_known = player.global_position
		var gain: float = (1.25 - d / sight)
		if threat:
			gain *= 3.0
		if player.model and player.model.speed > 6.0:
			gain *= 1.4
		awareness = clampf(awareness + gain * dt, 0.0, 1.0)
	else:
		awareness = maxf(0.0, awareness - dt * (0.12 if hostile else 0.2))
	# suspicious: watch the player, warn them off
	if not _suspicious and awareness > 0.35:
		_suspicious = true
		if not hostile and _bark_cd <= 0.0:
			_bark_cd = 9.0
			bark("cartel_warn" if role == "cartel" else ("cop" if role == "cop" else "gang_warn"))
	elif _suspicious and awareness < 0.2:
		_suspicious = false
	if _suspicious and not hostile and state in [S.HANG, S.WALK]:
		model.procedural.look_target = model.global_transform.affine_inverse() * (player.global_position + Vector3(0, 1.6, 0))
	# alerted: does the situation justify a fight?
	if awareness > 0.85 and not hostile and _react_t < 0.0:
		var trigger: bool = threat
		if role == "gang" and not Game.flags.get("truce", false):
			trigger = trigger or (Game.night_factor() > 0.6 and d < 4.0)
		elif role == "cartel":
			trigger = trigger or (Game.night_factor() > 0.4 and d < 7.0)
		elif role == "cop":
			trigger = player.wanted != null and int(player.wanted.get("level")) > 0
		if trigger:
			_react_t = rng.randf_range(0.25, 0.5)

func _player_aims_at_me(player: Player) -> bool:
	if player.weapon == WeaponData.FISTS or not Input.is_action_pressed("aim") or player.cam == null:
		return false
	var cam: Camera3D = player.cam.camera
	var to: Vector3 = (global_position + Vector3(0, 1.3, 0) - cam.global_position)
	return to.length() < 45.0 and (-cam.global_transform.basis.z).dot(to.normalized()) > 0.985

func bark(bank: String) -> void:
	var lines: Array = BARKS.get(bank, BARKS["hello"])
	var who = npc_name if npc_name != "" else role.capitalize()
	Game.say(who, lines[rng.randi() % lines.size()], model.female, false, rng.randf_range(0.95, 1.1), 1.0)

func hear_danger(at: Vector3) -> void:
	if state == S.DEAD:
		return
	if role in ["cop", "cartel"] or (role == "gang" and global_position.distance_to(at) < 25.0):
		awareness = 1.0
		last_known = at
		_seen_t = minf(_seen_t, 1.0)
		if Game.player and _react_t < 0.0 and not hostile:
			_react_t = rng.randf_range(0.2, 0.45)
		return
	danger = at
	_timer = rng.randf_range(6.0, 10.0)
	_clear_idle()
	state = S.FLEE
	if _bark_cd <= 0.0 and rng.randf() < 0.4:
		_bark_cd = 5.0
		bark("gun")

func hear_horn(_at: Vector3) -> void:
	if _bark_cd <= 0.0 and state == S.WALK and rng.randf() < 0.5:
		_bark_cd = 8.0
		bark("horn")

func _clear_idle() -> void:
	_idle = ""
	_idle_t = 0.0
	if model and model.procedural:
		model.procedural.set_pose("phone", false)
		model.procedural.set_pose("wave", false)

func provoke(who: Node3D) -> void:
	_clear_idle()
	target = who
	hostile = true
	state = S.SHOOT if armed and role != "cop" else S.FIGHT
	# the rest of the crew joins in
	if faction in ["ocean_kings", "manglares"]:
		for n: Node in get_tree().get_nodes_in_group("npc"):
			var o: NPC = n as NPC
			if o and o != self and o.faction == faction and o.state != S.DEAD and o.global_position.distance_to(global_position) < 30.0 and not o.hostile:
				o.target = who
				o.hostile = true
				o.state = S.SHOOT if o.armed else S.FIGHT

func take_hit(amount: float, impulse: Vector3, from: Node) -> void:
	if state == S.DEAD:
		return
	health -= amount
	if health <= 0.0:
		_die(impulse)
		if from is Player and (from as Player).wanted:
			(from as Player).wanted.crime("kill_cop" if role == "cop" else "kill", global_position)
		return
	velocity += impulse * 0.4
	# hit reaction: snap the torso away from the impact direction
	if model and model.procedural and impulse.length_squared() > 0.01:
		model.procedural.flinch_dir = (model.global_transform.basis.inverse() * impulse.normalized()).normalized()
		model.procedural.pulse("flinch")
	if from is Player:
		if role in ["gang", "cartel", "cop"] or rng.randf() < 0.2:
			provoke(from as Node3D)
		else:
			danger = (from as Node3D).global_position
			_timer = 8.0
			state = S.FLEE
			bark("gun")
	if amount > 30.0:
		_die(impulse)

func is_dead() -> bool:
	return state == S.DEAD

func _die(impulse: Vector3) -> void:
	state = S.DEAD
	health = 0.0
	remove_from_group("talkable")
	collision_layer = 0
	velocity = Vector3.ZERO
	model.go_ragdoll(impulse)
	if role == "friend" and friend_id != "":
		Game.add_relationship(friend_id, -40)

# ---------------------------------------------------------------------------- talking
func interact_prompt(_p: Node) -> String:
	if state == S.DEAD or hostile:
		return ""
	if role == "friend":
		return "E  Talk to " + npc_name
	return "E  Talk"

func interact(p: Node) -> void:
	if state == S.DEAD or hostile:
		return
	state = S.TALK
	var dlg = get_tree().get_first_node_in_group("dialogue")
	if dlg and dlg.has_method("start_with"):
		dlg.start_with(self, p)
