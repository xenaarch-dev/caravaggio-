class_name StreetFurniture
extends Node3D
## Miami Beach sidewalk clutter you can smash: yellow fire hydrants (knock one over and it geysers,
## launching anyone standing on it), parking pay stations, newspaper boxes, palm-green trash cans,
## and lit bus shelters. Placed along the street-lamp line from OpenStreetMap, streamed in around the
## player so hundreds of them cost nothing when you are elsewhere.

const ACTIVE_R := 120.0
const DROP_R := 160.0
const CELL := 40.0

var data: WorldData
var player: Node3D
var items: Array = []              # [{k, p: Vector3, yaw, node, broken}]
var _grid: Dictionary = {}         # Vector2i -> Array[int]
var _timer: float = 0.0
var _meshes: Dictionary = {}
var _mats: Dictionary = {}
var _rng: RandomNumberGenerator = RandomNumberGenerator.new()

func setup(d: WorldData, p: Node3D) -> void:
	data = d
	player = p
	name = "StreetFurniture"
	_rng.seed = 1977
	_build_assets()
	var i: int = 0
	for l: Array in data.lamps:
		i += 1
		var base: Vector3 = Vector3(float(l[0]), data.walk_y, float(l[1]))
		var b: Basis = Basis(Vector3.UP, float(l[2]))
		var road: Vector3 = b * Vector3(0, 0, -1)
		var along: Vector3 = b * Vector3(1, 0, 0)
		var roll: float = _rng.randf()
		var kind: String = ""
		var off: Vector3 = Vector3.ZERO
		if i % 7 == 0:
			kind = "hydrant"
			off = along * 2.2 + road * 0.25
		elif roll < 0.16:
			kind = "paystation"
			off = along * -2.6 + road * 0.15
		elif roll < 0.28:
			kind = "trash"
			off = along * 1.6 + road * 0.1
		elif roll < 0.36:
			kind = "news"
			off = along * -1.4 - road * 0.9
		elif roll < 0.385:
			kind = "shelter"
			off = along * 4.0 - road * 1.4
		if kind == "":
			continue
		var pos: Vector3 = base + off
		if not data.building_at(Vector2(pos.x, pos.z)).is_empty():
			continue
		if data.is_water(pos.x, pos.z):
			continue
		var yaw: float = float(l[2]) + (PI if kind == "shelter" else 0.0)
		items.append({"k": kind, "p": pos, "yaw": yaw, "node": null, "broken": false})
		var key: Vector2i = Vector2i(floori(pos.x / CELL), floori(pos.z / CELL))
		if not _grid.has(key):
			_grid[key] = []
		(_grid[key] as Array).append(items.size() - 1)

func _process(delta: float) -> void:
	_timer -= delta
	if _timer > 0.0 or player == null:
		return
	_timer = 0.4
	var pp: Vector3 = player.global_position
	var cam: Camera3D = get_viewport().get_camera_3d()
	if cam:
		pp = cam.global_position
	var c: Vector2i = Vector2i(floori(pp.x / CELL), floori(pp.z / CELL))
	var r: int = int(ceil(ACTIVE_R / CELL))
	for dx in range(-r, r + 1):
		for dz in range(-r, r + 1):
			var key: Vector2i = Vector2i(c.x + dx, c.y + dz)
			if not _grid.has(key):
				continue
			for idx: int in _grid[key]:
				var it: Dictionary = items[idx]
				if it["node"] == null and (it["p"] as Vector3).distance_to(pp) < ACTIVE_R:
					it["node"] = _spawn(it)
	# drop far ones that are still standing (knocked items stay where they landed until you leave)
	for it: Dictionary in items:
		var n: Node3D = it["node"]
		if n != null and is_instance_valid(n) and n.global_position.distance_to(pp) > DROP_R:
			n.queue_free()
			it["node"] = null

