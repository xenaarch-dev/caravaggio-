class_name WorldBuilder
extends Node3D
## Builds South Beach at runtime from the OSM-derived GLB and world.json:
## materials, collision, ocean, sky + day/night, palms and trees, street lamps, traffic signals,
## beach furniture, rooftop clutter and map edges.

signal progress(step: String, frac: float)

const GLB := "res://assets/world/south_beach.glb"
const MASK := "res://assets/world/ground_mask.png"
const TEX_DIR := "res://assets/textures/"

var data: WorldData
var mats: Dictionary = {}
var sun: DirectionalLight3D
var moon: DirectionalLight3D
var env: Environment
var sky_mat: ProceduralSkyMaterial
var water: MeshInstance3D
var far_water: MeshInstance3D
var lamp_lights: Array[OmniLight3D] = []
var lamp_positions: PackedVector3Array = PackedVector3Array()
var lamp_head_mat: StandardMaterial3D
var signal_nodes: Array = []          # [{pos, heads:[...], phase_offset}]
var signal_mats: Dictionary = {}
var chunk_root: Node3D
var _lamp_timer: float = 0.0
var _signal_timer: float = 0.0
var rooftop_spots: Array = []          # [Vector3] tops of buildings, for flamingos / missions

func build(world_data: WorldData) -> void:
	data = world_data
	name = "World"
	_make_materials()
	progress.emit("Loading South Beach", 0.1)
	_load_city()
	progress.emit("Sky and sea", 0.45)
	_make_environment()
	_make_ocean()
	progress.emit("Planting palms", 0.6)
	_make_vegetation()
	progress.emit("Street lamps and signals", 0.75)
	_make_lamps()
	_make_signals()
	progress.emit("Beach and rooftops", 0.85)
	_make_beach_props()
	_make_rooftop_props()
	_make_neon_signs()
	_make_bounds()
	progress.emit("Ready", 1.0)

# ---------------------------------------------------------------------------- materials
func _tex(name: String) -> Texture2D:
	for ext in [".jpg", ".png", ".webp"]:
		var p: String = TEX_DIR + name + ext
		if ResourceLoader.exists(p):
			return load(p) as Texture2D
	return null

func _shader_mat(path: String) -> ShaderMaterial:
	var m: ShaderMaterial = ShaderMaterial.new()
	m.shader = load(path)
	return m

func _make_materials() -> void:
	var facade = _shader_mat("res://shaders/facade.gdshader")
	var stucco = _tex("stucco_diff")
	if stucco:
		facade.set_shader_parameter("stucco_tex", stucco)
		facade.set_shader_parameter("has_stucco_tex", true)
	mats["facade"] = facade
	for pair: Array in [["roof", 1.0], ["parapet", 2.0], ["roof_tile", 3.0], ["trim", 4.0], ["awning", 5.0], ["rail", 6.0]]:
		var m: ShaderMaterial = facade.duplicate()
		m.set_shader_parameter("roof_mode", pair[1])
		mats[pair[0]] = m
	var road_modes = {"road": 0, "sidewalk": 1, "curb": 2, "mark_white": 3, "mark_yellow": 4, "pier": 5, "pier_side": 5,
		"pool_water": 6, "pool_deck": 7, "concrete_side": 2}
	var detail = {"road": "asphalt_diff", "sidewalk": "concrete_diff", "curb": "concrete_diff", "pier": "planks_diff"}
	for k: String in road_modes:
		var m = _shader_mat("res://shaders/road.gdshader")
		m.set_shader_parameter("mode", road_modes[k])
		if detail.has(k):
			var t = _tex(detail[k])
			if t:
				m.set_shader_parameter("detail_tex", t)
				m.set_shader_parameter("has_detail", true)
		mats[k] = m
	var terrain = _shader_mat("res://shaders/terrain.gdshader")
	if ResourceLoader.exists(MASK):
		terrain.set_shader_parameter("mask", load(MASK))
	var b = data.bounds
	terrain.set_shader_parameter("bounds", Vector4(b.position.x, b.position.y, b.size.x, b.size.y))
	terrain.set_shader_parameter("water_y", data.water_y)
	var g = _tex("grass_diff")
	var s = _tex("sand_diff")
	var c = _tex("concrete_diff")
	if g and s and c:
		terrain.set_shader_parameter("grass_tex", g)
		terrain.set_shader_parameter("sand_tex", s)
		terrain.set_shader_parameter("concrete_tex", c)
		terrain.set_shader_parameter("has_textures", true)
	mats["terrain"] = terrain

func material_for(mat_name: String) -> Material:
	return mats.get(mat_name, null)

# ---------------------------------------------------------------------------- city meshes + collision
const COLLIDE := ["terrain", "road", "sidewalk", "curb", "facade", "roof", "roof_tile", "parapet", "trim", "awning", "rail", "pier", "pier_side", "pool_deck", "concrete_side"]
const NO_SHADOW := ["terrain", "road", "sidewalk", "mark_white", "mark_yellow", "pool_water", "pool_deck", "curb"]

