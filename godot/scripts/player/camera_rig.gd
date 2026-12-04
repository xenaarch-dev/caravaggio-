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
var trauma: float = 0.0              # 0..1, shake = trauma^2 (game-feel: trauma + noise, decays in real time)
var _noise: FastNoiseLite
var _noise_t: float = 0.0
var _last_us: int = 0
var recoil_pitch: float = 0.0        # weapon kick, recovers toward 0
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
	_noise = FastNoiseLite.new()
	_noise.noise_type = FastNoiseLite.TYPE_SIMPLEX_SMOOTH
	_noise.frequency = 1.0
	_noise.seed = 7
	_last_us = Time.get_ticks_usec()
	if not Game.qa_mode:
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _unhandled_input(event: InputEvent) -> void:
	if get_tree().paused:
		return
	if event is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		var m: InputEventMouseMotion = event as InputEventMouseMotion
		var sens: float = float(Game.settings.mouse_sens)
		# screen_relative is unscaled by the window stretch, so sensitivity stays the same at any resolution
		yaw -= m.screen_relative.x * sens
		pitch -= m.screen_relative.y * sens * (-1.0 if Game.settings.invert_y else 1.0)
		pitch = clampf(pitch, -1.35, 0.85)
	if event.is_action_pressed("camera_toggle"):
		first_person = not first_person

## Legacy entry point: treat the old shake amount as trauma.
func shake(amount: float) -> void:
	add_trauma(amount)

## Tiers from the game-feel guide: small 0.15-0.25, medium 0.35-0.5, large 0.7+.
func add_trauma(amount: float) -> void:
	if not bool(Game.settings.get("screen_shake", true)):
		return
	trauma = clampf(trauma + amount, 0.0, 1.0)

func add_recoil(kick: float) -> void:
	recoil_pitch += kick

func _process(delta: float) -> void:
	if target == null or not is_instance_valid(target):
		return
	var look = Input.get_vector("look_left", "look_right", "look_up", "look_down")
	yaw -= look.x * 2.6 * delta
	pitch = clampf(pitch - look.y * 1.8 * delta, -1.35, 0.85)
	var tpos = target.get_global_transform_interpolated().origin if target.is_inside_tree() else target.global_position
	var p: Player = target as Player
	var aiming = p != null and Input.is_action_pressed("aim") and p.weapon > 0 and p.state == Player.State.NORMAL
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
	# real-time delta so hit-stop (Engine.time_scale dips) does not freeze the shake
	var now: int = Time.get_ticks_usec()
	var real_dt: float = clampf(float(now - _last_us) / 1000000.0, 0.0, 0.1)
	_last_us = now
	recoil_pitch = move_toward(recoil_pitch, 0.0, real_dt * (0.6 + recoil_pitch * 6.0))
	var view_rot: Basis = rot * Basis(Vector3.RIGHT, recoil_pitch)
	if trauma > 0.0:
		_noise_t += real_dt * 24.0
		var sh: float = trauma * trauma
		pos += (view_rot * Vector3(_noise.get_noise_2d(1.0, _noise_t), _noise.get_noise_2d(2.0, _noise_t), 0.0)) * sh * 0.35
		view_rot = view_rot * Basis(Vector3.FORWARD, _noise.get_noise_2d(3.0, _noise_t) * sh * 0.06)
		view_rot = view_rot * Basis(Vector3.RIGHT, _noise.get_noise_2d(4.0, _noise_t) * sh * 0.03)
		trauma = maxf(0.0, trauma - real_dt * 1.4)
	global_position = pos
	camera.global_transform = Transform3D(view_rot, pos)
	_cam_fov = lerpf(_cam_fov, fov, 1.0 - exp(-6.0 * delta))
	camera.fov = _cam_fov
	if p and p.model and p.state == Player.State.NORMAL:
		p.model.visible = not (first_person and want_dist < 0.2)
