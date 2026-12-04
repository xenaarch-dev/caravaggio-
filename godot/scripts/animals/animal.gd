class_name Animal
extends CharacterBody3D
## Procedural dog or cat with shell fur. Body parts hang off pivots so the creature can really move:
## four-legged gait (dogs trot on diagonals, cats walk in sequence), breathing, ear twitches, tail language.
## Behaviours: idle, wander, sniff, sit, lie down, stretch (front then back), groom / scratch, shake off water,
## sleep (curled at night), follow, fetch (dogs), petted (cats purr, dogs wag and roll over), flee, adopted pet.

enum B { IDLE, WANDER, SNIFF, SIT, LIE, STRETCH, GROOM, SHAKE, SLEEP, FOLLOW, FETCH, PETTED, FLEE, ROLL }

var species: String = "cat"
var pet_name: String = "Luna"
var breed: String = ""
var data: WorldData
var behaviour: B = B.IDLE
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var size: float = 1.0
var owner_node: Node3D = null
var adopted: bool = false
var petted_count: int = 0
var _t: float = 0.0
var _phase: float = 0.0
var _speed: float = 0.0
var _goal = Vector3.ZERO
var _purr: AudioStreamPlayer3D
var _fetch_ball: Prop = null
var _carrying: bool = false
var _wet: float = 0.0
var _excite: float = 0.0
var _blend = {}                 # pose weights: sit, lie, stretch_f, stretch_b, groom, roll, curl
# pivots
var body: Node3D
var chest: Node3D
var neck: Node3D
var head: Node3D
var jaw: Node3D
var ears: Array[Node3D] = []
var tail: Array[Node3D] = []
var legs: Array = []              # [{hip, knee, paw, front, side}]
var fur_mat: ShaderMaterial
var shells: Array[MeshInstance3D] = []
var _shell_on: bool = true
var mouth: Node3D

const CAT_NAMES := ["Luna", "Mango", "Coco", "Pimienta", "Gato", "Salsa", "Nube", "Churro", "Mimi", "Tigre", "Bombon", "Kiki"]
const DOG_NAMES := ["Milo", "Rocky", "Bella", "Canela", "Toby", "Lola", "Bruno", "Nala", "Max", "Pepe", "Chispa", "Duke"]

func setup(sp: String, wd: WorldData, seed: int) -> void:
	species = sp
	data = wd
	rng.seed = seed
	collision_layer = 1 << 5
	collision_mask = 1 | (1 << 1) | (1 << 3)
	floor_max_angle = deg_to_rad(66.0)
	floor_snap_length = 0.35
	add_to_group("animal")
	set_meta("reach", 1.8)
	for k in ["sit", "lie", "stretch_f", "stretch_b", "groom", "roll", "curl", "sniff", "scratch"]:
		_blend[k] = 0.0
	var names = CAT_NAMES if species == "cat" else DOG_NAMES
	pet_name = names[rng.randi() % names.size()]
	_make_fur()
	_build_body()
	var cs: CollisionShape3D = CollisionShape3D.new()
	var cap: CapsuleShape3D = CapsuleShape3D.new()
	cap.radius = 0.12 * size if species == "cat" else 0.2 * size
	cap.height = 0.5 * size if species == "cat" else 0.85 * size
	cs.shape = cap
	cs.rotation.x = PI * 0.5
	cs.position = Vector3(0, cap.radius + 0.02, 0)
	add_child(cs)
	_purr = AudioStreamPlayer3D.new()
	_purr.stream = Audio.streams.get("purr")
	_purr.unit_size = 1.5
	_purr.max_distance = 12.0
	_purr.volume_db = -6.0
	add_child(_purr)
	_t = rng.randf_range(1.0, 4.0)

