class_name CharacterModel
extends Node3D
## A humanoid from assets/characters (MPFB pedestrians, Rafa, Frida) with baked Mixamo clips:
## Idle, Walk, Run, Agree, HeadShake, Sneak, Sad, Samba. Locomotion is a blend space driven by speed;
## gestures play as one-shots; a procedural layer adds carry/climb/swim/punch/aim poses and head look-at;
## ragdoll is built on demand from the skeleton.

const CHAR_DIR := "res://assets/characters/"
static var _manifest: Array = []
static var _scene_cache: Dictionary = {}

var id: String = ""
var info: Dictionary = {}
var model: Node3D
var skeleton: Skeleton3D
var anim: AnimationPlayer
var tree: AnimationTree
var procedural: ProceduralPose
var speed = 0.0                # m/s, drives the blend
var sprinting: bool = false
var crouched: bool = false
var female: bool = false
var height: float = 1.75
var _ragdoll: PhysicalBoneSimulator3D
var ragdolled: bool = false

static func manifest() -> Array:
	if _manifest.is_empty():
		var f = FileAccess.open(CHAR_DIR + "characters.json", FileAccess.READ)
		if f:
			var d: Variant = JSON.parse_string(f.get_as_text())
			if d is Array:
				_manifest = d
	return _manifest

static func info_of(cid: String) -> Dictionary:
	for e: Dictionary in manifest():
		if String(e.get("id", "")) == cid:
			return e
	return {}

## Pick a pedestrian id matching a wardrobe hint ("suit", "dress", ...) and gender ("m"/"f"/"").
static func pick_ped(rng: RandomNumberGenerator, hint: String = "", gender: String = "") -> String:
	var pool: Array = []
	for e: Dictionary in manifest():
		if String(e.get("kind", "")) != "ped":
			continue
		if gender != "" and String(e.get("g", "")) != gender:
			continue
		if hint != "":
			var ok: bool = false
			for p: String in e.get("parts", []):
				if p.to_lower().contains(hint):
					ok = true
			if not ok:
				continue
		pool.append(e["id"])
	if pool.is_empty():
		for e: Dictionary in manifest():
			if String(e.get("kind", "")) == "ped":
				pool.append(e["id"])
	if pool.is_empty():
		return "rafa"
	return pool[rng.randi() % pool.size()]

func setup(cid: String) -> bool:
	id = cid
	info = info_of(cid)
	female = String(info.get("g", "")) == "f" or cid == "frida"
	var path = CHAR_DIR + cid + ".glb"
	var ps: PackedScene = _scene_cache.get(path)
	if ps == null:
		if not ResourceLoader.exists(path):
			push_warning("Character missing: %s" % path)
			return false
		ps = load(path)
		_scene_cache[path] = ps
	model = ps.instantiate() as Node3D
	add_child(model)
	var sk = model.find_children("*", "Skeleton3D", true, false)
	if sk.is_empty():
		return false
	skeleton = sk[0]
	var ap = model.find_children("*", "AnimationPlayer", true, false)
	if not ap.is_empty():
		anim = ap[0]
	# Godot forward is -Z: models whose toes point to +Z are turned around
	if int(info.get("face", 1)) > 0:
		model.rotation.y = PI
	_normalize_height()
	_fix_materials()
	_setup_animation()
	procedural = ProceduralPose.new()
	procedural.name = "ProceduralPose"
	skeleton.add_child(procedural)
	procedural.setup(skeleton, rel_xform(skeleton, self))
	for mi: Node in model.find_children("*", "MeshInstance3D", true, false):
		(mi as MeshInstance3D).cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
	return true

