class_name WorldData
extends RefCounted
## Loads data/world.json (built from OpenStreetMap by tools/build_world.py) and answers spatial queries:
## ground height, road graph, sidewalk paths, buildings, POIs and an A* route planner.

var raw: Dictionary
var buildings: Array = []
var pois: Array = []
var nodes: PackedVector2Array = PackedVector2Array()
var edges: Array = []
var node_edges: Array = []          # node index -> Array of edge indices
var trees: Array = []
var lamps: Array = []
var signals: Array = []
var crosswalks: Array = []
var spawns: Dictionary = {}
var parks: Array = []
var shrubs: Array = []              # [x, z, kind, scale, yaw] from tools/build_shrubs.py
var bounds: Rect2
var water_y: float = -0.6
var walk_y: float = 0.16
var road_y: float = 0.03
var _h: PackedFloat32Array
var _hw: int = 0
var _hh: int = 0
var _hres: float = 8.0
var _hminx: float = 0.0
var _hminz: float = 0.0
var _bgrid: Dictionary = {}         # cell -> Array of building indices (40 m cells)
const BCELL := 40.0

func load_file(path: String) -> bool:
	var f = FileAccess.open(path, FileAccess.READ)
	if f == null:
		push_error("WorldData: cannot open %s" % path)
		return false
	var d: Variant = JSON.parse_string(f.get_as_text())
	if not (d is Dictionary):
		push_error("WorldData: bad json")
		return false
	raw = d
	buildings = raw.get("buildings", [])
	pois = raw.get("pois", [])
	edges = raw.get("edges", [])
	trees = raw.get("trees", [])
	shrubs = raw.get("shrubs", [])
	lamps = raw.get("lamps", [])
	signals = raw.get("signals", [])
	crosswalks = raw.get("crosswalks", [])
	spawns = raw.get("spawns", {})
	parks = raw.get("parks", [])
	water_y = float(raw.get("water_y", -0.6))
	walk_y = float(raw.get("walk_y", 0.16))
	road_y = float(raw.get("road_y", 0.03))
	var b: Array = raw.get("bounds", [-1500, -1500, 1250, 1600])
	bounds = Rect2(float(b[0]), float(b[1]), float(b[2]) - float(b[0]), float(b[3]) - float(b[1]))
	for n: Array in raw.get("nodes", []):
		nodes.append(Vector2(float(n[0]), float(n[1])))
	node_edges.resize(nodes.size())
	for i in nodes.size():
		node_edges[i] = []
	for i in edges.size():
		var e: Dictionary = edges[i]
		var pts: PackedVector2Array = PackedVector2Array()
		for p: Array in e["pts"]:
			pts.append(Vector2(float(p[0]), float(p[1])))
		e["poly"] = pts
		e["len"] = _poly_len(pts)
		node_edges[int(e["a"])].append(i)
		if int(e["b"]) != int(e["a"]):
			node_edges[int(e["b"])].append(i)
	var hd: Dictionary = raw.get("height", {})
	_hres = float(hd.get("res", 8.0))
	_hminx = float(hd.get("minx", 0.0))
	_hminz = float(hd.get("minz", 0.0))
	_hw = int(hd.get("w", 0))
	_hh = int(hd.get("h", 0))
	_h = PackedFloat32Array(hd.get("data", []))
	for i in buildings.size():
		var c: Array = buildings[i]["c"]
		var key: Vector2i = Vector2i(floori(float(c[0]) / BCELL), floori(float(c[1]) / BCELL))
		if not _bgrid.has(key):
			_bgrid[key] = []
		_bgrid[key].append(i)
	return true

static func _poly_len(p: PackedVector2Array) -> float:
	var l: float = 0.0
	for i in range(1, p.size()):
		l += p[i - 1].distance_to(p[i])
	return l

## Terrain height (beach and sea floor); roads and sidewalks sit slightly above.
func terrain_height(x: float, z: float) -> float:
	if _hw == 0:
		return 0.0
	var fx = (x - _hminx) / _hres
	var fz = (z - _hminz) / _hres
	var ix: int = clampi(int(floor(fx)), 0, _hw - 2)
	var iz: int = clampi(int(floor(fz)), 0, _hh - 2)
	var tx: float = clampf(fx - ix, 0.0, 1.0)
	var tz: float = clampf(fz - iz, 0.0, 1.0)
	var a: float = lerpf(_h[iz * _hw + ix], _h[iz * _hw + ix + 1], tx)
	var c: float = lerpf(_h[(iz + 1) * _hw + ix], _h[(iz + 1) * _hw + ix + 1], tx)
	return lerpf(a, c, tz)

func is_water(x: float, z: float) -> bool:
	return terrain_height(x, z) < water_y - 0.15