# ---------------------------------------------------------------------------- appearance
func _make_fur() -> void:
	fur_mat = ShaderMaterial.new()
	fur_mat.shader = load("res://shaders/fur.gdshader")
	var r = rng.randf()
	if species == "cat":
		size = rng.randf_range(0.9, 1.08)
		fur_mat.set_shader_parameter("fur_length", 0.028)
		fur_mat.set_shader_parameter("density", 420.0)
		if r < 0.25:
			breed = "orange tabby"
			fur_mat.set_shader_parameter("coat_a", Color(0.9, 0.55, 0.22))
			fur_mat.set_shader_parameter("coat_b", Color(0.62, 0.3, 0.1))
			fur_mat.set_shader_parameter("pattern", 1)
		elif r < 0.45:
			breed = "tuxedo"
			fur_mat.set_shader_parameter("coat_b", Color(0.05, 0.05, 0.06))
			fur_mat.set_shader_parameter("coat_c", Color(0.95, 0.95, 0.93))
			fur_mat.set_shader_parameter("pattern", 3)
		elif r < 0.65:
			breed = "calico"
			fur_mat.set_shader_parameter("coat_a", Color(0.92, 0.6, 0.3))
			fur_mat.set_shader_parameter("coat_b", Color(0.12, 0.1, 0.08))
			fur_mat.set_shader_parameter("coat_c", Color(0.96, 0.95, 0.92))
			fur_mat.set_shader_parameter("pattern", 2)
		elif r < 0.82:
			breed = "grey tabby"
			fur_mat.set_shader_parameter("coat_a", Color(0.55, 0.55, 0.53))
			fur_mat.set_shader_parameter("coat_b", Color(0.22, 0.22, 0.22))
			fur_mat.set_shader_parameter("pattern", 1)
		else:
			breed = "black cat"
			fur_mat.set_shader_parameter("coat_a", Color(0.06, 0.06, 0.07))
			fur_mat.set_shader_parameter("pattern", 0)
	else:
		if r < 0.25:
			breed = "golden retriever"
			size = 1.0
			fur_mat.set_shader_parameter("coat_a", Color(0.85, 0.62, 0.32))
			fur_mat.set_shader_parameter("fur_length", 0.05)
			fur_mat.set_shader_parameter("stiffness", 0.35)
		elif r < 0.45:
			breed = "husky"
			size = 1.0
			fur_mat.set_shader_parameter("coat_a", Color(0.3, 0.3, 0.32))
			fur_mat.set_shader_parameter("coat_c", Color(0.95, 0.95, 0.95))
			fur_mat.set_shader_parameter("pattern", 4)
			fur_mat.set_shader_parameter("fur_length", 0.045)
		elif r < 0.65:
			breed = "chihuahua"
			size = 0.45
			fur_mat.set_shader_parameter("coat_a", Color(0.82, 0.68, 0.48))
			fur_mat.set_shader_parameter("fur_length", 0.012)
		elif r < 0.82:
			breed = "black lab"
			size = 1.0
			fur_mat.set_shader_parameter("coat_a", Color(0.06, 0.06, 0.06))
			fur_mat.set_shader_parameter("fur_length", 0.018)
		else:
			breed = "beagle"
			size = 0.7
			fur_mat.set_shader_parameter("coat_a", Color(0.7, 0.45, 0.2))
			fur_mat.set_shader_parameter("coat_b", Color(0.1, 0.08, 0.06))
			fur_mat.set_shader_parameter("coat_c", Color(0.95, 0.93, 0.9))
			fur_mat.set_shader_parameter("pattern", 2)
			fur_mat.set_shader_parameter("fur_length", 0.015)
		fur_mat.set_shader_parameter("density", 300.0)

func _part(parent: Node3D, mesh: Mesh, xf: Transform3D, furry: bool = true, mat: Material = null) -> MeshInstance3D:
	var mi: MeshInstance3D = MeshInstance3D.new()
	mi.mesh = mesh
	mi.transform = xf
	parent.add_child(mi)
	if furry:
		mi.material_override = fur_mat
		mi.set_instance_shader_parameter("shell", 0.0)
		var n = 10 if species == "cat" else 12
		for k in range(1, n + 1):
			var sh: MeshInstance3D = MeshInstance3D.new()
			sh.mesh = mesh
			sh.material_override = fur_mat
			sh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			sh.set_instance_shader_parameter("shell", float(k) / n)
			mi.add_child(sh)
			shells.append(sh)
	else:
		mi.material_override = mat
	return mi