func _normalize_height() -> void:
	var head = _bone("Head")
	var foot = _bone("LeftToeBase")
	if head < 0:
		return
	var rel = rel_xform(skeleton, model)
	var hy = (rel * skeleton.get_bone_global_rest(head)).origin.y
	var fy: float = 0.0
	if foot >= 0:
		fy = (rel * skeleton.get_bone_global_rest(foot)).origin.y
	var head_to_top: float = 0.16
	var raw_h = hy - fy + head_to_top
	var target: float = float(info.get("height", 1.75))
	if id == "rafa":
		target = 1.82
	elif id == "frida":
		target = 1.68
	target = clampf(target, 1.5, 2.0)
	if raw_h > 0.2:
		var s = target / raw_h
		if absf(s - 1.0) > 0.03:
			model.scale = Vector3.ONE * s
		height = target
	# put the feet on the ground
	var feet_y = fy * model.scale.y - 0.05
	model.position.y = -feet_y if absf(feet_y) > 0.02 else 0.0

## Transform of `node` relative to `ancestor` (works before the nodes enter the scene tree).
static func rel_xform(node: Node3D, ancestor: Node3D) -> Transform3D:
	var t = Transform3D.IDENTITY
	var n: Node = node
	while n != null and n != ancestor:
		if n is Node3D:
			t = (n as Node3D).transform * t
		n = n.get_parent()
	return t

func _fix_materials() -> void:
	for n: Node in model.find_children("*", "MeshInstance3D", true, false):
		var mi: MeshInstance3D = n as MeshInstance3D
		for s in mi.mesh.get_surface_count():
			var m = mi.mesh.surface_get_material(s)
			if m is StandardMaterial3D:
				var sm: StandardMaterial3D = (m as StandardMaterial3D).duplicate() as StandardMaterial3D
				sm.metallic = 0.0
				if sm.transparency != BaseMaterial3D.TRANSPARENCY_DISABLED:
					sm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
					sm.alpha_scissor_threshold = 0.45
					sm.cull_mode = BaseMaterial3D.CULL_DISABLED
				var nm = sm.resource_name.to_lower()
				if nm.contains("body") or nm.contains("skin"):
					sm.roughness = 0.55
					sm.subsurf_scatter_enabled = true
					sm.subsurf_scatter_strength = 0.25
				mi.set_surface_override_material(s, sm)

func _bone(short: String) -> int:
	if skeleton == null:
		return -1
	var i = skeleton.find_bone("mixamorig" + short)
	if i < 0:
		i = skeleton.find_bone("mixamorig_" + short)
	if i < 0:
		i = skeleton.find_bone(short)
	return i

