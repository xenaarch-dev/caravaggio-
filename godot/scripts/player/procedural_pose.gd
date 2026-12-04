class_name ProceduralPose
extends SkeletonModifier3D
## Procedural layer on top of the baked clips (runs after the AnimationTree each frame):
## carry (two hands forward), climb (alternating reach), swim (front crawl), punch, aim, phone,
## wave, petting (crouch reach) and head look-at. Each pose is a weight that eases in and out.
## Limbs are aimed in character space, so the same code works on any Mixamo-named rig.

var sk: Skeleton3D
var to_skel: Transform3D            # character space -> skeleton space
var from_skel: Transform3D
var w = {"carry": 0.0, "climb": 0.0, "swim": 0.0, "punch": 0.0, "aim": 0.0, "phone": 0.0, "wave": 0.0, "pet": 0.0, "throw": 0.0,
	"flinch": 0.0, "recoil": 0.0, "cover": 0.0}
var punch_style: int = 0            # 0 jab, 1 cross, 2 hook, 3 uppercut (melee combo chain)
var flinch_dir = Vector3(0, 0, 1)  # character space, direction the hit pushed the body
var target = {}
var look_target = Vector3.ZERO     # character space; zero = none
var look_w: float = 0.0
var t: float = 0.0
var climb_phase: float = 0.0
var swim_phase: float = 0.0
var punch_side: float = 1.0
var aim_dir = Vector3(0, 0, -1)    # character space
var b = {}

func setup(skeleton: Skeleton3D, skel_in_char: Transform3D) -> void:
	sk = skeleton
	from_skel = skel_in_char
	to_skel = skel_in_char.affine_inverse()
	for n in ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftShoulder", "LeftArm", "LeftForeArm", "LeftHand", "RightShoulder", "RightArm", "RightForeArm", "RightHand",
			"LeftUpLeg", "LeftLeg", "LeftFoot", "RightUpLeg", "RightLeg", "RightFoot"]:
		var i = sk.find_bone("mixamorig" + n)
		if i < 0:
			i = sk.find_bone(n)
		b[n] = i
	for k in w:
		target[k] = 0.0

func set_pose(name: String, on: bool) -> void:
	target[name] = 1.0 if on else 0.0

func pulse(name: String) -> void:
	w[name] = 1.0
	target[name] = 0.0

func _process(delta: float) -> void:
	t += delta
	for k: String in w:
		var speed = 9.0 if k == "punch" or k == "throw" else 5.0
		if k == "flinch":
			speed = 4.0
		elif k == "recoil":
			speed = 12.0
		w[k] = move_toward(w[k], target[k], delta * speed)
	look_w = move_toward(look_w, 1.0 if look_target != Vector3.ZERO else 0.0, delta * 3.0)

var _last_frame: int = -1

# Godot 4.5+ calls _process_modification_with_delta; older builds call _process_modification. Run once per frame.
func _process_modification_with_delta(_delta: float) -> void:
	_apply()

func _process_modification() -> void:
	_apply()