func _load_city() -> void:
	chunk_root = Node3D.new()
	chunk_root.name = "City"
	add_child(chunk_root)
	if not ResourceLoader.exists(GLB):
		push_error("World GLB missing: run the editor once so Godot imports %s" % GLB)
		return
	var ps: PackedScene = load(GLB) as PackedScene
	if ps == null:
		push_error("Could not load %s" % GLB)
		return
	var inst = ps.instantiate()
	chunk_root.add_child(inst)
	var meshes: Array[Node] = inst.find_children("*", "MeshInstance3D", true, false)
	var done: int = 0
	for n: Node in meshes:
		var mi: MeshInstance3D = n as MeshInstance3D
		var mname = _material_key(mi)
		var m = material_for(mname)
		if m:
			mi.material_override = m
		if mname in NO_SHADOW:
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		if mname.begins_with("mark") or mname == "curb" or mname.begins_with("pool"):
			mi.visibility_range_end = 320.0
			mi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
			mi.visibility_range_end_margin = 30.0
		if mname in COLLIDE:
			mi.create_trimesh_collision()
			var body: StaticBody3D = mi.get_child(mi.get_child_count() - 1) as StaticBody3D
			if body:
				body.collision_layer = 1
				body.collision_mask = 0
				body.set_meta("surface", mname)
				if mname in ["facade", "roof", "roof_tile", "parapet", "trim", "awning", "rail"]:
					body.add_to_group("building")
				if mname in ["roof", "roof_tile"]:
					body.add_to_group("roof")
		done += 1
	# rooftop spots for collectibles / missions
	for bd: Dictionary in data.buildings:
		if float(bd["h"]) > 9.0 and int(bd["a"]) > 120 and _flat_roof(bd):
			var c: Array = bd["c"]
			rooftop_spots.append(Vector3(float(c[0]), float(bd["h"]) + 0.05, float(c[1])))

# flat roofs only: hip tile roofs and deco crowns have no room for rooftop props or collectibles
func _flat_roof(bd: Dictionary) -> bool:
	return float(bd.get("top", bd["h"])) - float(bd["h"]) < 1.3

func _material_key(mi: MeshInstance3D) -> String:
	# node names look like "facade_12_7"; the material resource name is the same key
	var nm: String = String(mi.name)
	var parts = nm.split("_")
	if parts.size() >= 3:
		var key = "_".join(parts.slice(0, parts.size() - 2))
		if mats.has(key):
			return key
	if mi.mesh and mi.mesh.get_surface_count() > 0:
		var sm = mi.mesh.surface_get_material(0)
		if sm and mats.has(sm.resource_name):
			return sm.resource_name
	return nm

# ---------------------------------------------------------------------------- sky, sun, day/night
func _make_environment() -> void:
	var we: WorldEnvironment = WorldEnvironment.new()
	env = Environment.new()
	var sky: Sky = Sky.new()
	sky_mat = ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color(0.22, 0.45, 0.85)
	sky_mat.sky_horizon_color = Color(0.72, 0.84, 0.95)
	sky_mat.ground_horizon_color = Color(0.72, 0.84, 0.95)
	sky_mat.ground_bottom_color = Color(0.2, 0.3, 0.38)
	sky_mat.sun_angle_max = 18.0
	sky_mat.sun_curve = 0.12
	sky.sky_material = sky_mat
	env.background_mode = Environment.BG_SKY
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_sky_contribution = 0.85
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_AGX
	env.tonemap_exposure = 1.0
	env.ssao_enabled = true
	env.ssao_radius = 1.2
	env.ssao_intensity = 1.6
	env.ssr_enabled = false
	env.glow_enabled = true
	env.glow_intensity = 0.6
	env.glow_bloom = 0.06
	env.glow_hdr_threshold = 1.1
	env.fog_enabled = true
	env.fog_light_color = Color(0.72, 0.82, 0.93)
	env.fog_density = 0.00045
	env.fog_aerial_perspective = 0.4
	env.fog_sky_affect = 0.25
	env.volumetric_fog_enabled = false
	env.adjustment_enabled = true
	env.adjustment_saturation = 1.08
	env.adjustment_contrast = 1.04
	we.environment = env
	add_child(we)
	sun = DirectionalLight3D.new()
	sun.name = "Sun"
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
	sun.directional_shadow_max_distance = 260.0
	sun.directional_shadow_blend_splits = true
	sun.shadow_bias = 0.04
	sun.shadow_normal_bias = 1.2
	sun.light_angular_distance = 0.6
	sun.light_energy = 1.4
	add_child(sun)
	moon = DirectionalLight3D.new()
	moon.name = "Moon"
	moon.light_color = Color(0.55, 0.65, 0.95)
	moon.light_energy = 0.0
	moon.shadow_enabled = false
	add_child(moon)
	update_time_of_day(Game.hours)

func update_time_of_day(h: float) -> void:
	# sun path for Miami (~25.8 N): rises in the east (+x), sets in the west, high at noon
	var t = (h - 6.5) / 13.0               # 0 sunrise, 1 sunset
	var elev = sin(clampf(t, -0.15, 1.15) * PI) * 70.0
	var azim: float = lerpf(100.0, 260.0, clampf(t, 0.0, 1.0))
	sun.rotation_degrees = Vector3(-elev, azim + 180.0, 0.0)
	var day: float = clampf(elev / 25.0, 0.0, 1.0)
	var dusk = clampf(1.0 - absf(elev - 6.0) / 14.0, 0.0, 1.0) * (1.0 if elev > -6.0 else 0.0)
	sun.light_energy = 1.55 * day + 0.25 * dusk
	sun.light_color = Color(1.0, 0.96, 0.9).lerp(Color(1.0, 0.55, 0.3), dusk * (1.0 - day * 0.6))
	sun.visible = elev > -4.0
	var n = Game.night_factor()
	moon.light_energy = 0.22 * n
	moon.rotation_degrees = Vector3(-50.0, 40.0, 0.0)
	sky_mat.sky_top_color = Color(0.22, 0.45, 0.85).lerp(Color(0.02, 0.03, 0.08), n).lerp(Color(0.35, 0.3, 0.55), dusk * 0.5)
	sky_mat.sky_horizon_color = Color(0.72, 0.84, 0.95).lerp(Color(0.06, 0.08, 0.15), n).lerp(Color(1.0, 0.55, 0.35), dusk * 0.7)
	sky_mat.ground_horizon_color = sky_mat.sky_horizon_color
	sky_mat.sky_energy_multiplier = lerpf(1.0, 0.25, n)
	env.ambient_light_energy = lerpf(1.0, 0.35, n)
	env.fog_light_color = sky_mat.sky_horizon_color
	env.glow_intensity = lerpf(0.5, 1.1, n)
	RenderingServer.global_shader_parameter_set("night", n)