func _spawn(it: Dictionary) -> Node3D:
	var k: String = it["k"]
	var xf: Transform3D = Transform3D(Basis(Vector3.UP, float(it["yaw"])), it["p"])
	if k == "shelter":
		var sb: StaticBody3D = StaticBody3D.new()
		add_child(sb)
		sb.global_transform = xf
		_add_mesh(sb, "shelter_frame", "metal")
		_add_mesh(sb, "shelter_roof", "glass")
		_add_mesh(sb, "shelter_bench", "metal")
		_add_mesh(sb, "shelter_ad", "ad")
		_box_col(sb, Vector3(3.2, 0.1, 1.4), Vector3(0, 2.45, 0))
		_box_col(sb, Vector3(0.12, 2.4, 1.3), Vector3(1.55, 1.2, 0))
		_box_col(sb, Vector3(3.0, 1.9, 0.06), Vector3(0, 1.2, 0.62))
		return sb
	var rb: Knockable = Knockable.new()
	rb.kind = k
	rb.furniture = self
	add_child(rb)
	rb.global_transform = xf
	match k:
		"hydrant":
			rb.mass = 90.0
			_add_mesh(rb, "hydrant", "hydrant")
			_cyl_col(rb, 0.17, 0.8, Vector3(0, 0.4, 0))
		"paystation":
			rb.mass = 70.0
			_add_mesh(rb, "paystation", "dark_metal")
			_add_mesh(rb, "paystation_screen", "screen")
			_box_col(rb, Vector3(0.38, 1.55, 0.3), Vector3(0, 0.78, 0))
		"trash":
			rb.mass = 18.0
			_add_mesh(rb, "trash", "trash")
			_cyl_col(rb, 0.3, 0.95, Vector3(0, 0.48, 0))
		"news":
			rb.mass = 30.0
			var nm: MeshInstance3D = _add_mesh(rb, "news", "news_%d" % (int(absf(float(it["yaw"])) * 100.0) % 3))
			nm.position = Vector3.ZERO
			_box_col(rb, Vector3(0.5, 1.05, 0.45), Vector3(0, 0.53, 0))
	if it["broken"]:
		rb.freeze = false
	return rb

func _add_mesh(parent: Node3D, mesh_key: String, mat_key: String) -> MeshInstance3D:
	var mi: MeshInstance3D = MeshInstance3D.new()
	mi.mesh = _meshes[mesh_key]
	mi.material_override = _mats[mat_key]
	mi.visibility_range_end = 110.0
	mi.visibility_range_end_margin = 10.0
	mi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
	parent.add_child(mi)
	return mi

func _box_col(parent: CollisionObject3D, size: Vector3, pos: Vector3) -> void:
	var cs: CollisionShape3D = CollisionShape3D.new()
	var bs: BoxShape3D = BoxShape3D.new()
	bs.size = size
	cs.shape = bs
	cs.position = pos
	parent.add_child(cs)

func _cyl_col(parent: CollisionObject3D, r: float, h: float, pos: Vector3) -> void:
	var cs: CollisionShape3D = CollisionShape3D.new()
	var c: CylinderShape3D = CylinderShape3D.new()
	c.radius = r
	c.height = h
	cs.shape = c
	cs.position = pos
	parent.add_child(cs)

func mark_broken(rb: Knockable) -> void:
	for it: Dictionary in items:
		if it["node"] == rb:
			it["broken"] = true
			return