func _ellipsoid(rx: float, ry: float, rz: float) -> SphereMesh:
	var m: SphereMesh = SphereMesh.new()
	m.radius = 1.0
	m.height = 2.0
	m.radial_segments = 20
	m.rings = 12
	return m

func _capsule(r: float, h: float) -> CapsuleMesh:
	var m: CapsuleMesh = CapsuleMesh.new()
	m.radius = r
	m.height = maxf(h, r * 2.05)
	m.radial_segments = 12
	m.rings = 4
	return m

func _build_body() -> void:
	var s = size
	var cat = species == "cat"
	var L = (0.42 if cat else 0.66) * s          # torso length
	var hip_h = (0.24 if cat else 0.5) * s       # hip height
	var r = (0.085 if cat else 0.15) * s          # torso radius
	var leg_up = hip_h * 0.52
	var leg_lo = hip_h * 0.48
	var leg_r = (0.022 if cat else 0.042) * s
	body = Node3D.new()
	body.position = Vector3(0, hip_h, 0)
	add_child(body)
	var sph = _ellipsoid(1, 1, 1)
	# torso: rear haunch + belly + chest
	_part(body, sph, Transform3D(Basis().scaled(Vector3(r * 1.05, r * 1.0, r * 1.25)), Vector3(0, 0.0, L * 0.38)))
	_part(body, sph, Transform3D(Basis().scaled(Vector3(r * 0.95, r * 0.92, L * 0.55)), Vector3(0, 0.0, 0.0)))
	chest = Node3D.new()
	chest.position = Vector3(0, r * 0.15, -L * 0.36)
	body.add_child(chest)
	_part(chest, sph, Transform3D(Basis().scaled(Vector3(r * 1.0, r * 1.12, r * 1.15)), Vector3.ZERO))
	# neck + head
	neck = Node3D.new()
	neck.position = Vector3(0, r * 0.6, -r * 0.6)
	neck.rotation.x = deg_to_rad(-35 if cat else -40)
	chest.add_child(neck)
	_part(neck, _capsule(r * 0.55, r * 1.8), Transform3D(Basis(), Vector3(0, r * 0.7, 0)))
	head = Node3D.new()
	head.position = Vector3(0, r * 1.5, 0)
	head.rotation.x = deg_to_rad(35 if cat else 40)
	neck.add_child(head)
	var hr = (0.07 if cat else 0.11) * s
	_part(head, sph, Transform3D(Basis().scaled(Vector3(hr * 1.05, hr * 0.95, hr * 1.0)), Vector3.ZERO))
	var snout_len = (0.05 if cat else 0.13) * s
	_part(head, _capsule(hr * (0.42 if cat else 0.5), snout_len + hr * 0.5), Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(0, -hr * 0.25, -hr * 0.75 - snout_len * 0.4)))
	var nose_m: StandardMaterial3D = StandardMaterial3D.new()
	nose_m.albedo_color = Color(0.08, 0.06, 0.06) if not cat else Color(0.85, 0.45, 0.5)
	nose_m.roughness = 0.25
	var nose: SphereMesh = SphereMesh.new()
	nose.radius = hr * 0.16
	nose.height = hr * 0.28
	_part(head, nose, Transform3D(Basis(), Vector3(0, -hr * 0.12, -hr * 0.85 - snout_len * 0.85)), false, nose_m)
	mouth = Node3D.new()
	mouth.position = Vector3(0, -hr * 0.45, -hr * 0.8 - snout_len * 0.6)
	head.add_child(mouth)
	var eye_m: StandardMaterial3D = StandardMaterial3D.new()
	eye_m.albedo_color = Color(0.75, 0.82, 0.25) if cat else Color(0.18, 0.1, 0.05)
	eye_m.roughness = 0.05
	eye_m.metallic_specular = 1.0
	eye_m.emission_enabled = cat
	eye_m.emission = Color(0.4, 0.5, 0.1)
	eye_m.emission_energy_multiplier = 0.3
	var eye: SphereMesh = SphereMesh.new()
	eye.radius = hr * 0.17
	eye.height = hr * 0.34
	for sx in [-1.0, 1.0]:
		_part(head, eye, Transform3D(Basis(), Vector3(sx * hr * 0.42, hr * 0.18, -hr * 0.78)), false, eye_m)
		var ear: Node3D = Node3D.new()
		ear.position = Vector3(sx * hr * (0.55 if cat else 0.62), hr * (0.75 if cat else 0.55), -hr * 0.05)
		head.add_child(ear)
		var em = PrismMesh.new() if cat else CapsuleMesh.new()
		if cat:
			(em as PrismMesh).size = Vector3(hr * 0.75, hr * 0.85, hr * 0.12)
			_part(ear, em, Transform3D(Basis(Vector3.FORWARD, sx * -0.15), Vector3(0, hr * 0.35, 0)))
		else:
			(em as CapsuleMesh).radius = hr * 0.28
			(em as CapsuleMesh).height = hr * (0.9 if breed in ["golden retriever", "black lab", "beagle"] else 1.1)
			var floppy = breed in ["golden retriever", "black lab", "beagle"]
			_part(ear, em, Transform3D(Basis(Vector3.FORWARD, sx * (1.2 if floppy else -0.2)).scaled(Vector3(1, 1, 0.35)), Vector3(sx * hr * (0.25 if floppy else 0.0), hr * (-0.25 if floppy else 0.4), 0)))
		ears.append(ear)
	# tail chain
	var parent = body
	var tl = (0.26 if cat else 0.3) * s
	var seg = tl / 5.0
	var tr = (0.022 if cat else 0.035) * s
	var base: Node3D = Node3D.new()
	base.position = Vector3(0, r * 0.45, L * 0.5)
	base.rotation.x = deg_to_rad(-30 if cat else -40)
	body.add_child(base)
	parent = base
	for k in 5:
		var tp: Node3D = Node3D.new()
		tp.position = Vector3(0, 0, seg) if k > 0 else Vector3.ZERO
		parent.add_child(tp)
		_part(tp, _capsule(tr * (1.0 - k * 0.12), seg * 1.3), Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(0, 0, seg * 0.5)))
		tail.append(tp)
		parent = tp
	# legs
	for front in [true, false]:
		for side in [-1.0, 1.0]:
			var hip: Node3D = Node3D.new()
			hip.position = Vector3(side * r * 0.62, -r * 0.2, -L * 0.36 if front else L * 0.38)
			body.add_child(hip)
			_part(hip, _capsule(leg_r * 1.5, leg_up), Transform3D(Basis(), Vector3(0, -leg_up * 0.5, 0)))
			var knee: Node3D = Node3D.new()
			knee.position = Vector3(0, -leg_up, 0)
			hip.add_child(knee)
			_part(knee, _capsule(leg_r, leg_lo), Transform3D(Basis(), Vector3(0, -leg_lo * 0.5, 0)))
			var paw: Node3D = Node3D.new()
			paw.position = Vector3(0, -leg_lo, 0)
			knee.add_child(paw)
			_part(paw, sph, Transform3D(Basis().scaled(Vector3(leg_r * 1.4, leg_r * 0.9, leg_r * 1.9)), Vector3(0, leg_r * 0.4, -leg_r * 0.6)))
			legs.append({"hip": hip, "knee": knee, "paw": paw, "front": front, "side": side, "up": leg_up, "lo": leg_lo})

