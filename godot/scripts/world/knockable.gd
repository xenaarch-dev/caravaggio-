class_name Knockable
extends RigidBody3D
## A sidewalk prop that stands rigid until something hits it hard enough, then becomes a physics object.
## Fire hydrants burst into a geyser that throws people and cars upward for half a minute.

var kind: String = "trash"
var furniture: StreetFurniture
var knocked: bool = false
var _geyser: Area3D = null
var _geyser_t: float = 0.0
var _spray: AudioStreamPlayer3D = null

func _init() -> void:
	freeze = true
	freeze_mode = RigidBody3D.FREEZE_MODE_STATIC
	collision_layer = 1 << 6          # sidewalk furniture layer
	collision_mask = 1 | (1 << 1) | (1 << 2) | (1 << 3) | (1 << 6)
	add_to_group("knockable")
	add_to_group("metal")

## Hit by a car, a punch or a bullet. `vel` is the hitter's velocity (or bullet direction * force).
func knock(vel: Vector3) -> void:
	var first: bool = not knocked
	knocked = true
	freeze = false
	sleeping = false
	var push: Vector3 = vel * mass * 0.55 + Vector3(0, mass * 2.2, 0)
	apply_impulse(push, Vector3(0, 0.6, 0))
	apply_torque_impulse(Vector3(vel.z, 0.0, -vel.x).normalized() * mass * 0.8)
	if first:
		Audio.play_at("impact_metal" if kind != "trash" else "crash", global_position, -2.0, 1.3 if kind == "trash" else 1.0)
		if furniture:
			furniture.mark_broken(self)
		Game.stat_add("props_smashed", 1.0)
		if kind == "hydrant":
			_burst_hydrant()
		elif kind == "paystation" and randf() < 0.6:
			# coins spill out: small cash pickup, a little GTA treat
			Game.add_cash(randi_range(3, 25), "Loose change")
		elif kind == "news" and CombatFX.inst:
			CombatFX.inst.impact(global_position + Vector3(0, 0.6, 0), Vector3.UP, "foliage", false)

func take_hit(amount: float, impulse: Vector3, _from: Node) -> void:
	if amount > 8.0:
		knock(impulse.normalized() * clampf(amount * 0.12, 1.0, 6.0))

func _burst_hydrant() -> void:
	var base: Vector3 = global_position
	_geyser = Area3D.new()
	_geyser.collision_layer = 0
	_geyser.collision_mask = (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5)
	get_parent().add_child(_geyser)
	_geyser.global_position = base
	var cs: CollisionShape3D = CollisionShape3D.new()
	var cyl: CylinderShape3D = CylinderShape3D.new()
	cyl.radius = 0.8
	cyl.height = 9.0
	cs.shape = cyl
	cs.position = Vector3(0, 4.5, 0)
	_geyser.add_child(cs)
	var p: CPUParticles3D = CPUParticles3D.new()
	p.amount = 90
	p.lifetime = 1.7
	p.direction = Vector3.UP
	p.spread = 7.0
	p.initial_velocity_min = 11.0
	p.initial_velocity_max = 15.0
	p.gravity = Vector3(0, -9.8, 0)
	var q: QuadMesh = QuadMesh.new()
	q.size = Vector2(0.45, 0.45)
	p.mesh = q
	var m: StandardMaterial3D = StandardMaterial3D.new()
	m.albedo_color = Color(0.85, 0.93, 1.0, 0.55)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.vertex_color_use_as_albedo = true
	p.material_override = m
	var c: Curve = Curve.new()
	c.add_point(Vector2(0, 0.5))
	c.add_point(Vector2(1, 2.2))
	p.scale_amount_curve = c
	var g: Gradient = Gradient.new()
	g.set_color(0, Color(1, 1, 1, 0.9))
	g.set_color(1, Color(1, 1, 1, 0.0))
	p.color_ramp = g
	p.emitting = true
	_geyser.add_child(p)
	_spray = AudioStreamPlayer3D.new()
	_spray.stream = Audio.streams.get("water_spray")
	_spray.unit_size = 5.0
	_spray.max_distance = 60.0
	_geyser.add_child(_spray)
	_spray.play()
	_geyser_t = 30.0
	Game.stat_add("hydrants_burst", 1.0)

func _physics_process(delta: float) -> void:
	if _geyser == null:
		return
	_geyser_t -= delta
	if _geyser_t <= 0.0:
		_geyser.queue_free()
		_geyser = null
		return
	for b: Node3D in _geyser.get_overlapping_bodies():
		if b is CharacterBody3D:
			var cb: CharacterBody3D = b as CharacterBody3D
			cb.velocity.y = maxf(cb.velocity.y, 9.5)
		elif b is RigidBody3D and b != self:
			var rb: RigidBody3D = b as RigidBody3D
			rb.apply_central_force(Vector3(0, rb.mass * 14.0, 0))