func _apply() -> void:
	var f = Engine.get_process_frames()
	if f == _last_frame:
		return
	_last_frame = f
	if sk == null or b.get("Hips", -1) < 0:
		return
	var any = look_w > 0.001
	for k: String in w:
		if w[k] > 0.001:
			any = true
	if not any:
		return
	# character space helpers: forward = -Z, up = +Y, right = +X; shoulders around y = 1.4
	if w["carry"] > 0.0:
		_arm("Left", Vector3(-0.18, 1.12, -0.42), Vector3(-0.12, 1.15, -0.5), w["carry"])
		_arm("Right", Vector3(0.18, 1.12, -0.42), Vector3(0.12, 1.15, -0.5), w["carry"])
	if w["climb"] > 0.0:
		var s: float = sin(climb_phase)
		_arm("Left", Vector3(-0.22, 1.75 + 0.25 * s, -0.3), Vector3(-0.2, 2.0 + 0.3 * s, -0.32), w["climb"])
		_arm("Right", Vector3(0.22, 1.75 - 0.25 * s, -0.3), Vector3(0.2, 2.0 - 0.3 * s, -0.32), w["climb"])
		_leg("Left", Vector3(-0.12, 0.55 + 0.22 * maxf(-s, 0.0), -0.32), w["climb"])
		_leg("Right", Vector3(0.12, 0.55 + 0.22 * maxf(s, 0.0), -0.32), w["climb"])
	if w["swim"] > 0.0:
		# front crawl: arms rotate around the shoulders in opposite phase (body is pitched by the controller)
		var a = swim_phase
		_arm("Left", Vector3(-0.25, 1.4 + 0.55 * cos(a), -0.55 * sin(a)), Vector3(-0.25, 1.4 + 0.7 * cos(a), -0.7 * sin(a)), w["swim"])
		_arm("Right", Vector3(0.25, 1.4 + 0.55 * cos(a + PI), -0.55 * sin(a + PI)), Vector3(0.25, 1.4 + 0.7 * cos(a + PI), -0.7 * sin(a + PI)), w["swim"])
	if w["aim"] > 0.0:
		var d = aim_dir.normalized()
		var kick: Vector3 = Vector3(0, 0.09, 0.07) * w["recoil"]     # muzzle climb + push back toward the shoulder
		_arm("Right", Vector3(0.18, 1.42, 0) + d * 0.32 + kick * 0.5, Vector3(0.18, 1.42, 0) + d * 0.62 + kick, w["aim"])
		_arm("Left", Vector3(0.02, 1.38, 0) + d * 0.3 + kick * 0.5, Vector3(0.12, 1.4, 0) + d * 0.55 + kick, w["aim"] * 0.8)
	if w["punch"] > 0.0:
		var side = "Right" if punch_side > 0.0 else "Left"
		var x = 0.12 * punch_side
		var e: float = sin(clampf(w["punch"], 0.0, 1.0) * PI * 0.5)
		match punch_style:
			2:   # hook: elbow swings out wide, fist arcs across the jaw line
				_arm(side, Vector3(x * 3.2, 1.46, -0.12), Vector3(-x * 0.6, 1.46, -0.5), e)
				_twist(-0.35 * punch_side * e)
			3:   # uppercut: dip, then drive the fist up through the chin
				_arm(side, Vector3(x * 1.2, 1.08, -0.28), Vector3(x * 0.3, 1.62, -0.42), e)
				_twist(-0.2 * punch_side * e)
			_:   # jab / cross: straight line, the cross rotates the hips into it
				_arm(side, Vector3(x, 1.4, -0.3), Vector3(x * 0.4, 1.42, -0.65), e)
				if punch_style == 1:
					_twist(-0.28 * punch_side * e)
	if w["flinch"] > 0.0:
		# hit reaction: the torso and head snap away along the impact, then recover
		var f: float = sin(clampf(w["flinch"], 0.0, 1.0) * PI * 0.5)
		var axis: Vector3 = Vector3.UP.cross(flinch_dir.normalized())
		if axis.length_squared() > 0.01:
			_bend(b.get("Spine1", -1), axis, 0.22 * f)
			_bend(b.get("Spine2", -1), axis, 0.18 * f)
			_bend(b.get("Head", -1), axis, 0.32 * f)
	if w["cover"] > 0.0:
		# hunkered behind cover: shoulders rounded, head tucked
		_bend(b.get("Spine1", -1), Vector3.RIGHT, -0.25 * w["cover"])
		_bend(b.get("Head", -1), Vector3.RIGHT, -0.2 * w["cover"])
	if w["throw"] > 0.0:
		var e2 = w["throw"]
		_arm("Right", Vector3(0.2, 1.55, -0.25), Vector3(0.15, 1.75, -0.55), e2)
	if w["phone"] > 0.0:
		_arm("Right", Vector3(0.24, 1.22, -0.12), Vector3(0.11, 1.58, -0.06), w["phone"])
	if w["wave"] > 0.0:
		var s2: float = sin(t * 9.0)
		_arm("Right", Vector3(0.38, 1.62, -0.05), Vector3(0.42 + 0.12 * s2, 1.95, -0.05), w["wave"])
	if w["pet"] > 0.0:
		_arm("Right", Vector3(0.16, 0.95, -0.42), Vector3(0.1, 0.62 + 0.04 * sin(t * 6.0), -0.62 - 0.08 * sin(t * 3.0)), w["pet"])
	if look_w > 0.001 and b["Head"] >= 0:
		_look(look_target, look_w)