# ---------------------------------------------------------------------------- behaviour
func _physics_process(delta: float) -> void:
	_t -= delta
	var player: Player = Game.player as Player
	var pd = global_position.distance_to(player.global_position) if player else 999.0
	# fur shells only close to the camera
	var want_shells = pd < 22.0
	if want_shells != _shell_on:
		_shell_on = want_shells
		for sh in shells:
			sh.visible = want_shells
	var target_speed: float = 0.0
	match behaviour:
		B.IDLE:
			if _t <= 0.0:
				_choose_next(player, pd)
		B.WANDER, B.SNIFF:
			target_speed = (0.55 if species == "cat" else 0.9) * size * (0.6 if behaviour == B.SNIFF else 1.0)
			if global_position.distance_to(_goal) < 0.4 or _t <= 0.0:
				behaviour = B.IDLE
				_t = rng.randf_range(1.0, 4.0)
		B.FOLLOW:
			var lead = owner_node if owner_node and is_instance_valid(owner_node) else player
			if lead:
				var d = global_position.distance_to(lead.global_position)
				var side = lead.global_transform.basis.x * (0.9 if species == "dog" else -0.9)
				_goal = lead.global_position + side - lead.global_transform.basis.z * -0.6
				target_speed = 0.0 if d < 1.6 else clampf((d - 1.2) * 1.6, 0.8, 7.0 * maxf(size, 0.6))
				if d > 40.0:
					global_position = lead.global_position + side * 2.0
		B.FETCH:
			_fetch(player, delta)
			target_speed = _speed
		B.FLEE:
			target_speed = 5.5 * maxf(size, 0.6)
			if _t <= 0.0:
				behaviour = B.IDLE
		B.PETTED:
			_excite = move_toward(_excite, 1.0, delta)
			if species == "cat":
				Game.stat_add("purr_time", delta)
			if _t <= 0.0 or pd > 2.4:
				_end_petting(player)
		B.SHAKE:
			if _t <= 0.0:
				behaviour = B.IDLE
				_wet = 0.0
				fur_mat.set_shader_parameter("wet", 0.0)
		_:
			if _t <= 0.0:
				behaviour = B.IDLE
				_t = rng.randf_range(0.5, 2.0)
	_react(player, pd)
	_move(target_speed, delta)
	_animate(delta)

