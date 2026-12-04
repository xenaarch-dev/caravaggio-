class_name Vegetation
extends RefCounted
## Procedural palm and tree meshes (coconut palm, royal palm, sea-grape/live oak) built with SurfaceTool.
## Fronds are curved ribbons; the foliage shader cuts the leaflets and sways them in the wind.

static func _ring(st: SurfaceTool, center: Vector3, axis_basis: Basis, radius: float, seg: int, v: float) -> void:
	for i in seg + 1:
		var a = TAU * float(i) / float(seg)
		var n = axis_basis * Vector3(cos(a), 0.0, sin(a))
		st.set_normal(n)
		st.set_uv(Vector2(float(i) / float(seg), v))
		st.add_vertex(center + n * radius)

## Tapered, gently curved trunk along a quadratic bezier; UV.y = 0 at the base, 1 at the top.
static func trunk(height: float, r0: float, r1: float, lean: Vector3, seg: int = 10, rings: int = 14) -> ArrayMesh:
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var p0 = Vector3.ZERO
	var p1: Vector3 = Vector3(lean.x * 0.5, height * 0.55, lean.z * 0.5)
	var p2: Vector3 = Vector3(lean.x, height, lean.z)
	for r in rings + 1:
		var t = float(r) / float(rings)
		var c = p0.lerp(p1, t).lerp(p1.lerp(p2, t), t)
		var tan = (2.0 * (1.0 - t) * (p1 - p0) + 2.0 * t * (p2 - p1)).normalized()
		var b = Basis(tan.cross(Vector3.FORWARD).normalized(), tan, tan.cross(Vector3.FORWARD).normalized().cross(tan)).orthonormalized()
		var bulge = 1.0 + 0.18 * exp(-t * 14.0)
		_ring(st, c, b, lerpf(r0, r1, t) * bulge, seg, t)
	for r in rings:
		for i in seg:
			var a = r * (seg + 1) + i
			var b2 = a + seg + 1
			st.add_index(a); st.add_index(a + 1); st.add_index(b2)
			st.add_index(a + 1); st.add_index(b2 + 1); st.add_index(b2)
	st.generate_tangents()
	return st.commit()

## A crown of arching fronds. Each frond: ribbon of `n` segments, width w, length L, droop d.
static func fronds(count: int, length: float, width: float, droop: float, tilt: float, top: Vector3, seed: int) -> ArrayMesh:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = seed
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var n: int = 9
	var base_index: int = 0
	for f in count:
		var yaw = TAU * float(f) / float(count) + rng.randf_range(-0.2, 0.2)
		var up_angle = tilt + rng.randf_range(-0.25, 0.3)
		var L = length * rng.randf_range(0.85, 1.12)
		var dirh: Vector3 = Vector3(cos(yaw), 0.0, sin(yaw))
		var side: Vector3 = Vector3(-dirh.z, 0.0, dirh.x)
		for i in n + 1:
			var t = float(i) / float(n)
			# arch: rises then droops
			var along = dirh * (L * t * cos(up_angle * (1.0 - t)))
			var y = L * t * sin(up_angle) * (1.0 - t) - droop * L * t * t
			var c = top + along + Vector3(0.0, y, 0.0)
			var w = width * (0.35 + 0.65 * sin(PI * clampf(t * 1.1, 0.0, 1.0)))
			# leaflets hang down a little: give the ribbon a shallow V
			var sag: Vector3 = Vector3(0.0, -w * 0.25, 0.0)
			var nrm = side.cross(dirh).normalized() * -1.0
			st.set_normal(nrm)
			st.set_uv(Vector2(0.0, t))
			st.add_vertex(c - side * w * 0.5 + sag)
			st.set_normal(nrm)
			st.set_uv(Vector2(1.0, t))
			st.add_vertex(c + side * w * 0.5 + sag)
		for i in n:
			var a = base_index + i * 2
			st.add_index(a); st.add_index(a + 2); st.add_index(a + 1)
			st.add_index(a + 1); st.add_index(a + 2); st.add_index(a + 3)
		base_index += (n + 1) * 2
	return st.commit()

