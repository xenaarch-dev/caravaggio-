class_name Stunts
extends Node3D
## Stunt jumps: striped ramps in the alleys and service roads of South Beach. Any big air in a car pays
## (distance, height, flips); launching off a ramp counts as a unique stunt jump with a slow-motion arc.

const MAX_RAMPS := 10
var data: WorldData
var player: Player
var ramps: Array = []            # [{pos: Vector3, dir: Vector3, id: int}]
var _air: bool = false
var _air_t: float = 0.0
var _start: Vector3
var _peak: float = 0.0
var _spin: float = 0.0
var _ramp_id: int = -1
var _slowmo: bool = false
var _ramp_mat: StandardMaterial3D

func setup(d: WorldData, p: Player) -> void:
	data = d
	player = p
	name = "Stunts"
	_ramp_mat = StandardMaterial3D.new()
	_ramp_mat.albedo_texture = _stripes()
	_ramp_mat.roughness = 0.7
	_ramp_mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	_place_ramps()

func _place_ramps() -> void:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = 808
	var cands: Array = []
	for i in data.edges.size():
		var e: Dictionary = data.edges[i]
		if int(e.get("tr", 1)) != 0 or float(e["len"]) < 55.0:
			continue
		var poly: PackedVector2Array = e["poly"]
		if poly.size() < 2:
			continue
		# straight enough: end-to-end distance close to the path length
		if poly[0].distance_to(poly[poly.size() - 1]) < float(e["len"]) * 0.95:
			continue
		cands.append(i)
	cands.shuffle()
	for i: int in cands:
		if ramps.size() >= MAX_RAMPS:
			break
		var e2: Dictionary = data.edges[i]
		var poly2: PackedVector2Array = e2["poly"]
		var a: Vector2 = poly2[0]
		var b: Vector2 = poly2[poly2.size() - 1]
		var at: Vector2 = a.lerp(b, 0.35)
		var too_close: bool = false
		for r: Dictionary in ramps:
			if Vector2((r["pos"] as Vector3).x, (r["pos"] as Vector3).z).distance_to(at) < 260.0:
				too_close = true
				break
		if too_close:
			continue
		var dir2: Vector2 = (b - a).normalized()
		var pos: Vector3 = Vector3(at.x, data.road_y, at.y)
		var dir: Vector3 = Vector3(dir2.x, 0.0, dir2.y)
		_build_ramp(pos, dir, 1.4 + rng.randf() * 0.6)
		ramps.append({"pos": pos, "dir": dir, "id": ramps.size()})

func _build_ramp(pos: Vector3, dir: Vector3, h: float) -> void:
	var L: float = 6.5
	var W: float = 3.4
	var pts: PackedVector3Array = PackedVector3Array([
		Vector3(-W * 0.5, 0, L * 0.5), Vector3(W * 0.5, 0, L * 0.5), Vector3(-W * 0.5, 0, -L * 0.5), Vector3(W * 0.5, 0, -L * 0.5),
		Vector3(-W * 0.5, h, -L * 0.5), Vector3(W * 0.5, h, -L * 0.5)])
	var body: StaticBody3D = StaticBody3D.new()
	body.collision_layer = 1
	var cs: CollisionShape3D = CollisionShape3D.new()
	var shp: ConvexPolygonShape3D = ConvexPolygonShape3D.new()
	shp.points = pts
	cs.shape = shp
	body.add_child(cs)
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	# sloped face, back face, two side triangles (ramp rises toward local -Z)
	_quad(st, pts[0], pts[1], pts[5], pts[4], Vector2(W, L))
	_quad(st, pts[4], pts[5], pts[3], pts[2], Vector2(W, h))
	_tri(st, pts[0], pts[4], pts[2])
	_tri(st, pts[1], pts[3], pts[5])
	st.generate_normals()
	var mi: MeshInstance3D = MeshInstance3D.new()
	mi.mesh = st.commit()
	mi.material_override = _ramp_mat
	body.add_child(mi)
	add_child(body)
	body.global_transform = Transform3D(Basis.looking_at(dir, Vector3.UP), pos)
	body.set_meta("surface", "road")
	body.add_to_group("map_blip")
	body.set_meta("blip_color", Color(0.95, 0.75, 0.1))