## Rotate bone i around a character-space axis by `angle` radians, on top of the animated pose.
func _bend(i: int, axis_char: Vector3, angle: float) -> void:
	if i < 0 or absf(angle) < 0.0005:
		return
	var axis_skel: Vector3 = (to_skel.basis * axis_char).normalized()
	if axis_skel.length_squared() < 0.5:
		return
	var gi = _gpose(i)
	var parent = sk.get_bone_parent(i)
	var gp = _gpose(parent) if parent >= 0 else Transform3D.IDENTITY
	var new_global = Basis(axis_skel, angle) * gi.basis
	var local = gp.basis.inverse() * new_global
	sk.set_bone_pose_rotation(i, local.get_rotation_quaternion())

## Twist the upper body around the vertical axis (punch follow-through).
func _twist(angle: float) -> void:
	_bend(b.get("Spine1", -1), Vector3.UP, angle * 0.6)
	_bend(b.get("Spine2", -1), Vector3.UP, angle * 0.4)

func _gpose(i: int) -> Transform3D:
	return sk.get_bone_global_pose(i)

## Rotate bone i (in skeleton space) so that the direction to its child points toward `goal_char`.
func _aim_bone(i: int, child: int, goal_char: Vector3, weight: float) -> void:
	if i < 0 or child < 0 or weight <= 0.0:
		return
	var gi = _gpose(i)
	var gc = _gpose(child)
	var cur = (gc.origin - gi.origin).normalized()
	var goal = ((to_skel * goal_char) - gi.origin).normalized()
	if cur.length_squared() < 0.5 or goal.length_squared() < 0.5:
		return
	var q: Quaternion = Quaternion(cur, goal)
	q = Quaternion.IDENTITY.slerp(q, clampf(weight, 0.0, 1.0))
	var parent = sk.get_bone_parent(i)
	var gp = _gpose(parent) if parent >= 0 else Transform3D.IDENTITY
	var new_global = Basis(q) * gi.basis
	var local = gp.basis.inverse() * new_global
	sk.set_bone_pose_rotation(i, local.get_rotation_quaternion())

func _arm(side: String, elbow_goal: Vector3, hand_goal: Vector3, weight: float) -> void:
	_aim_bone(b.get(side + "Arm", -1), b.get(side + "ForeArm", -1), elbow_goal, weight)
	_aim_bone(b.get(side + "ForeArm", -1), b.get(side + "Hand", -1), hand_goal, weight)

func _leg(side: String, knee_goal: Vector3, weight: float) -> void:
	_aim_bone(b.get(side + "UpLeg", -1), b.get(side + "Leg", -1), knee_goal, weight)
	var knee = (from_skel * _gpose(b.get(side + "Leg", 0)).origin)
	_aim_bone(b.get(side + "Leg", -1), b.get(side + "Foot", -1), knee + Vector3(0, -0.42, 0.05), weight)

func _look(goal_char: Vector3, weight: float) -> void:
	var hi: int = b["Head"]
	var gh = _gpose(hi)
	var head_pos_char = from_skel * gh.origin
	var dir_char = (goal_char - head_pos_char)
	if dir_char.length() < 0.1:
		return
	dir_char = dir_char.normalized()
	# limit to a comfortable cone in front of the character
	var fwd: Vector3 = Vector3(0, 0, -1)
	var ang = fwd.angle_to(dir_char)
	if ang > 1.3:
		dir_char = fwd.slerp(dir_char, 1.3 / ang)
	# the animated head faces roughly forward; rotate it from forward toward the target (rig-axis independent)
	var q_char: Quaternion = Quaternion(fwd, dir_char)
	var q_skel = Quaternion(to_skel.basis.orthonormalized()) * q_char * Quaternion(from_skel.basis.orthonormalized())
	q_skel = Quaternion.IDENTITY.slerp(q_skel, clampf(weight * 0.7, 0.0, 1.0))
	var parent = sk.get_bone_parent(hi)
	var gp = _gpose(parent) if parent >= 0 else Transform3D.IDENTITY
	var local = gp.basis.inverse() * (Basis(q_skel) * gh.basis)
	sk.set_bone_pose_rotation(hi, local.get_rotation_quaternion())