# ---------------------------------------------------------------------------- assets
func _build_assets() -> void:
	_mats["hydrant"] = _mat(Color(0.98, 0.78, 0.06), 0.45, 0.3)
	_mats["metal"] = _mat(Color(0.55, 0.57, 0.6), 0.35, 0.8)
	_mats["dark_metal"] = _mat(Color(0.12, 0.13, 0.14), 0.5, 0.6)
	_mats["trash"] = _mat(Color(0.12, 0.33, 0.22), 0.6, 0.2)
	_mats["news_0"] = _mat(Color(0.1, 0.28, 0.66), 0.5, 0.1)
	_mats["news_1"] = _mat(Color(0.75, 0.12, 0.1), 0.5, 0.1)
	_mats["news_2"] = _mat(Color(0.95, 0.75, 0.15), 0.5, 0.1)
	var glass: StandardMaterial3D = _mat(Color(0.7, 0.85, 0.9, 0.35), 0.05, 0.3)
	glass.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	_mats["glass"] = glass
	var screen: StandardMaterial3D = _mat(Color(0.1, 0.25, 0.3), 0.1, 0.0)
	screen.emission_enabled = true
	screen.emission = Color(0.3, 0.8, 1.0)
	screen.emission_energy_multiplier = 0.8
	_mats["screen"] = screen
	var ad: StandardMaterial3D = _mat(Color(0.95, 0.9, 0.85), 0.3, 0.0)
	ad.emission_enabled = true
	ad.emission = Color(1.0, 0.85, 0.7)
	ad.emission_energy_multiplier = 1.2
	ad.albedo_texture = _ad_texture()
	ad.emission_texture = ad.albedo_texture
	_mats["ad"] = ad
	_meshes["hydrant"] = _hydrant_mesh()
	_meshes["paystation"] = _merge([[_box(Vector3(0.36, 1.45, 0.28)), Vector3(0, 0.72, 0), Basis()],
		[_box(Vector3(0.5, 0.04, 0.4)), Vector3(0, 1.5, 0.05), Basis(Vector3.RIGHT, -0.4)]])
	_meshes["paystation_screen"] = _merge([[_box(Vector3(0.22, 0.16, 0.02)), Vector3(0, 1.15, -0.15), Basis()]])
	_meshes["trash"] = _merge([[_cyl(0.3, 0.27, 0.9), Vector3(0, 0.45, 0), Basis()], [_cyl(0.32, 0.32, 0.06), Vector3(0, 0.92, 0), Basis()]])
	_meshes["news"] = _merge([[_box(Vector3(0.5, 0.75, 0.45)), Vector3(0, 0.62, 0), Basis()],
		[_box(Vector3(0.06, 0.25, 0.06)), Vector3(-0.18, 0.12, 0), Basis()], [_box(Vector3(0.06, 0.25, 0.06)), Vector3(0.18, 0.12, 0), Basis()]])
	_meshes["shelter_frame"] = _merge([[_box(Vector3(0.1, 2.4, 0.1)), Vector3(-1.55, 1.2, -0.6), Basis()], [_box(Vector3(0.1, 2.4, 0.1)), Vector3(1.55, 1.2, -0.6), Basis()],
		[_box(Vector3(0.1, 2.4, 0.1)), Vector3(-1.55, 1.2, 0.6), Basis()], [_box(Vector3(0.1, 2.4, 0.1)), Vector3(1.55, 1.2, 0.6), Basis()]])
	_meshes["shelter_roof"] = _merge([[_box(Vector3(3.3, 0.08, 1.5)), Vector3(0, 2.45, 0), Basis()], [_box(Vector3(3.0, 1.9, 0.03)), Vector3(0, 1.25, 0.62), Basis()]])
	_meshes["shelter_bench"] = _merge([[_box(Vector3(2.2, 0.06, 0.4)), Vector3(0, 0.46, 0.35), Basis()]])
	_meshes["shelter_ad"] = _merge([[_box(Vector3(0.04, 1.7, 1.1)), Vector3(1.55, 1.25, 0), Basis()]])

func _mat(c: Color, rough: float, metal: float) -> StandardMaterial3D:
	var m: StandardMaterial3D = StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metal
	return m

func _box(s: Vector3) -> Mesh:
	var b: BoxMesh = BoxMesh.new()
	b.size = s
	return b

func _cyl(r0: float, r1: float, h: float) -> Mesh:
	var c: CylinderMesh = CylinderMesh.new()
	c.top_radius = r0
	c.bottom_radius = r1
	c.height = h
	c.radial_segments = 14
	return c

func _merge(parts: Array) -> ArrayMesh:
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for part: Array in parts:
		st.append_from(part[0], 0, Transform3D(part[2], part[1]))
	return st.commit()

func _hydrant_mesh() -> ArrayMesh:
	var dome: SphereMesh = SphereMesh.new()
	dome.radius = 0.15
	dome.height = 0.3
	return _merge([[_cyl(0.13, 0.16, 0.55), Vector3(0, 0.3, 0), Basis()], [_cyl(0.19, 0.19, 0.06), Vector3(0, 0.03, 0), Basis()],
		[dome, Vector3(0, 0.6, 0), Basis()], [_cyl(0.03, 0.03, 0.08), Vector3(0, 0.76, 0), Basis()],
		[_cyl(0.055, 0.055, 0.12), Vector3(0.17, 0.42, 0), Basis(Vector3.FORWARD, PI * 0.5)],
		[_cyl(0.055, 0.055, 0.12), Vector3(-0.17, 0.42, 0), Basis(Vector3.FORWARD, PI * 0.5)],
		[_cyl(0.075, 0.075, 0.12), Vector3(0, 0.42, -0.17), Basis(Vector3.RIGHT, PI * 0.5)]])

func _ad_texture() -> ImageTexture:
	# a sunset-gradient poster with a big pastel disc: reads as an ad from across the street
	var w: int = 32
	var h: int = 48
	var img: Image = Image.create(w, h, false, Image.FORMAT_RGBA8)
	for y in h:
		for x in w:
			var t: float = float(y) / float(h)
			var c: Color = Color(1.0, 0.45, 0.55).lerp(Color(0.25, 0.75, 0.85), t)
			var d: float = Vector2(x - w * 0.5, y - h * 0.38).length()
			if d < 8.0:
				c = Color(1.0, 0.92, 0.6)
			if y > h - 10 and y < h - 6 and x > 4 and x < w - 4:
				c = Color(1, 1, 1)
			img.set_pixel(x, y, c)
	return ImageTexture.create_from_image(img)