func _setup_animation() -> void:
	if anim == null:
		return
	for nm in ["Idle", "Walk", "Run", "Sneak", "Samba", "Sad"]:
		if anim.has_animation(nm):
			anim.get_animation(nm).loop_mode = Animation.LOOP_LINEAR
	tree = AnimationTree.new()
	tree.name = "AnimationTree"
	add_child(tree)
	tree.anim_player = tree.get_path_to(anim)
	# resolve track paths ("Skeleton3D:mixamorigHips") from the same root the imported AnimationPlayer uses
	var anim_root = anim.get_node_or_null(anim.root_node)
	if anim_root:
		tree.root_node = tree.get_path_to(anim_root)
	var root: AnimationNodeBlendTree = AnimationNodeBlendTree.new()
	var loco: AnimationNodeBlendSpace1D = AnimationNodeBlendSpace1D.new()
	loco.min_space = 0.0
	loco.max_space = 8.0
	for pt: Array in [["Idle", 0.0], ["Walk", 1.45], ["Run", 4.2]]:
		var a: AnimationNodeAnimation = AnimationNodeAnimation.new()
		a.animation = StringName(pt[0])
		loco.add_blend_point(a, pt[1])
	var sneak_bs: AnimationNodeBlendSpace1D = AnimationNodeBlendSpace1D.new()
	sneak_bs.min_space = 0.0
	sneak_bs.max_space = 4.0
	var a_idle: AnimationNodeAnimation = AnimationNodeAnimation.new()
	a_idle.animation = &"Sneak"
	sneak_bs.add_blend_point(a_idle, 0.0)
	var a_walk: AnimationNodeAnimation = AnimationNodeAnimation.new()
	a_walk.animation = &"Walk"
	sneak_bs.add_blend_point(a_walk, 1.5)
	root.add_node(&"loco", loco, Vector2(0, 0))
	root.add_node(&"sneak", sneak_bs, Vector2(0, 200))
	var crouch_blend: AnimationNodeBlend2 = AnimationNodeBlend2.new()
	root.add_node(&"crouch", crouch_blend, Vector2(250, 100))
	var ts: AnimationNodeTimeScale = AnimationNodeTimeScale.new()
	root.add_node(&"speed", ts, Vector2(450, 100))
	var gesture: AnimationNodeOneShot = AnimationNodeOneShot.new()
	gesture.fadein_time = 0.25
	gesture.fadeout_time = 0.35
	root.add_node(&"gesture", gesture, Vector2(650, 100))
	var gesture_anim: AnimationNodeAnimation = AnimationNodeAnimation.new()
	gesture_anim.animation = &"Agree"
	root.add_node(&"gesture_anim", gesture_anim, Vector2(450, 300))
	var dance: AnimationNodeBlend2 = AnimationNodeBlend2.new()
	root.add_node(&"dance", dance, Vector2(850, 100))
	var dance_anim: AnimationNodeAnimation = AnimationNodeAnimation.new()
	dance_anim.animation = &"Samba"
	root.add_node(&"dance_anim", dance_anim, Vector2(650, 300))
	root.connect_node(&"crouch", 0, &"loco")
	root.connect_node(&"crouch", 1, &"sneak")
	root.connect_node(&"speed", 0, &"crouch")
	root.connect_node(&"gesture", 0, &"speed")
	root.connect_node(&"gesture", 1, &"gesture_anim")
	root.connect_node(&"dance", 0, &"gesture")
	root.connect_node(&"dance", 1, &"dance_anim")
	root.connect_node(&"output", 0, &"dance")
	tree.tree_root = root
	tree.active = true
	tree.callback_mode_process = AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_IDLE

var _crouch_w: float = 0.0
var _dance_w: float = 0.0
var dancing: bool = false

func _process(delta: float) -> void:
	if tree == null or ragdolled:
		return
	var s = speed
	var scale_t: float = 1.0
	if s > 4.2:
		scale_t = s / 4.2       # sprint: run faster rather than blending into nothing
	elif s > 0.05 and s < 1.45:
		scale_t = lerpf(0.75, 1.0, s / 1.45)
	tree.set("parameters/loco/blend_position", minf(s, 4.2))
	tree.set("parameters/sneak/blend_position", minf(s, 1.5))
	_crouch_w = move_toward(_crouch_w, 1.0 if crouched else 0.0, delta * 4.0)
	tree.set("parameters/crouch/blend_amount", _crouch_w)
	tree.set("parameters/speed/scale", clampf(scale_t, 0.5, 1.9))
	_dance_w = move_toward(_dance_w, 1.0 if dancing else 0.0, delta * 2.5)
	tree.set("parameters/dance/blend_amount", _dance_w)

## One-shot gesture: "Agree" (nod), "HeadShake", "Sad".
func gesture(name: String) -> void:
	if tree == null or not anim.has_animation(name):
		return
	var root: AnimationNodeBlendTree = tree.tree_root as AnimationNodeBlendTree
	var node: AnimationNodeAnimation = root.get_node(&"gesture_anim") as AnimationNodeAnimation
	node.animation = StringName(name)
	tree.set("parameters/gesture/request", AnimationNodeOneShot.ONE_SHOT_REQUEST_FIRE)

# ---------------------------------------------------------------------------- ragdoll
const RAG_BONES := ["Hips", "Spine", "Spine2", "Neck", "Head", "LeftArm", "LeftForeArm", "LeftHand", "RightArm", "RightForeArm", "RightHand",
	"LeftUpLeg", "LeftLeg", "LeftFoot", "RightUpLeg", "RightLeg", "RightFoot"]