# ---------------------------------------------------------------------------- ocean
func _height_texture() -> ImageTexture:
	var hd: Dictionary = data.raw.get("height", {})
	var w: int = int(hd.get("w", 2))
	var h: int = int(hd.get("h", 2))
	var arr: PackedFloat32Array = PackedFloat32Array(hd.get("data", []))
	if arr.size() != w * h:
		arr.resize(w * h)
	var img = Image.create_from_data(w, h, false, Image.FORMAT_RF, arr.to_byte_array())
	return ImageTexture.create_from_image(img)

func _make_ocean() -> void:
	var sh = _shader_mat("res://shaders/water.gdshader")
	var hd: Dictionary = data.raw.get("height", {})
	var res: float = float(hd.get("res", 8.0))
	var hb: Vector4 = Vector4(float(hd.get("minx", 0.0)), float(hd.get("minz", 0.0)), res * (float(hd.get("w", 2)) - 1.0), res * (float(hd.get("h", 2)) - 1.0))
	sh.set_shader_parameter("heightmap", _height_texture())
	sh.set_shader_parameter("hbounds", hb)
	sh.set_shader_parameter("water_y", data.water_y)
	mats["water"] = sh
	var pm: PlaneMesh = PlaneMesh.new()
	pm.size = Vector2(1200, 1200)
	pm.subdivide_width = 380
	pm.subdivide_depth = 380
	water = MeshInstance3D.new()
	water.name = "Ocean"
	water.mesh = pm
	water.material_override = sh
	water.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	water.position = Vector3(0, data.water_y, 0)
	water.extra_cull_margin = 4.0
	add_child(water)
	var far: PlaneMesh = PlaneMesh.new()
	far.size = Vector2(24000, 24000)
	far_water = MeshInstance3D.new()
	far_water.mesh = far
	var fm: StandardMaterial3D = StandardMaterial3D.new()
	fm.albedo_color = Color(0.03, 0.2, 0.34)
	fm.roughness = 0.08
	fm.metallic_specular = 0.7
	far_water.material_override = fm
	far_water.position = Vector3(0, data.water_y - 0.08, 0)
	far_water.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(far_water)

func follow_camera(cam_pos: Vector3) -> void:
	if water:
		var snap: float = 3.2
		water.global_position = Vector3(snappedf(cam_pos.x, snap), data.water_y, snappedf(cam_pos.z, snap))

# ---------------------------------------------------------------------------- vegetation
func _foliage(kind: int, a: Color, b: Color) -> ShaderMaterial:
	var m = _shader_mat("res://shaders/foliage.gdshader")
	m.set_shader_parameter("kind", kind)
	m.set_shader_parameter("leaf_a", a)
	m.set_shader_parameter("leaf_b", b)
	return m

## Instanced meshes, split into 160 m cells so frustum culling and visibility ranges work per area
## (one map-wide MultiMesh would be culled by its centre, making far vegetation vanish).
const MM_CELL := 160.0

func _multimesh(mesh: Mesh, xforms: Array, mat: Material, shadows: bool, vis_end: float) -> MultiMeshInstance3D:
	var cells: Dictionary = {}
	for xf: Transform3D in xforms:
		var key: Vector2i = Vector2i(floori(xf.origin.x / MM_CELL), floori(xf.origin.z / MM_CELL))
		if not cells.has(key):
			cells[key] = []
		(cells[key] as Array).append(xf)
	var last: MultiMeshInstance3D = null
	for key: Vector2i in cells:
		var list: Array = cells[key]
		var centre: Vector3 = Vector3((float(key.x) + 0.5) * MM_CELL, 0.0, (float(key.y) + 0.5) * MM_CELL)
		var mm: MultiMesh = MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.mesh = mesh
		mm.instance_count = list.size()
		for i in list.size():
			var xf: Transform3D = list[i]
			mm.set_instance_transform(i, Transform3D(xf.basis, xf.origin - centre))
		var mmi: MultiMeshInstance3D = MultiMeshInstance3D.new()
		mmi.multimesh = mm
		mmi.material_override = mat
		mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadows else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		if vis_end > 0.0:
			mmi.visibility_range_end = vis_end + MM_CELL * 0.7
			mmi.visibility_range_end_margin = 20.0
			mmi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
		add_child(mmi)
		mmi.position = centre
		last = mmi
	return last

