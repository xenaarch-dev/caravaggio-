class_name Prop
extends RigidBody3D
## Anything you can pick up: bottles, crates, cones, footballs, beach balls, trash bags... and ladders.
## Ladders are placed (leaning on a wall, or standing on a truck bed) and then climbed. Props dropped on a
## truck bed are strapped to the truck and ride with it.

var kind: String = "crate"
var heavy: bool = false
var is_ladder: bool = false
var placed: bool = false
var ladder_length: float = 7.0
var holder: Node3D = null
var display_name: String = "crate"
var _thrown_from = Vector3.ZERO
var _thrown: bool = false
var _lean_dir = Vector3.FORWARD         # horizontal, from base toward the wall
var _mesh: MeshInstance3D

static func make(k: String, length: float = 7.0) -> Prop:
	var p: Prop = Prop.new()
	p.kind = k
	p.ladder_length = length
	p._build()
	return p

func _build() -> void:
	collision_layer = 1 << 3
	collision_mask = 1 | (1 << 1) | (1 << 2) | (1 << 3)
	continuous_cd = true
	contact_monitor = true
	max_contacts_reported = 2
	add_to_group("carryable")
	var cs: CollisionShape3D = CollisionShape3D.new()
	_mesh = MeshInstance3D.new()
	var mat: StandardMaterial3D = StandardMaterial3D.new()
	match kind:
		"ladder":
			is_ladder = true
			heavy = true
			display_name = "aluminium ladder (%.1f m)" % ladder_length
			mass = 14.0
			remove_from_group("carryable")
			add_to_group("ladder")
			_mesh.mesh = _ladder_mesh()
			mat.albedo_color = Color(0.78, 0.8, 0.82)
			mat.metallic = 0.85
			mat.roughness = 0.35
			var bs: BoxShape3D = BoxShape3D.new()
			bs.size = Vector3(0.5, ladder_length, 0.12)
			cs.shape = bs
			cs.position = Vector3(0, ladder_length * 0.5, 0)
			set_meta("reach", 3.2)
		"crate":
			display_name = "crate"
			heavy = true
			mass = 12.0
			var bm: BoxMesh = BoxMesh.new()
			bm.size = Vector3(0.6, 0.45, 0.45)
			_mesh.mesh = bm
			mat.albedo_color = Color(0.6, 0.45, 0.28)
			var bs2: BoxShape3D = BoxShape3D.new()
			bs2.size = bm.size
			cs.shape = bs2
		"cone":
			display_name = "traffic cone"
			mass = 2.0
			var cm: CylinderMesh = CylinderMesh.new()
			cm.top_radius = 0.03
			cm.bottom_radius = 0.17
			cm.height = 0.7
			_mesh.mesh = cm
			mat.albedo_color = Color(1.0, 0.42, 0.05)
			var cyl: CylinderShape3D = CylinderShape3D.new()
			cyl.radius = 0.15
			cyl.height = 0.7
			cs.shape = cyl
		"ball":
			display_name = "football"
			mass = 0.43
			var sm: SphereMesh = SphereMesh.new()
			sm.radius = 0.11
			sm.height = 0.22
			_mesh.mesh = sm
			mat.albedo_color = Color(0.95, 0.95, 0.95)
			var sp: SphereShape3D = SphereShape3D.new()
			sp.radius = 0.11
			cs.shape = sp
			physics_material_override = PhysicsMaterial.new()
			physics_material_override.bounce = 0.6
		"bottle":
			display_name = "glass bottle"
			mass = 0.4
			var bc: CylinderMesh = CylinderMesh.new()
			bc.top_radius = 0.025
			bc.bottom_radius = 0.04
			bc.height = 0.3
			_mesh.mesh = bc
			mat.albedo_color = Color(0.2, 0.55, 0.3, 0.75)
			mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
			mat.roughness = 0.05
			var bcs: CylinderShape3D = CylinderShape3D.new()
			bcs.radius = 0.04
			bcs.height = 0.3
			cs.shape = bcs
		"beachball":
			display_name = "beach ball"
			mass = 0.2
			var bb: SphereMesh = SphereMesh.new()
			bb.radius = 0.3
			bb.height = 0.6
			_mesh.mesh = bb
			mat.albedo_color = Color(1.0, 0.3, 0.45)
			var bsp: SphereShape3D = SphereShape3D.new()
			bsp.radius = 0.3
			cs.shape = bsp
			physics_material_override = PhysicsMaterial.new()
			physics_material_override.bounce = 0.75
			linear_damp = 0.4
		"package":
			display_name = "package"
			mass = 3.0
			var pm: BoxMesh = BoxMesh.new()
			pm.size = Vector3(0.45, 0.3, 0.35)
			_mesh.mesh = pm
			mat.albedo_color = Color(0.72, 0.58, 0.4)
			var ps: BoxShape3D = BoxShape3D.new()
			ps.size = pm.size
			cs.shape = ps
		_:
			var dm: BoxMesh = BoxMesh.new()
			dm.size = Vector3(0.4, 0.4, 0.4)
			_mesh.mesh = dm
			var ds: BoxShape3D = BoxShape3D.new()
			ds.size = dm.size
			cs.shape = ds
	_mesh.material_override = mat
	add_child(_mesh)
	add_child(cs)
	body_entered.connect(_on_body_entered)