const RAG_CHILD := {"Hips": "Spine", "Spine": "Spine2", "Spine2": "Neck", "Neck": "Head", "LeftArm": "LeftForeArm", "LeftForeArm": "LeftHand",
	"RightArm": "RightForeArm", "RightForeArm": "RightHand", "LeftUpLeg": "LeftLeg", "LeftLeg": "LeftFoot", "RightUpLeg": "RightLeg", "RightLeg": "RightFoot"}

func go_ragdoll(impulse: Vector3 = Vector3.ZERO) -> void:
	if ragdolled or skeleton == null:
		return
	ragdolled = true
	if tree:
		tree.active = false
	if procedural:
		procedural.active = false
	if not Game.settings.get("ragdoll", true):
		_fall_over()
		return
	_ragdoll = PhysicalBoneSimulator3D.new()
	skeleton.add_child(_ragdoll)
	var gs = skeleton.global_transform.basis.get_scale().x
	for short: String in RAG_BONES:
		var bi = _bone(short)
		if bi < 0:
			continue
		var pb: PhysicalBone3D = PhysicalBone3D.new()
		pb.name = "PB_" + short
		pb.set("bone_name", skeleton.get_bone_name(bi))
		pb.mass = 8.0 if short in ["Hips", "Spine", "Spine2"] else 3.0
		pb.friction = 0.8
		pb.linear_damp = 0.4
		pb.angular_damp = 1.5
		pb.collision_layer = 1 << 4
		pb.collision_mask = 1
		pb.joint_type = PhysicalBone3D.JOINT_TYPE_CONE if short in ["Neck", "Head", "LeftArm", "RightArm", "LeftUpLeg", "RightUpLeg", "Spine", "Spine2"] else PhysicalBone3D.JOINT_TYPE_HINGE
		_ragdoll.add_child(pb)
		var cs: CollisionShape3D = CollisionShape3D.new()
		var child_short: String = RAG_CHILD.get(short, "")
		var ci = _bone(child_short) if child_short != "" else -1
		if ci >= 0:
			var d = skeleton.get_bone_rest(ci).origin
			var length = d.length()
			var cap: CapsuleShape3D = CapsuleShape3D.new()
			cap.radius = clampf(length * gs * 0.22, 0.04, 0.14) / maxf(gs, 0.0001)
			cap.height = maxf(length, cap.radius * 2.1)
			cs.shape = cap
			var y = d.normalized()
			var x = y.cross(Vector3.FORWARD if absf(y.dot(Vector3.FORWARD)) < 0.9 else Vector3.RIGHT).normalized()
			cs.transform = Transform3D(Basis(x, y, x.cross(y)).orthonormalized(), d * 0.5)
		else:
			var sph: SphereShape3D = SphereShape3D.new()
			sph.radius = 0.1 / maxf(gs, 0.0001)
			cs.shape = sph
			cs.position = Vector3(0, 0.08 / maxf(gs, 0.0001), 0)
		pb.add_child(cs)
	_ragdoll.physical_bones_start_simulation()
	if impulse != Vector3.ZERO:
		for pb: Node in _ragdoll.get_children():
			if pb is PhysicalBone3D:
				(pb as PhysicalBone3D).apply_central_impulse(impulse * (0.12 if pb.name.contains("Spine") or pb.name.contains("Hips") else 0.05))

func _fall_over() -> void:
	var tw = create_tween()
	tw.tween_property(self, "rotation:x", -PI * 0.5, 0.6).set_trans(Tween.TRANS_BOUNCE).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(self, "position:y", 0.25, 0.6)

func stop_ragdoll() -> void:
	if _ragdoll:
		_ragdoll.physical_bones_stop_simulation()
		_ragdoll.queue_free()
		_ragdoll = null
	ragdolled = false
	rotation = Vector3.ZERO
	position = Vector3.ZERO
	if tree:
		tree.active = true
	if procedural:
		procedural.active = true

func hips_global() -> Vector3:
	var h = _bone("Hips")
	if h < 0:
		return global_position
	return (skeleton.global_transform * skeleton.get_bone_global_pose(h)).origin