func _make_vegetation() -> void:
	var trunk_mat = _foliage(2, Color(0.4, 0.33, 0.25), Color(0.5, 0.44, 0.35))
	var palm_leaf = _foliage(0, Color(0.16, 0.32, 0.08), Color(0.38, 0.5, 0.16))
	var royal_leaf = _foliage(0, Color(0.14, 0.3, 0.1), Color(0.3, 0.46, 0.14))
	var oak_leaf = _foliage(1, Color(0.14, 0.26, 0.08), Color(0.28, 0.4, 0.12))
	var royal_trunk_mat = _foliage(2, Color(0.62, 0.62, 0.6), Color(0.75, 0.75, 0.72))
	var coco_trunk = Vegetation.trunk(8.5, 0.2, 0.13, Vector3(1.4, 0, 0.3))
	var coco_crown = Vegetation.fronds(11, 4.2, 0.95, 0.75, 0.55, Vector3(1.4, 8.5, 0.3), 3)
	var royal_trunk = Vegetation.trunk(13.0, 0.32, 0.24, Vector3(0.1, 0, 0.05), 12, 16)
	var royal_crown = Vegetation.fronds(13, 4.8, 1.0, 0.55, 0.85, Vector3(0.1, 14.2, 0.05), 9)
	var oak_trunk = Vegetation.trunk(3.2, 0.24, 0.16, Vector3(0.2, 0, -0.1), 8, 6)
	var oak_canopy = Vegetation.canopy(3.2, Vector3(0.2, 4.6, -0.1), 5)
	var groups = {"coco": [], "royal": [], "oak": []}
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = 42
	var trunks_body: StaticBody3D = StaticBody3D.new()
	trunks_body.name = "TreeTrunks"
	trunks_body.collision_layer = 1
	add_child(trunks_body)
	for t: Array in data.trees:
		var x: float = float(t[0])
		var z: float = float(t[1])
		var kind: String = String(t[2])
		var s: float = float(t[3])
		var y = data.terrain_height(x, z)
		if y < data.water_y - 0.2:
			continue
		var base_y = maxf(y, 0.0) if y > -0.05 else y
		var xf: Transform3D = Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s, s)), Vector3(x, base_y, z))
		groups.get(kind, groups["oak"]).append(xf)
		var cs: CollisionShape3D = CollisionShape3D.new()
		var cyl: CylinderShape3D = CylinderShape3D.new()
		cyl.radius = 0.28 * s
		cyl.height = 3.0
		cs.shape = cyl
		cs.position = Vector3(x, base_y + 1.5, z)
		trunks_body.add_child(cs)
	_multimesh(coco_trunk, groups["coco"], trunk_mat, true, 650.0)
	_multimesh(coco_crown, groups["coco"], palm_leaf, true, 650.0)
	_multimesh(Vegetation.coconuts(Vector3(1.4, 8.5, 0.3)), groups["coco"], trunk_mat, false, 120.0)
	_multimesh(royal_trunk, groups["royal"], royal_trunk_mat, true, 800.0)
	_multimesh(royal_crown, groups["royal"], royal_leaf, true, 800.0)
	_multimesh(oak_trunk, groups["oak"], trunk_mat, true, 500.0)
	_multimesh(oak_canopy, groups["oak"], oak_leaf, true, 500.0)
	_make_shrubs()

## South Florida ground cover: sea oats on the dunes, sea grape at the beach edge, bougainvillea
## spilling over Mediterranean walls, red mangroves on the bay, saw palmettos in the parks.
func _make_shrubs() -> void:
	if data.shrubs.is_empty():
		return
	var oats_mat: ShaderMaterial = _foliage(3, Color(0.42, 0.5, 0.24), Color(0.62, 0.62, 0.36))
	var grape_mat: ShaderMaterial = _foliage(1, Color(0.2, 0.36, 0.12), Color(0.45, 0.52, 0.2))
	var bougain_mat: ShaderMaterial = _foliage(4, Color(0.14, 0.3, 0.1), Color(0.26, 0.42, 0.14))
	bougain_mat.set_shader_parameter("flower", Color(0.86, 0.12, 0.52))
	var mangrove_mat: ShaderMaterial = _foliage(1, Color(0.08, 0.2, 0.07), Color(0.18, 0.3, 0.1))
	var root_mat: ShaderMaterial = _foliage(2, Color(0.3, 0.25, 0.2), Color(0.4, 0.33, 0.25))
	var palmetto_mat: ShaderMaterial = _foliage(5, Color(0.2, 0.34, 0.16), Color(0.36, 0.46, 0.22))
	var meshes: Array = [
		Vegetation.blades(10, 1.05, 0.035, 3),
		Vegetation.canopy(0.95, Vector3(0, 0.75, 0), 11),
		Vegetation.canopy(0.8, Vector3(0, 0.95, 0), 5),
		Vegetation.canopy(1.7, Vector3(0, 2.7, 0), 8),
		Vegetation.fronds(11, 0.95, 0.62, 0.15, 0.7, Vector3(0, 0.3, 0), 21),
	]
	var mats: Array = [oats_mat, grape_mat, bougain_mat, mangrove_mat, palmetto_mat]
	var xfs: Array = [[], [], [], [], []]
	for sh: Array in data.shrubs:
		var k: int = int(sh[2])
		if k < 0 or k > 4:
			continue
		var x: float = float(sh[0])
		var z: float = float(sh[1])
		var sc: float = float(sh[3])
		var y: float = data.terrain_height(x, z)
		if k == 3:
			y = maxf(y, data.water_y + 0.1)
		var b: Basis = Basis(Vector3.UP, float(sh[4])).scaled(Vector3(sc, sc * (1.25 if k == 2 else 1.0), sc))
		(xfs[k] as Array).append(Transform3D(b, Vector3(x, y, z)))
	var ranges: Array = [140.0, 220.0, 200.0, 420.0, 200.0]
	for k in 5:
		_multimesh(meshes[k], xfs[k], mats[k], k != 0, ranges[k])
	_multimesh(Vegetation.mangrove_roots(4), xfs[3], root_mat, true, 260.0)