func _quad(st: SurfaceTool, a: Vector3, b: Vector3, c: Vector3, d: Vector3, uvs: Vector2) -> void:
	st.set_uv(Vector2(0, 0)); st.add_vertex(a)
	st.set_uv(Vector2(uvs.x, 0)); st.add_vertex(b)
	st.set_uv(Vector2(uvs.x, uvs.y)); st.add_vertex(c)
	st.set_uv(Vector2(0, 0)); st.add_vertex(a)
	st.set_uv(Vector2(uvs.x, uvs.y)); st.add_vertex(c)
	st.set_uv(Vector2(0, uvs.y)); st.add_vertex(d)

func _tri(st: SurfaceTool, a: Vector3, b: Vector3, c: Vector3) -> void:
	st.set_uv(Vector2(0, 0)); st.add_vertex(a)
	st.set_uv(Vector2(1, 0)); st.add_vertex(b)
	st.set_uv(Vector2(0, 1)); st.add_vertex(c)

func _stripes() -> ImageTexture:
	var img: Image = Image.create(16, 16, true, Image.FORMAT_RGB8)
	for y in 16:
		for x in 16:
			img.set_pixel(x, y, Color(0.95, 0.75, 0.1) if ((x + y) / 4) % 2 == 0 else Color(0.08, 0.08, 0.08))
	img.generate_mipmaps()
	return ImageTexture.create_from_image(img)

func _physics_process(delta: float) -> void:
	if player == null or player.state != Player.State.VEHICLE:
		_end_slowmo()
		_air = false
		return
	var car: Car = player.vehicle as Car
	if car == null:
		return
	var airborne: bool = true
	for w: Dictionary in car.wheels:
		if bool(w["contact"]):
			airborne = false
			break
	var real_dt: float = delta / maxf(Engine.time_scale, 0.01)
	if airborne and not _air:
		_air = true
		_air_t = 0.0
		_start = car.global_position
		_peak = car.global_position.y
		_spin = 0.0
		_ramp_id = _near_ramp(car.global_position)
		if _ramp_id >= 0 and car.linear_velocity.length() > 14.0 and not Game.qa_mode:
			_slowmo = true
			Engine.time_scale = 0.4
	elif airborne:
		_air_t += real_dt
		_peak = maxf(_peak, car.global_position.y)
		_spin += car.angular_velocity.length() * delta
	elif _air:
		_air = false
		_end_slowmo()
		var dist: float = Vector2(car.global_position.x - _start.x, car.global_position.z - _start.z).length()
		var height: float = _peak - _start.y
		if _air_t > 0.9 and dist > 18.0:
			_award(dist, height, car)

func _near_ramp(p: Vector3) -> int:
	for r: Dictionary in ramps:
		if (r["pos"] as Vector3).distance_to(p) < 9.0:
			return int(r["id"])
	return -1

func _end_slowmo() -> void:
	if _slowmo:
		_slowmo = false
		Engine.time_scale = 1.0

func _award(dist: float, height: float, car: Car) -> void:
	var flips: int = int(_spin / TAU)
	var upright: bool = car.global_transform.basis.y.y > 0.5
	if not upright:
		Game.notify("Stunt failed: you didn't stick the landing.", "info")
		return
	var cash: int = int(dist * 3.0 + height * 25.0 + flips * 150)
	var title: String = "STUNT  %d m, %.1f m high" % [int(dist), height]
	if flips > 0:
		title += ", %d flip%s" % [flips, "s" if flips > 1 else ""]
	var done: Dictionary = Game.flags.get("stunts_done", {})
	if _ramp_id >= 0 and not done.has(str(_ramp_id)):
		done[str(_ramp_id)] = true
		Game.flags["stunts_done"] = done
		Game.stat_set_max("stunt_jumps", float(done.size()))
		title = "UNIQUE STUNT JUMP %d/%d   " % [done.size(), ramps.size()] + title
		cash += 500
		Game.add_rep(25, "Unique stunt jump")
	else:
		Game.add_rep(5 + flips * 5, "")
	Game.add_cash(cash, "Stunt bonus")
	Game.notify(title, "achievement")
	Audio.play_ui("achievement")