func buildings_near(p: Vector2, radius: float) -> Array:
	var out: Array = []
	var r: int = int(ceil(radius / BCELL))
	var c: Vector2i = Vector2i(floori(p.x / BCELL), floori(p.y / BCELL))
	for dx in range(-r, r + 1):
		for dz in range(-r, r + 1):
			var key: Vector2i = Vector2i(c.x + dx, c.y + dz)
			if _bgrid.has(key):
				for i: int in _bgrid[key]:
					var bc: Array = buildings[i]["c"]
					if Vector2(float(bc[0]), float(bc[1])).distance_to(p) <= radius + 30.0:
						out.append(buildings[i])
	return out

func building_at(p: Vector2) -> Dictionary:
	for b: Dictionary in buildings_near(p, 40.0):
		var fp: Variant = b.get("fp")
		if fp == null:
			var bb: Array = b["bb"]
			if p.x >= float(bb[0]) and p.x <= float(bb[2]) and p.y >= float(bb[1]) and p.y <= float(bb[3]):
				return b
			continue
		var poly: PackedVector2Array = PackedVector2Array()
		for q: Array in fp:
			poly.append(Vector2(float(q[0]), float(q[1])))
		if Geometry2D.is_point_in_polygon(p, poly):
			return b
	return {}

func nearest_node(p: Vector2, traffic_only: bool = false) -> int:
	var best: int = -1
	var bd = INF
	for i in nodes.size():
		var d = nodes[i].distance_squared_to(p)
		if d < bd:
			if traffic_only:
				var ok: bool = false
				for ei: int in node_edges[i]:
					if int(edges[ei].get("tr", 0)) == 1:
						ok = true
						break
				if not ok:
					continue
			bd = d
			best = i
	return best

## Point on an edge polyline at distance s from its start (a -> b), plus direction.
static func along(poly: PackedVector2Array, s: float) -> Array:
	var acc: float = 0.0
	for i in range(1, poly.size()):
		var seg = poly[i - 1].distance_to(poly[i])
		if acc + seg >= s or i == poly.size() - 1:
			var t: float = clampf((s - acc) / maxf(seg, 0.001), 0.0, 1.0)
			var dir = (poly[i] - poly[i - 1]).normalized()
			return [poly[i - 1].lerp(poly[i], t), dir]
		acc += seg
	return [poly[poly.size() - 1], Vector2.RIGHT]

func other_end(ei: int, node: int) -> int:
	var e: Dictionary = edges[ei]
	return int(e["b"]) if int(e["a"]) == node else int(e["a"])

## A* over the road graph, returns node indices from start to goal.
func route(from_p: Vector2, to_p: Vector2) -> PackedInt32Array:
	var s = nearest_node(from_p, true)
	var g = nearest_node(to_p, true)
	var out: PackedInt32Array = PackedInt32Array()
	if s < 0 or g < 0:
		return out
	var open: Array = [s]
	var came = {}
	var gs = {s: 0.0}
	var fs = {s: nodes[s].distance_to(nodes[g])}
	var guard: int = 0
	while not open.is_empty() and guard < 20000:
		guard += 1
		var cur: int = open[0]
		var cf: float = fs.get(cur, INF)
		for n: int in open:
			if fs.get(n, INF) < cf:
				cf = fs[n]
				cur = n
		if cur == g:
			break
		open.erase(cur)
		for ei: int in node_edges[cur]:
			var e: Dictionary = edges[ei]
			if int(e.get("tr", 0)) != 1:
				continue
			if int(e.get("o", 0)) == 1 and int(e["a"]) != cur:
				continue
			var nb = other_end(ei, cur)
			var t: float = gs[cur] + float(e["len"])
			if t < gs.get(nb, INF):
				came[nb] = cur
				gs[nb] = t
				fs[nb] = t + nodes[nb].distance_to(nodes[g])
				if not open.has(nb):
					open.append(nb)
	if not came.has(g) and s != g:
		return out
	var c = g
	out.append(c)
	while came.has(c):
		c = came[c]
		out.append(c)
	out.reverse()
	return out

func spawn_point(name: String, fallback: Vector2 = Vector2.ZERO) -> Vector2:
	var s: Variant = spawns.get(name)
	if s is Array and s.size() >= 2:
		return Vector2(float(s[0]), float(s[1]))
	return fallback

func pois_of(kinds: Array) -> Array:
	var out: Array = []
	for p: Dictionary in pois:
		if kinds.has(String(p.get("k", ""))):
			out.append(p)
	return out

func buildings_of(kind: String) -> Array:
	var out: Array = []
	for b: Dictionary in buildings:
		if String(b.get("k", "")) == kind:
			out.append(b)
	return out