# ---------------------------------------------------------------------------- street lamps (pooled lights)
func _make_lamps() -> void:
	var pole: CylinderMesh = CylinderMesh.new()
	pole.top_radius = 0.07
	pole.bottom_radius = 0.1
	pole.height = 7.0
	var arm: BoxMesh = BoxMesh.new()
	arm.size = Vector3(0.08, 0.08, 1.6)
	var head: BoxMesh = BoxMesh.new()
	head.size = Vector3(0.32, 0.16, 0.62)
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	st.append_from(pole, 0, Transform3D(Basis(), Vector3(0, 3.5, 0)))
	st.append_from(arm, 0, Transform3D(Basis(), Vector3(0, 6.95, -0.75)))
	var pole_mesh = st.commit()
	var pole_mat: StandardMaterial3D = StandardMaterial3D.new()
	pole_mat.albedo_color = Color(0.2, 0.22, 0.24)
	pole_mat.metallic = 0.6
	pole_mat.roughness = 0.45
	lamp_head_mat = StandardMaterial3D.new()
	lamp_head_mat.albedo_color = Color(0.95, 0.92, 0.85)
	lamp_head_mat.emission_enabled = true
	lamp_head_mat.emission = Color(1.0, 0.82, 0.55)
	lamp_head_mat.emission_energy_multiplier = 0.0
	var poles: Array = []
	var heads: Array = []
	var body: StaticBody3D = StaticBody3D.new()
	body.name = "LampPoles"
	add_child(body)
	for l: Array in data.lamps:
		var p: Vector3 = Vector3(float(l[0]), data.walk_y, float(l[1]))
		var yaw: float = float(l[2])
		var b: Basis = Basis(Vector3.UP, yaw)
		poles.append(Transform3D(b, p))
		heads.append(Transform3D(b, p + b * Vector3(0, 6.85, -1.5)))
		lamp_positions.append(p + b * Vector3(0, 6.6, -1.5))
		var cs: CollisionShape3D = CollisionShape3D.new()
		var cyl: CylinderShape3D = CylinderShape3D.new()
		cyl.radius = 0.12
		cyl.height = 7.0
		cs.shape = cyl
		cs.position = p + Vector3(0, 3.5, 0)
		body.add_child(cs)
	_multimesh(pole_mesh, poles, pole_mat, true, 400.0)
	_multimesh(head, heads, lamp_head_mat, false, 600.0)
	for i in 14:
		var ol: OmniLight3D = OmniLight3D.new()
		ol.light_color = Color(1.0, 0.8, 0.55)
		ol.light_energy = 2.4
		ol.omni_range = 16.0
		ol.omni_attenuation = 1.4
		ol.shadow_enabled = i < 3
		ol.visible = false
		add_child(ol)
		lamp_lights.append(ol)

func _update_lamps(center: Vector3) -> void:
	var n = Game.night_factor()
	lamp_head_mat.emission_energy_multiplier = 6.0 * n
	if n < 0.05:
		for ol in lamp_lights:
			ol.visible = false
		return
	# pick nearest lamps to the camera
	var best: Array = []
	for i in lamp_positions.size():
		var d = lamp_positions[i].distance_squared_to(center)
		if d < 120.0 * 120.0:
			best.append([d, i])
	best.sort_custom(func(a: Array, b: Array) -> bool: return a[0] < b[0])
	for k in lamp_lights.size():
		var ol = lamp_lights[k]
		if k < best.size():
			ol.visible = true
			ol.global_position = lamp_positions[best[k][1]]
			ol.light_energy = 2.6 * n
		else:
			ol.visible = false

# ---------------------------------------------------------------------------- traffic signals
func _make_signals() -> void:
	for state in ["red", "amber", "green"]:
		for on in [true, false]:
			var m: StandardMaterial3D = StandardMaterial3D.new()
			var c: Color = {"red": Color(1, 0.1, 0.05), "amber": Color(1, 0.6, 0.0), "green": Color(0.1, 1, 0.35)}[state]
			m.albedo_color = c * (1.0 if on else 0.18)
			if on:
				m.emission_enabled = true
				m.emission = c
				m.emission_energy_multiplier = 4.0
			signal_mats["%s_%s" % [state, "on" if on else "off"]] = m
	var pole_mat: StandardMaterial3D = StandardMaterial3D.new()
	pole_mat.albedo_color = Color(0.14, 0.15, 0.16)
	var box_mat: StandardMaterial3D = StandardMaterial3D.new()
	box_mat.albedo_color = Color(0.1, 0.1, 0.1)
	var lens: SphereMesh = SphereMesh.new()
	lens.radius = 0.11
	lens.height = 0.22
	lens.radial_segments = 8
	lens.rings = 4
	for s: Array in data.signals:
		var c: Vector3 = Vector3(float(s[0]), 0.0, float(s[1]))
		var node: Node3D = Node3D.new()
		node.position = c
		add_child(node)
		var heads: Array = []
		for k in 2:
			var ang = k * PI * 0.5 + 0.6
			var off = Vector3(cos(ang), 0, sin(ang)) * 7.0
			var pole: MeshInstance3D = MeshInstance3D.new()
			var cm: CylinderMesh = CylinderMesh.new()
			cm.top_radius = 0.08
			cm.bottom_radius = 0.1
			cm.height = 5.5
			pole.mesh = cm
			pole.material_override = pole_mat
			pole.position = off + Vector3(0, 2.75, 0)
			pole.visibility_range_end = 250.0
			node.add_child(pole)
			var housing: MeshInstance3D = MeshInstance3D.new()
			var bm: BoxMesh = BoxMesh.new()
			bm.size = Vector3(0.36, 1.0, 0.3)
			housing.mesh = bm
			housing.material_override = box_mat
			housing.position = off + Vector3(0, 5.2, 0)
			housing.visibility_range_end = 250.0
			node.add_child(housing)
			var lamps = {}
			for j in 3:
				var li: MeshInstance3D = MeshInstance3D.new()
				li.mesh = lens
				li.position = off + Vector3(0, 5.5 - j * 0.3, 0.16)
				li.visibility_range_end = 250.0
				node.add_child(li)
				lamps[["red", "amber", "green"][j]] = li
			heads.append(lamps)
		signal_nodes.append({"pos": Vector2(c.x, c.z), "heads": heads, "offset": randf() * 30.0})
	_update_signals()