func _choose_next(player: Player, pd: float) -> void:
	if adopted:
		behaviour = B.FOLLOW
		return
	var night = Game.night_factor() > 0.7
	var r = rng.randf()
	if night and r < 0.35:
		behaviour = B.SLEEP
		_t = rng.randf_range(20.0, 60.0)
	elif r < 0.3:
		behaviour = B.WANDER
		_goal = global_position + Vector3(rng.randf_range(-6, 6), 0, rng.randf_range(-6, 6))
		_t = 10.0
	elif r < 0.42:
		behaviour = B.SNIFF
		_goal = global_position + Vector3(rng.randf_range(-3, 3), 0, rng.randf_range(-3, 3))
		_t = 7.0
	elif r < 0.55:
		behaviour = B.SIT
		_t = rng.randf_range(4.0, 12.0)
	elif r < 0.66:
		behaviour = B.LIE
		_t = rng.randf_range(6.0, 18.0)
	elif r < 0.76:
		behaviour = B.STRETCH
		_t = 3.2
	elif r < 0.88:
		behaviour = B.GROOM
		_t = rng.randf_range(3.0, 7.0)
	else:
		behaviour = B.IDLE
		_t = rng.randf_range(2.0, 5.0)
		if pd < 12.0 and rng.randf() < 0.5:
			Audio.play_at("meow" if species == "cat" else "bark", global_position, -6.0, 1.0 / maxf(size, 0.5) * (1.0 if species == "cat" else 0.9))

