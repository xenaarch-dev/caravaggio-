class_name CameraRig
extends Node3D
## Third-person orbit camera with collision, over-the-shoulder aim, speed-based FOV and distance,
## smooth follow of the physics-interpolated target, and shake. Mouse + right stick.

var target: Node3D
var camera: Camera3D
var yaw: float = 0.0
var pitch: float = -0.18
var distance: float = 4.2
var _dist: float = 4.2
var _shake: float = 0.0
var _focus = Vector3.ZERO
var first_person: bool = false
var vehicle_mode: bool = false
var _cam_fov: float = 70.0

func _ready() -> void:
	camera = Camera3D.new()
	camera.name = "Camera"
	camera.near = 0.08
	camera.far = 4000.0
	camera.fov = float(Game.settings.fov)
	camera.current = true
	add_child(camera)
	if not Game.qa_mode:
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _unhandled_input(event: InputEvent) -> void:
	if get_tree().paused:
		return
	if event is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		var m: InputEventMouseMotion = event as InputEventMouseMotion
		var sens: float = float(Game.settings.mouse_sens)
		yaw -= m.relative.x * sens
		pitch -= m.relative.y * sens * (-1.0 if Game.settings.invert_y else 1.0)
		pitch = clampf(pitch, -1.35, 0.85)
	if event.is_action_pressed("camera_toggle"):
		first_person = not first_person

func shake(amount: float) -> void:
	_shake = maxf(_shake, amount)

func _process(delta: float) -> void:
	if target == null or not is_instance_valid(target):
		return
	var look = Input.get_vector("look_left", "look_right", "look_up", "look_down")
	yaw -= look.x * 2.6 * delta
	pitch = clampf(pitch - look.y * 1.8 * delta, -1.35, 0.85)
	var tpos = target.get_global_transform_interpolated().origin if target.is_inside_tree() else target.global_position
	var p: Player = target as Player
	var aiming = p != null and Input.is_action_pressed("aim") and p.weapon == 1 and p.state == Player.State.NORMAL
	var height: float = 1.62
	var want_dist: float = 4.2
	var side: float = 0.0
	var fov: float = float(Game.settings.fov)
	if p != null:
		match p.state:
			Player.State.SWIM:
				height = 0.6
				want_dist = 4.8
			Player.State.CLIMB:
				want_dist = 5.0
			Player.State.VEHICLE:
				var v: Node3D = p.vehicle as Node3D
				if v:
					tpos = v.get_global_transform_interpolated().origin
					var spd: float = v.get("speed_kmh") if v.get("speed_kmh") != null else 0.0
					height = 2.1
					want_dist = 7.5 + clampf(spd / 60.0, 0.0, 2.5)
					fov += clampf(spd / 8.0, 0.0, 14.0)
			_:
				var sp = p.model.speed if p.model else 0.0
				if sp > 6.0:
					fov += 7.0
					want_dist = 4.8
				if p.model and p.model.crouched:
					height = 1.2
	if aiming:
		want_dist = 1.9
		side = 0.55
		fov -= 18.0
		height = 1.55
	if first_person and p != null and p.state == Player.State.NORMAL:
		want_dist = 0.05
		height = 1.68
	_focus = _focus.lerp(tpos + Vector3(0, height, 0), 1.0 - exp(-18.0 * delta)) if _focus != Vector3.ZERO else tpos + Vector3(0, height, 0)
	var rot = Basis(Vector3.UP, yaw) * Basis(Vector3.RIGHT, pitch)
	var back = rot * Vector3(side, 0, 1)
	# collision: pull in before walls
	var space = get_world_3d().direct_space_state
	var q = PhysicsRayQueryParameters3D.create(_focus, _focus + back.normalized() * (want_dist + 0.3), 1)
	var hit = space.intersect_ray(q)
	var d = want_dist
	if not hit.is_empty():
		d = maxf(0.4, _focus.distance_to(hit.position) - 0.3)
	_dist = lerpf(_dist, d, 1.0 - exp(-(14.0 if d < _dist else 4.0) * delta))
	var pos = _focus + back.normalized() * _dist
	if _shake > 0.0:
		pos += Vector3(randf_range(-1, 1), randf_range(-1, 1), randf_range(-1, 1)) * _shake * 0.12
		_shake = maxf(0.0, _shake - delta * 2.5)
	global_position = pos
	camera.global_transform = Transform3D(rot, pos)
	_cam_fov = lerpf(_cam_fov, fov, 1.0 - exp(-6.0 * delta))
	camera.fov = _cam_fov
	if p and p.model and p.state == Player.State.NORMAL:
		p.model.visible = not (first_person and want_dist < 0.2)