## Signal phase for an intersection: 0 = axis A green, 1 = axis A amber, 2 = axis B green, 3 = axis B amber.
func signal_phase(i: int) -> int:
	var t: float = fmod(Time.get_ticks_msec() / 1000.0 + float(signal_nodes[i]["offset"]), 30.0)
	if t < 12.0: return 0
	if t < 15.0: return 1
	if t < 27.0: return 2
	return 3

func signal_index_near(p: Vector2, radius: float = 24.0) -> int:
	for i in signal_nodes.size():
		if (signal_nodes[i]["pos"] as Vector2).distance_to(p) < radius:
			return i
	return -1

func _update_signals() -> void:
	for i in signal_nodes.size():
		var ph = signal_phase(i)
		var heads: Array = signal_nodes[i]["heads"]
		for k in heads.size():
			var mine = "green" if (ph == 0 and k == 0) or (ph == 2 and k == 1) else ("amber" if (ph == 1 and k == 0) or (ph == 3 and k == 1) else "red")
			for col: String in heads[k]:
				(heads[k][col] as MeshInstance3D).material_override = signal_mats["%s_%s" % [col, "on" if col == mine else "off"]]

# ---------------------------------------------------------------------------- beach + street furniture
func _make_beach_props() -> void:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = 11
	# benches (OSM) + trash cans near lamps
	var bench: BoxMesh = BoxMesh.new()
	bench.size = Vector3(1.8, 0.45, 0.5)
	var bench_mat: StandardMaterial3D = StandardMaterial3D.new()
	bench_mat.albedo_color = Color(0.35, 0.24, 0.16)
	var benches: Array = []
	for p: Dictionary in data.pois:
		if String(p.get("k", "")) == "bench":
			benches.append(Transform3D(Basis(Vector3.UP, rng.randf() * TAU), Vector3(float(p["x"]), data.walk_y + 0.22, float(p["z"]))))
	_multimesh(bench, benches, bench_mat, true, 200.0)
	# umbrellas, loungers and lifeguard towers on the sand
	var umb: CylinderMesh = CylinderMesh.new()
	umb.top_radius = 0.02
	umb.bottom_radius = 1.25
	umb.height = 0.45
	umb.radial_segments = 10
	var umb_xf: Array = []
	var umb_cols = [Color(1, 0.36, 0.5), Color(0.25, 0.75, 0.95), Color(1, 0.86, 0.3), Color(0.98, 0.98, 0.95)]
	var lounger: BoxMesh = BoxMesh.new()
	lounger.size = Vector3(0.65, 0.25, 1.9)
	var lounge_xf: Array = []
	var towers: Array = []
	var sand_spots: int = 0
	var minx = data.bounds.position.x
	var maxx = data.bounds.end.x
	var minz = data.bounds.position.y
	var maxz = data.bounds.end.y
	for zz in range(int(minz), int(maxz), 9):
		for xx in range(500, int(maxx), 7):
			var h = data.terrain_height(xx, zz)
			if h < -0.5 or h > -0.12:
				continue
			if rng.randf() > 0.08:
				continue
			sand_spots += 1
			var p: Vector3 = Vector3(xx + rng.randf_range(-2, 2), h, zz + rng.randf_range(-2, 2))
			umb_xf.append(Transform3D(Basis(), p + Vector3(0, 2.1, 0)))
			lounge_xf.append(Transform3D(Basis(Vector3.UP, rng.randf_range(-0.3, 0.3)), p + Vector3(0.9, 0.18, 0)))
			lounge_xf.append(Transform3D(Basis(Vector3.UP, rng.randf_range(-0.3, 0.3)), p + Vector3(-0.9, 0.18, 0)))
		# a lifeguard tower every ~180 m of beach
		if int(zz) % 180 < 9:
			for xx2 in range(600, int(maxx), 4):
				var h2 = data.terrain_height(xx2, zz)
				if h2 < -0.35 and h2 > -0.5:
					towers.append(Vector3(xx2 - 10, data.terrain_height(xx2 - 10, zz), zz))
					break
	for k in umb_cols.size():
		var sub: Array = []
		for i in range(k, umb_xf.size(), umb_cols.size()):
			sub.append(umb_xf[i])
		var m: StandardMaterial3D = StandardMaterial3D.new()
		m.albedo_color = umb_cols[k]
		m.roughness = 0.8
		_multimesh(umb, sub, m, true, 400.0)
	var pole_m: StandardMaterial3D = StandardMaterial3D.new()
	pole_m.albedo_color = Color(0.9, 0.9, 0.88)
	var upole: CylinderMesh = CylinderMesh.new()
	upole.top_radius = 0.025
	upole.bottom_radius = 0.025
	upole.height = 2.1
	var pole_xf: Array = []
	for xf: Transform3D in umb_xf:
		pole_xf.append(xf.translated(Vector3(0, -1.05, 0)))
	_multimesh(upole, pole_xf, pole_m, false, 250.0)
	var lm: StandardMaterial3D = StandardMaterial3D.new()
	lm.albedo_color = Color(0.95, 0.95, 0.92)
	_multimesh(lounger, lounge_xf, lm, true, 250.0)
	for tp: Vector3 in towers:
		_lifeguard_tower(tp, rng)