func _react(player: Player, pd: float) -> void:
	if player == null or behaviour in [B.PETTED, B.FETCH]:
		return
	# startled by a sprinting player or a car
	if pd < 4.0 and player.model.speed > 6.0 and not adopted and species == "cat" and behaviour != B.FLEE:
		behaviour = B.FLEE
		_goal = global_position + (global_position - player.global_position).normalized() * 12.0
		_t = 3.0
		Audio.play_at("meow", global_position, -4.0, 1.3)
	# dogs come over to say hi
	if species == "dog" and pd < 7.0 and pd > 1.8 and behaviour in [B.IDLE, B.WANDER] and rng.randf() < 0.01:
		behaviour = B.WANDER
		_goal = player.global_position
		_t = 6.0
	# wet from the sea -> shake it off when back on land
	if data and data.terrain_height(global_position.x, global_position.z) < data.water_y - 0.2:
		_wet = 1.0
		fur_mat.set_shader_parameter("wet", 1.0)
	elif _wet > 0.5 and species == "dog" and behaviour != B.SHAKE:
		behaviour = B.SHAKE
		_t = 1.4

func hear_danger(at: Vector3) -> void:
	if adopted and species == "dog":
		return
	behaviour = B.FLEE
	_goal = global_position + (global_position - at).normalized() * 20.0
	_t = 4.0

func _move(target_speed: float, delta: float) -> void:
	_speed = move_toward(_speed, target_speed, delta * 4.0)
	var to = _goal - global_position
	to.y = 0
	var v = Vector3.ZERO
	if _speed > 0.01 and to.length() > 0.05:
		v = to.normalized() * _speed
		var yaw: float = atan2(-to.x, -to.z)
		rotation.y = lerp_angle(rotation.y, yaw, 1.0 - exp(-6.0 * delta))
	velocity.x = v.x
	velocity.z = v.z
	velocity.y = velocity.y - 15.0 * delta if not is_on_floor() else -0.3
	move_and_slide()

# ---------------------------------------------------------------------------- petting, fetch, adoption
func interact_prompt(_p: Node) -> String:
	if behaviour == B.PETTED:
		return ""
	var what = "the cat" if species == "cat" else "the dog"
	var tail_txt = "  (%s, %s)" % [pet_name, breed]
	if petted_count >= 2 and not adopted:
		return "E  Pet %s%s    G  Adopt" % [what, tail_txt]
	return "E  Pet %s%s" % [what, tail_txt]

func interact(p: Node) -> void:
	var player: Player = p as Player
	if player == null:
		return
	if player.held and player.held.kind == "ball" and species == "dog":
		return
	behaviour = B.PETTED
	_t = 6.0
	_excite = 0.0
	var to = player.global_position - global_position
	rotation.y = atan2(-to.x, -to.z)
	player.model.procedural.set_pose("pet", true)
	player.model.crouched = true
	petted_count += 1
	if species == "cat":
		_purr.play()
		Game.stat_add("cats_petted")
	else:
		Audio.play_at("bark", global_position, -10.0, 1.2)
		Game.stat_add("dogs_petted")
		if rng.randf() < 0.35:
			behaviour = B.ROLL
			_t = 4.0

func _end_petting(player: Player) -> void:
	behaviour = B.SIT if species == "cat" else B.IDLE
	_t = 3.0
	_purr.stop()
	if player:
		player.model.procedural.set_pose("pet", false)
		player.model.crouched = false

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("throw") and petted_count >= 2 and not adopted:
		var p: Player = Game.player as Player
		if p and p.held == null and global_position.distance_to(p.global_position) < 2.2:
			adopted = true
			owner_node = p
			behaviour = B.FOLLOW
			Game.notify("%s the %s is yours now. They'll follow you." % [pet_name, breed], "friend")
			Game.stat_add("pets_adopted")
			get_viewport().set_input_as_handled()

## A thrown football lands near a dog: fetch it.
func notice_ball(ball: Prop) -> void:
	if species != "dog" or behaviour in [B.FETCH, B.FLEE, B.SLEEP]:
		return
	_fetch_ball = ball
	_carrying = false
	behaviour = B.FETCH
	_t = 25.0