func _ladder_mesh() -> ArrayMesh:
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var rail: BoxMesh = BoxMesh.new()
	rail.size = Vector3(0.05, ladder_length, 0.07)
	st.append_from(rail, 0, Transform3D(Basis(), Vector3(-0.22, ladder_length * 0.5, 0)))
	st.append_from(rail, 0, Transform3D(Basis(), Vector3(0.22, ladder_length * 0.5, 0)))
	var rung: CylinderMesh = CylinderMesh.new()
	rung.top_radius = 0.018
	rung.bottom_radius = 0.018
	rung.height = 0.44
	rung.radial_segments = 6
	var y: float = 0.3
	while y < ladder_length - 0.1:
		st.append_from(rung, 0, Transform3D(Basis(Vector3.FORWARD, PI * 0.5), Vector3(0, y, 0)))
		y += 0.3
	var foot: BoxMesh = BoxMesh.new()
	foot.size = Vector3(0.09, 0.05, 0.12)
	st.append_from(foot, 0, Transform3D(Basis(), Vector3(-0.22, 0.02, 0)))
	st.append_from(foot, 0, Transform3D(Basis(), Vector3(0.22, 0.02, 0)))
	return st.commit()

func interact_prompt(_p: Node) -> String:
	if is_ladder and placed:
		return "E  Climb ladder    G  Take ladder"
	return "E  Pick up " + display_name

func interact(p: Node) -> void:
	var pl: Player = p as Player
	if pl == null:
		return
	if is_ladder and placed:
		pl.start_climb(self)
		return
	pl.pick_up(self)

func _unhandled_input(event: InputEvent) -> void:
	# taking a placed ladder back
	if is_ladder and placed and event.is_action_pressed("throw"):
		var pl: Player = get_tree().get_first_node_in_group("player") as Player
		if pl and pl.state == Player.State.NORMAL and pl.held == null and ladder_base().distance_to(pl.global_position) < 2.5:
			pl.pick_up(self)
			get_viewport().set_input_as_handled()

# ---------------------------------------------------------------------------- carry
func on_picked(p: Player) -> void:
	holder = p
	placed = false
	_thrown = false
	freeze = true
	freeze_mode = RigidBody3D.FREEZE_MODE_KINEMATIC
	collision_layer = 0
	var parent = get_parent()
	if parent != null and parent.is_in_group("vehicle") and parent.has_method("cargo_removed"):
		parent.cargo_removed(self)
	var gt = global_transform
	reparent(p.model, false)
	if is_ladder:
		# carried on the shoulder, along the body
		transform = Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(0.28, 1.45, -ladder_length * 0.5))
	else:
		transform = Transform3D(Basis(), p.hand.position)

func _release_to_world(world_parent: Node) -> void:
	var gt = global_transform
	reparent(world_parent, true)
	global_transform = gt
	collision_layer = 1 << 3
	holder = null

func on_dropped(p: Player, vel: Vector3) -> void:
	_release_to_world(p.get_parent())
	freeze = false
	linear_velocity = vel
	_check_truck_bed()

func on_thrown(p: Player, vel: Vector3) -> void:
	_release_to_world(p.get_parent())
	freeze = false
	linear_velocity = vel
	angular_velocity = Vector3(randf_range(-4, 4), randf_range(-4, 4), randf_range(-4, 4))
	_thrown_from = global_position
	_thrown = true
	if kind == "ball" or kind == "beachball":
		for a: Node in get_tree().get_nodes_in_group("animal"):
			if a.has_method("notice_ball") and (a as Node3D).global_position.distance_to(global_position) < 30.0:
				a.notice_ball(self)