func _lifeguard_tower(p: Vector3, rng: RandomNumberGenerator) -> void:
	# South Beach-style lifeguard stand: stilts, a candy-coloured hut and a ramp
	var root: StaticBody3D = StaticBody3D.new()
	root.position = p
	root.rotation.y = PI * 0.5
	add_child(root)
	var cols = [Color(1, 0.45, 0.6), Color(0.35, 0.85, 0.85), Color(1, 0.85, 0.3), Color(0.6, 0.5, 1)]
	var hut_m: StandardMaterial3D = StandardMaterial3D.new()
	hut_m.albedo_color = cols[rng.randi() % cols.size()]
	var wood: StandardMaterial3D = StandardMaterial3D.new()
	wood.albedo_color = Color(0.85, 0.85, 0.82)
	for sx in [-1, 1]:
		for sz in [-1, 1]:
			var leg: MeshInstance3D = MeshInstance3D.new()
			var lm: BoxMesh = BoxMesh.new()
			lm.size = Vector3(0.15, 2.2, 0.15)
			leg.mesh = lm
			leg.material_override = wood
			leg.position = Vector3(sx * 1.1, 1.1, sz * 1.1)
			root.add_child(leg)
	var hut: MeshInstance3D = MeshInstance3D.new()
	var hm: BoxMesh = BoxMesh.new()
	hm.size = Vector3(2.6, 2.0, 2.6)
	hut.mesh = hm
	hut.material_override = hut_m
	hut.position = Vector3(0, 3.2, 0)
	root.add_child(hut)
	var roof: MeshInstance3D = MeshInstance3D.new()
	var rm: PrismMesh = PrismMesh.new()
	rm.size = Vector3(3.0, 0.8, 3.0)
	roof.mesh = rm
	roof.material_override = wood
	roof.position = Vector3(0, 4.6, 0)
	root.add_child(roof)
	var deck: CollisionShape3D = CollisionShape3D.new()
	var bs: BoxShape3D = BoxShape3D.new()
	bs.size = Vector3(2.8, 2.2, 2.8)
	deck.shape = bs
	deck.position = Vector3(0, 3.2, 0)
	root.add_child(deck)
	var legs_shape: CollisionShape3D = CollisionShape3D.new()
	var ls: BoxShape3D = BoxShape3D.new()
	ls.size = Vector3(2.4, 2.2, 2.4)
	legs_shape.shape = ls
	legs_shape.position = Vector3(0, 1.1, 0)
	root.add_child(legs_shape)

# ---------------------------------------------------------------------------- rooftop clutter (AC units, tanks)
func _make_rooftop_props() -> void:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = 5
	var ac: BoxMesh = BoxMesh.new()
	ac.size = Vector3(1.2, 0.9, 1.0)
	var tank: CylinderMesh = CylinderMesh.new()
	tank.top_radius = 1.0
	tank.bottom_radius = 1.0
	tank.height = 1.8
	var ac_xf: Array = []
	var tank_xf: Array = []
	var body: StaticBody3D = StaticBody3D.new()
	body.name = "RooftopProps"
	add_child(body)
	for bd: Dictionary in data.buildings:
		var a: int = int(bd["a"])
		if a < 150 or not _flat_roof(bd):
			continue
		var bb: Array = bd["bb"]
		var h: float = float(bd["h"])
		var w = float(bb[2]) - float(bb[0])
		var d = float(bb[3]) - float(bb[1])
		var n: int = clampi(a / 300, 1, 6)
		for i in n:
			var x: float = lerpf(float(bb[0]), float(bb[2]), rng.randf_range(0.3, 0.7))
			var z: float = lerpf(float(bb[1]), float(bb[3]), rng.randf_range(0.3, 0.7))
			var fp: Variant = bd.get("fp")
			if fp != null:
				var poly: PackedVector2Array = PackedVector2Array()
				for q: Array in fp:
					poly.append(Vector2(float(q[0]), float(q[1])))
				if not Geometry2D.is_point_in_polygon(Vector2(x, z), poly):
					continue
			var p: Vector3 = Vector3(x, h, z)
			var cs: CollisionShape3D = CollisionShape3D.new()
			if rng.randf() < 0.82 or w < 10 or d < 10:
				ac_xf.append(Transform3D(Basis(Vector3.UP, rng.randf() * TAU), p + Vector3(0, 0.45, 0)))
				var bs: BoxShape3D = BoxShape3D.new()
				bs.size = Vector3(1.2, 0.9, 1.2)
				cs.shape = bs
				cs.position = p + Vector3(0, 0.45, 0)
			else:
				tank_xf.append(Transform3D(Basis(), p + Vector3(0, 1.4, 0)))
				var cyl: CylinderShape3D = CylinderShape3D.new()
				cyl.radius = 1.0
				cyl.height = 2.8
				cs.shape = cyl
				cs.position = p + Vector3(0, 1.4, 0)
			body.add_child(cs)
	var acm: StandardMaterial3D = StandardMaterial3D.new()
	acm.albedo_color = Color(0.78, 0.78, 0.76)
	acm.metallic = 0.4
	acm.roughness = 0.5
	_multimesh(ac, ac_xf, acm, true, 260.0)
	var tm: StandardMaterial3D = StandardMaterial3D.new()
	tm.albedo_color = Color(0.55, 0.42, 0.3)
	_multimesh(tank, tank_xf, tm, true, 300.0)