func _fetch(player: Player, _delta: float) -> void:
	if _fetch_ball == null or not is_instance_valid(_fetch_ball) or player == null or _t <= 0.0:
		behaviour = B.IDLE
		return
	if not _carrying:
		_goal = _fetch_ball.global_position
		_speed = 6.5 * maxf(size, 0.6)
		if global_position.distance_to(_fetch_ball.global_position) < 0.6:
			_carrying = true
			_fetch_ball.freeze = true
			_fetch_ball.collision_layer = 0
			_fetch_ball.reparent(mouth, false)
			_fetch_ball.transform = Transform3D.IDENTITY
	else:
		_goal = player.global_position
		_speed = 5.0 * maxf(size, 0.6)
		if global_position.distance_to(player.global_position) < 1.5:
			_fetch_ball.reparent(get_parent(), true)
			_fetch_ball.freeze = false
			_fetch_ball.collision_layer = 1 << 3
			_fetch_ball = null
			_carrying = false
			behaviour = B.SIT
			_t = 3.0
			_excite = 1.0
			Game.unlock("good_boy")
			Audio.play_at("bark", global_position, -6.0, 1.15)

# ---------------------------------------------------------------------------- procedural animation
func _w(k: String, on: bool, delta: float, speed: float = 3.0) -> float:
	_blend[k] = move_toward(_blend[k], 1.0 if on else 0.0, delta * speed)
	return _blend[k]

