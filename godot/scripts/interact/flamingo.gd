class_name Flamingo
extends Area3D
## A pink plastic lawn flamingo hidden on a rooftop (12 to find). Bobs and glints so you can spot it from a ladder.

var key: String = ""
var _t: float = 0.0
var _mesh: Node3D

func _ready() -> void:
	collision_layer = 0
	collision_mask = 1 << 1
	monitoring = true
	var cs: CollisionShape3D = CollisionShape3D.new()
	var sp: SphereShape3D = SphereShape3D.new()
	sp.radius = 1.2
	cs.shape = sp
	cs.position = Vector3(0, 0.6, 0)
	add_child(cs)
	_mesh = Node3D.new()
	add_child(_mesh)
	var pink: StandardMaterial3D = StandardMaterial3D.new()
	pink.albedo_color = Color(1.0, 0.4, 0.62)
	pink.roughness = 0.3
	pink.emission_enabled = true
	pink.emission = Color(1.0, 0.3, 0.55)
	pink.emission_energy_multiplier = 0.4
	var dark: StandardMaterial3D = StandardMaterial3D.new()
	dark.albedo_color = Color(0.1, 0.1, 0.1)
	var body: MeshInstance3D = MeshInstance3D.new()
	var bm: SphereMesh = SphereMesh.new()
	bm.radius = 0.16
	bm.height = 0.26
	body.mesh = bm
	body.scale = Vector3(1, 1, 1.5)
	body.position = Vector3(0, 0.75, 0)
	body.material_override = pink
	_mesh.add_child(body)
	var neck: MeshInstance3D = MeshInstance3D.new()
	var nm: CapsuleMesh = CapsuleMesh.new()
	nm.radius = 0.03
	nm.height = 0.42
	neck.mesh = nm
	neck.position = Vector3(0, 1.0, -0.14)
	neck.rotation.x = 0.35
	neck.material_override = pink
	_mesh.add_child(neck)
	var head: MeshInstance3D = MeshInstance3D.new()
	var hm: SphereMesh = SphereMesh.new()
	hm.radius = 0.06
	hm.height = 0.12
	head.mesh = hm
	head.position = Vector3(0, 1.2, -0.22)
	head.material_override = pink
	_mesh.add_child(head)
	var beak: MeshInstance3D = MeshInstance3D.new()
	var km: CylinderMesh = CylinderMesh.new()
	km.top_radius = 0.0
	km.bottom_radius = 0.025
	km.height = 0.1
	beak.mesh = km
	beak.position = Vector3(0, 1.17, -0.3)
	beak.rotation.x = -1.9
	beak.material_override = dark
	_mesh.add_child(beak)
	for sx in [-0.04, 0.04]:
		var leg: MeshInstance3D = MeshInstance3D.new()
		var lm: CylinderMesh = CylinderMesh.new()
		lm.top_radius = 0.008
		lm.bottom_radius = 0.008
		lm.height = 0.62
		leg.mesh = lm
		leg.position = Vector3(sx, 0.31, 0)
		leg.material_override = dark
		_mesh.add_child(leg)
	body_entered.connect(_on_enter)

func _process(delta: float) -> void:
	_t += delta
	_mesh.rotation.y = _t * 0.8
	_mesh.position.y = sin(_t * 2.0) * 0.04

func _on_enter(b: Node) -> void:
	if b is Player:
		Game.set_flag(key, true)
		var n = Game.stat_add("flamingos")
		Audio.play_ui("cash")
		Game.add_cash(150, "Flamingo %d / 12" % int(n))
		queue_free()