# ---------------------------------------------------------------------------- neon hotel and shop signs
const NEON_COLORS := [Color(1.0, 0.2, 0.62), Color(0.2, 0.95, 0.95), Color(0.65, 0.3, 1.0), Color(1.0, 0.55, 0.15), Color(0.3, 1.0, 0.45), Color(1.0, 0.95, 0.4)]
var neon_signs: Array[Label3D] = []
var _neon_night: float = -1.0

func _make_neon_signs() -> void:
	var root: Node3D = Node3D.new()
	root.name = "NeonSigns"
	add_child(root)
	for bd: Dictionary in data.buildings:
		if not bd.has("sign") or String(bd.get("n", "")) == "":
			continue
		var sg: Dictionary = bd["sign"]
		var vertical: bool = bool(sg.get("vertical", false))
		var text: String = String(bd["n"]).to_upper()
		if vertical:
			# hotel pylons spell the name top to bottom, like the real Ocean Drive signs
			var word: String = text.split(" ")[0]
			var max_letters: int = maxi(3, int(float(sg["len"]) / 1.05))
			word = word.substr(0, max_letters)
			var stacked: PackedStringArray = PackedStringArray()
			for ch in word:
				stacked.append(ch)
			text = "\n".join(stacked)
		var col: Color = NEON_COLORS[int(bd.get("neon", 0)) % NEON_COLORS.size()]
		var pos: Vector3 = Vector3(float(sg["x"]), float(sg["y"]), float(sg["z"]))
		var yaw: float = float(sg["yaw"])
		if vertical:
			# letters on both flanks of the fin, readable from up and down the street
			var n_out: Vector3 = Vector3(sin(yaw), 0.0, cos(yaw))
			var e_side: Vector3 = Vector3(cos(yaw), 0.0, -sin(yaw))
			var fin_c: Vector3 = pos - n_out * 0.5
			root.add_child(_neon_label(text, fin_c + e_side * 0.34, yaw + PI * 0.5, true, col))
			root.add_child(_neon_label(text, fin_c - e_side * 0.34, yaw - PI * 0.5, true, col))
		else:
			pos.y = minf(pos.y, 3.85)      # on the sign band above the awnings
			root.add_child(_neon_label(text, pos, yaw, false, col))

func _neon_label(text: String, pos: Vector3, yaw: float, vertical: bool, col: Color) -> Label3D:
	var lb: Label3D = Label3D.new()
	lb.text = text
	lb.font_size = 96 if vertical else 64
	lb.pixel_size = 0.0075 if vertical else 0.006
	lb.outline_size = 18
	lb.line_spacing = -22.0 if vertical else 0.0
	lb.double_sided = false
	lb.shaded = false
	lb.alpha_cut = Label3D.ALPHA_CUT_DISABLED
	lb.set_meta("neon", col)
	lb.modulate = col
	lb.outline_modulate = Color(col.r * 0.35, col.g * 0.35, col.b * 0.35, 0.9)
	lb.position = pos
	lb.rotation = Vector3(0.0, yaw, 0.0)
	lb.visibility_range_end = 340.0
	lb.visibility_range_end_margin = 40.0
	lb.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
	lb.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	neon_signs.append(lb)
	return lb

func _update_neon(n: float) -> void:
	if absf(n - _neon_night) < 0.02:
		return
	_neon_night = n
	# by day the tubes read as painted letters; at night they push past 1.0 so the glow pass blooms them
	var boost: float = lerpf(0.75, 3.2, n)
	for lb: Label3D in neon_signs:
		var c: Color = lb.get_meta("neon")
		lb.modulate = Color(c.r * boost, c.g * boost, c.b * boost, 1.0)
		# a few tubes flicker like old transformers
		if hash(lb.get_instance_id()) % 17 == 0 and n > 0.5:
			lb.modulate.a = 0.85

# ---------------------------------------------------------------------------- invisible edges of the map
func _make_bounds() -> void:
	var b = data.bounds
	var body: StaticBody3D = StaticBody3D.new()
	body.name = "MapEdge"
	add_child(body)
	var walls = [
		[Vector3(b.position.x + b.size.x * 0.5, 50, b.position.y + 150), Vector3(b.size.x, 120, 2)],
		[Vector3(b.position.x + b.size.x * 0.5, 50, b.end.y - 150), Vector3(b.size.x, 120, 2)],
		[Vector3(b.position.x + 150, 50, b.position.y + b.size.y * 0.5), Vector3(2, 120, b.size.y)],
		[Vector3(b.end.x - 100, 50, b.position.y + b.size.y * 0.5), Vector3(2, 120, b.size.y)],
	]
	for w: Array in walls:
		var cs: CollisionShape3D = CollisionShape3D.new()
		var bs: BoxShape3D = BoxShape3D.new()
		bs.size = w[1]
		cs.shape = bs
		cs.position = w[0]
		body.add_child(cs)

# ---------------------------------------------------------------------------- per frame
func tick(delta: float, cam_pos: Vector3) -> void:
	follow_camera(cam_pos)
	_lamp_timer -= delta
	if _lamp_timer <= 0.0:
		_lamp_timer = 0.5
		update_time_of_day(Game.hours)
		_update_lamps(cam_pos)
		_update_neon(Game.night_factor())
	_signal_timer -= delta
	if _signal_timer <= 0.0:
		_signal_timer = 0.5
		_update_signals()