func _animate(delta: float) -> void:
	var cat = species == "cat"
	var t = Time.get_ticks_msec() / 1000.0
	var spd = Vector3(velocity.x, 0, velocity.z).length()
	var stride = (0.3 if cat else 0.55) * size
	_phase += delta * (spd / maxf(stride, 0.05)) * PI
	var gait: float = clampf(spd / (1.2 * size), 0.0, 1.0)
	var sit = _w("sit", behaviour in [B.SIT, B.PETTED] and not (behaviour == B.PETTED and species == "dog" and _excite > 0.9), delta)
	var lie = _w("lie", behaviour in [B.LIE, B.SLEEP], delta, 1.5)
	var curl = _w("curl", behaviour == B.SLEEP, delta, 1.0)
	var stretch_t = 3.2 - _t if behaviour == B.STRETCH else 0.0
	var sf = _w("stretch_f", behaviour == B.STRETCH and stretch_t < 1.8, delta, 2.0)
	var sb = _w("stretch_b", behaviour == B.STRETCH and stretch_t >= 1.8, delta, 2.0)
	var groom = _w("groom", behaviour == B.GROOM, delta)
	var roll = _w("roll", behaviour == B.ROLL, delta, 2.0)
	var sniff = _w("sniff", behaviour == B.SNIFF or (behaviour == B.FETCH and not _carrying), delta)
	var scratch = groom if not cat else 0.0
	var breath = sin(t * (2.2 if behaviour != B.SLEEP else 1.2)) * 0.012
	# body
	var hip_h = (0.24 if cat else 0.5) * size
	var bob = absf(sin(_phase)) * 0.02 * size * gait
	body.position.y = hip_h * (1.0 - lie * 0.62 - sit * 0.1) + bob - sf * hip_h * 0.25
	body.rotation.x = sit * deg_to_rad(28) - sf * deg_to_rad(-14) * -1.0 + sb * deg_to_rad(10) - lie * deg_to_rad(4)
	body.rotation.z = roll * deg_to_rad(150) + (sin(t * 26.0) * 0.35 * (1.0 if behaviour == B.SHAKE else 0.0))
	body.rotation.y = curl * deg_to_rad(25)
	chest.scale = Vector3.ONE * (1.0 + breath * 3.0 * (1.0 + _excite * 0.5))
	# head: look around when idle, low when sniffing, toward the player when close
	var look_y = sin(t * 0.4 + get_instance_id() * 0.3) * 0.6 * (1.0 - gait) * (1.0 - curl)
	var look_x = sniff * 0.9 - sit * 0.15 + curl * 0.6 + groom * (0.9 if cat else 0.0)
	neck.rotation.x = deg_to_rad(-35 if cat else -40) + look_x * 0.6 + sf * 0.4
	neck.rotation.y = look_y + groom * (0.9 if cat else 0.0) + curl * 0.9
	head.rotation.x = deg_to_rad(35 if cat else 40) + look_x * 0.5 + sin(t * 9.0) * 0.06 * sniff
	head.rotation.y = look_y * 0.5
	head.rotation.z = sin(t * 0.7) * 0.06 * (1.0 - gait)
	# ears twitch now and then
	for i in ears.size():
		var tw: float = 0.0
		if fmod(t + i * 1.7 + get_instance_id(), 5.3) < 0.15:
			tw = 0.4
		ears[i].rotation.x = tw - (_excite * 0.2)
		ears[i].rotation.z = (0.15 if i == 0 else -0.15) * (1.0 if behaviour == B.FLEE else 0.0)
	# tail: cats hold it up and curl the tip; dogs wag (fast when happy)
	var wag_f = 2.0 + _excite * 10.0 + (8.0 if (species == "dog" and behaviour in [B.PETTED, B.FOLLOW, B.FETCH, B.ROLL]) else 0.0)
	var wag_a = (0.15 if cat else 0.45) * (0.4 + _excite + (0.6 if species == "dog" and behaviour in [B.PETTED, B.FOLLOW] else 0.0))
	for k in tail.size():
		var tp = tail[k]
		var lag = float(k) * 0.5
		if cat:
			var up = 0.0 if (lie > 0.5 or behaviour == B.FLEE) else -0.55
			tp.rotation.x = (up if k == 0 else 0.12 + k * 0.08 * (1.0 - lie)) + curl * 0.3
			tp.rotation.y = sin(t * wag_f * 0.5 - lag) * wag_a * (1.0 + k * 0.3)
		else:
			tp.rotation.x = (-0.35 if k == 0 else 0.08) * (1.0 - lie * 0.6) + (0.5 if behaviour == B.FLEE and k == 0 else 0.0)
			tp.rotation.y = sin(t * wag_f - lag) * wag_a
	# legs
	for i in legs.size():
		var lg: Dictionary = legs[i]
		var front: bool = lg["front"]
		var side: float = lg["side"]
		var off: float = 0.0
		if cat:
			off = [0.0, PI, PI * 0.5, PI * 1.5][i]          # lateral sequence walk
		else:
			off = [0.0, PI, PI, 0.0][i]                       # diagonal trot pairs
		var ph = _phase + off
		var swing = sin(ph) * 0.55 * gait
		var lift = maxf(0.0, cos(ph)) * 0.9 * gait
		var hip_x = swing
		var knee_x = (-lift if front else lift) * 0.8
		if front:
			hip_x += -sit * 0.25 + sf * 1.15 - lie * 1.25 + scratch * 0.0
			knee_x += lie * 0.4 * (1.0 - sf)
		else:
			hip_x += sit * -1.4 * -1.0 * -1.0 + sb * -0.7 + lie * 1.4
			knee_x += -sit * 2.2 * -1.0 * -1.0 - lie * 1.6
			if scratch > 0.0 and side > 0.0:
				hip_x += -scratch * 1.3
				knee_x += sin(t * 18.0) * 0.4 * scratch
		var hip: Node3D = lg["hip"] as Node3D
		var knee: Node3D = lg["knee"] as Node3D
		hip.rotation.x = hip_x
		hip.rotation.z = roll * side * 0.6 + curl * side * 0.3
		knee.rotation.x = knee_x
	if groom > 0.0 and cat:
		# lick a front paw: lift it toward the mouth
		var fl: Dictionary = legs[0] as Dictionary
		(fl["hip"] as Node3D).rotation.x += groom * 1.1
		(fl["knee"] as Node3D).rotation.x += groom * -1.6 + sin(t * 7.0) * 0.15 * groom
	if _purr.playing:
		body.position.y += sin(t * 160.0) * 0.0015    # tiny vibration while purring