func _physics_process(_delta: float) -> void:
	if _thrown and linear_velocity.length() < 0.3:
		_thrown = false
		Game.stat_set_max("throw_distance", Vector2(global_position.x - _thrown_from.x, global_position.z - _thrown_from.z).length())
		_check_truck_bed()

func _on_body_entered(body: Node) -> void:
	if kind == "bottle" and linear_velocity.length() > 6.0:
		Audio.play_at("glass", global_position)
		if body.has_method("take_hit"):
			body.take_hit(12.0, linear_velocity * 0.3, null)
		queue_free()
	elif _thrown and body.has_method("take_hit") and linear_velocity.length() > 5.0:
		body.take_hit(8.0 * mass, linear_velocity * 0.2, null)

## Strap to a truck if we landed on its bed.
func _check_truck_bed() -> void:
	for v: Node in get_tree().get_nodes_in_group("vehicle"):
		if v.has_method("bed_contains") and v.bed_contains(global_position):
			v.add_cargo(self)
			return

# ---------------------------------------------------------------------------- ladder placement
func place_from(p: Player, allow_lean: bool = true) -> void:
	var space = p.get_world_3d().direct_space_state
	var fwd = -p.model.global_transform.basis.z
	fwd.y = 0
	fwd = fwd.normalized()
	var origin = p.global_position + Vector3(0, 1.3, 0)
	var q = PhysicsRayQueryParameters3D.create(origin, origin + fwd * 2.6, 1 | (1 << 3))
	q.exclude = [p.get_rid(), get_rid()]
	var hit = space.intersect_ray(q)
	var parent_for: Node = p.get_parent()
	var floor_node: Node = null
	if allow_lean and not hit.is_empty() and absf((hit.normal as Vector3).y) < 0.35:
		var n = (hit.normal as Vector3)
		n.y = 0
		n = n.normalized()
		var lean = 1.75                                            # base distance from the wall
		var base_xz = (hit.position as Vector3) + n * lean
		# find the floor under the base (ground, roof, or a truck bed)
		var dq = PhysicsRayQueryParameters3D.create(Vector3(base_xz.x, p.global_position.y + 1.2, base_xz.z), Vector3(base_xz.x, p.global_position.y - 3.0, base_xz.z), 1 | (1 << 3))
		dq.exclude = [p.get_rid(), get_rid()]
		var fh = space.intersect_ray(dq)
		var base: Vector3 = Vector3(base_xz.x, p.global_position.y, base_xz.z)
		if not fh.is_empty():
			base = fh.position
			floor_node = fh.collider as Node
		var angle = acos(clampf(lean / ladder_length, 0.0, 1.0))  # ~75 degrees
		_lean_dir = -n
		var up = Vector3.UP
		var axis = (_lean_dir * cos(angle) + up * sin(angle)).normalized()
		var right = axis.cross(n).normalized()
		var z = right.cross(axis).normalized()
		_release_to_world(parent_for)
		freeze = true
		freeze_mode = RigidBody3D.FREEZE_MODE_STATIC
		global_transform = Transform3D(Basis(right, axis, z), base)
		placed = true
		if floor_node != null:
			var vehicle = floor_node
			while vehicle != null and not vehicle.is_in_group("vehicle"):
				vehicle = vehicle.get_parent()
			if vehicle != null and vehicle.has_method("add_cargo"):
				vehicle.add_cargo(self, true)
		Audio.play_at("ladder", base)
		Game.notify("Ladder placed. E to climb.", "hint")
	else:
		# no wall (or Q): lay it down flat - on the truck bed if we are standing on or next to one
		for v: Node in get_tree().get_nodes_in_group("vehicle"):
			if v.has_method("bed_contains") and v.bed_contains(p.global_position, 1.3):
				_release_to_world(parent_for)
				placed = false
				v.add_cargo(self)
				return
		_release_to_world(parent_for)
		freeze = false
		placed = false
		global_transform = Transform3D(Basis(Vector3.RIGHT, -PI * 0.5), p.global_position + fwd * 1.2 + Vector3(0, 0.3, 0))
		_check_truck_bed()

func ladder_base() -> Vector3:
	return global_transform.origin

func ladder_axis() -> Vector3:
	return global_transform.basis.y.normalized()

func ladder_out() -> Vector3:
	var o = -_lean_dir
	if get_parent() != null and get_parent() is Node3D:
		# keep the lean direction in the truck's frame when it moves
		pass
	var zb = global_transform.basis.z
	zb.y = 0
	if zb.length() > 0.1:
		return zb.normalized()
	return o