## Broadleaf canopy: a few overlapping noisy spheres (leaf shader kind 1 cuts holes).
static func canopy(radius: float, center: Vector3, seed: int) -> ArrayMesh:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = seed
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var base: int = 0
	for k in 6:
		var c = center + Vector3(rng.randf_range(-1, 1) * radius * 0.6, rng.randf_range(-0.3, 0.5) * radius, rng.randf_range(-1, 1) * radius * 0.6)
		var r = radius * rng.randf_range(0.55, 0.8)
		var rings: int = 7
		var seg: int = 10
		for i in rings + 1:
			var v = float(i) / float(rings)
			var phi = PI * v
			for j in seg + 1:
				var u = float(j) / float(seg)
				var th = TAU * u
				var nrm: Vector3 = Vector3(sin(phi) * cos(th), cos(phi), sin(phi) * sin(th))
				var jit = 1.0 + 0.12 * sin(th * 3.0 + k) * sin(phi * 4.0)
				st.set_normal(nrm)
				st.set_uv(Vector2(u * 2.0 + k, v))
				st.add_vertex(c + nrm * r * jit * Vector3(1.0, 0.75, 1.0))
		for i in rings:
			for j in seg:
				var a = base + i * (seg + 1) + j
				var b = a + seg + 1
				st.add_index(a); st.add_index(b); st.add_index(a + 1)
				st.add_index(a + 1); st.add_index(b); st.add_index(b + 1)
		base += (rings + 1) * (seg + 1)
	return st.commit()

## Coconut nut cluster under the crown (simple spheres) merged into the trunk material set.
static func coconuts(top: Vector3) -> ArrayMesh:
	var sm: SphereMesh = SphereMesh.new()
	sm.radius = 0.11
	sm.height = 0.22
	sm.radial_segments = 8
	sm.rings = 4
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for k in 5:
		var a = TAU * k / 5.0
		st.append_from(sm, 0, Transform3D(Basis(), top + Vector3(cos(a) * 0.18, -0.25, sin(a) * 0.18)))
	return st.commit()

## Clump of thin grass blades (sea oats): ribbons from the ground, curving out with a slight droop.
static func blades(count: int, height: float, width: float, seed: int) -> ArrayMesh:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = seed
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var n: int = 5
	var base: int = 0
	for f in count:
		var yaw: float = rng.randf() * TAU
		var lean: float = rng.randf_range(0.05, 0.45)
		var hgt: float = height * rng.randf_range(0.6, 1.15)
		var dirh: Vector3 = Vector3(cos(yaw), 0.0, sin(yaw))
		var side: Vector3 = Vector3(-dirh.z, 0.0, dirh.x)
		var root: Vector3 = Vector3(rng.randf_range(-0.12, 0.12), 0.0, rng.randf_range(-0.12, 0.12))
		for i in n + 1:
			var t: float = float(i) / float(n)
			var c: Vector3 = root + dirh * (sin(lean) * hgt * t * t) + Vector3(0.0, hgt * t * cos(lean * t), 0.0)
			st.set_normal(side.cross(Vector3.UP).normalized())
			st.set_uv(Vector2(0.0, t))
			st.add_vertex(c - side * width * 0.5)
			st.set_normal(side.cross(Vector3.UP).normalized())
			st.set_uv(Vector2(1.0, t))
			st.add_vertex(c + side * width * 0.5)
		for i in n:
			var a: int = base + i * 2
			st.add_index(a); st.add_index(a + 2); st.add_index(a + 1)
			st.add_index(a + 1); st.add_index(a + 2); st.add_index(a + 3)
		base += (n + 1) * 2
	return st.commit()

## Red mangrove: arching prop roots dropping into the water from a short trunk.
static func mangrove_roots(seed: int) -> ArrayMesh:
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = seed
	var st: SurfaceTool = SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for r in 9:
		var yaw: float = rng.randf() * TAU
		var reach: float = rng.randf_range(0.8, 1.6)
		var top: Vector3 = Vector3(0.0, rng.randf_range(1.2, 1.8), 0.0)
		var foot: Vector3 = Vector3(cos(yaw) * reach, -0.6, sin(yaw) * reach)
		var prev: Vector3 = top
		for i in range(1, 7):
			var t: float = float(i) / 6.0
			var p: Vector3 = top.lerp(foot, t) + Vector3(0.0, sin(t * PI) * 0.45, 0.0)
			var seg: CylinderMesh = CylinderMesh.new()
			seg.top_radius = 0.035
			seg.bottom_radius = 0.035
			seg.height = prev.distance_to(p)
			seg.radial_segments = 5
			seg.rings = 1
			var mid: Vector3 = (prev + p) * 0.5
			var y: Vector3 = (p - prev).normalized()
			var x: Vector3 = y.cross(Vector3.FORWARD if absf(y.dot(Vector3.FORWARD)) < 0.9 else Vector3.RIGHT).normalized()
			var z: Vector3 = x.cross(y)
			st.append_from(seg, 0, Transform3D(Basis(x, y, z), mid))
			prev = p
	return st.commit()
