class_name TrafficAI
extends RefCounted
## Drives one car along the road graph: follows the right-hand lane of the current edge, picks a new edge at
## each junction (respecting one-way streets), slows for corners, stops at red signals, keeps distance from
## the car ahead and from pedestrians, and honks when blocked.

var data: WorldData
var world: WorldBuilder
var edge: int = -1
var forward = true          # travelling a -> b along the edge polyline
var s = 0.0                 # distance along the edge in travel direction
var cruise: float = 11.0
var has_driver: bool = true
var lane_off: float = 2.0
var _blocked: float = 0.0
var _stuck: float = 0.0
var _last = Vector3.ZERO
var _poly: PackedVector2Array
var _len: float = 1.0
var pursue_target: Node3D = null     # police pursuit mode: drive straight at the target
var pursue_max: float = 14.0

func setup(d: WorldData, w: WorldBuilder, ei: int, fwd: bool, start_s: float) -> void:
	data = d
	world = w
	_set_edge(ei, fwd)
	s = start_s

func _set_edge(ei: int, fwd: bool) -> void:
	edge = ei
	forward = fwd
	var e: Dictionary = data.edges[ei]
	_poly = e["poly"]
	_len = maxf(1.0, float(e["len"]))
	var w: float = float(e.get("w", 8.0))
	var h: String = String(e.get("h", ""))
	cruise = {"trunk": 16.0, "primary": 14.0, "secondary": 13.0, "tertiary": 12.0, "residential": 9.0, "unclassified": 9.0, "trunk_link": 11.0, "primary_link": 10.0}.get(h, 9.0)
	if int(e.get("o", 0)) == 1:
		var lanes: int = maxi(1, int(e.get("l", 1)))
		var lane = randi() % lanes
		lane_off = -w * 0.5 + 0.5 + (w - 1.0) / lanes * (lane + 0.5)
	else:
		lane_off = w * 0.25

func _pt(dist: float) -> Array:
	var d: float = clampf(dist, 0.0, _len)
	return WorldData.along(_poly, d if forward else _len - d)

func lane_point(dist: float) -> Vector2:
	var r = _pt(dist)
	var dir: Vector2 = (r[1] as Vector2) * (1.0 if forward else -1.0)
	var right = Vector2(-dir.y, dir.x)   # x east, y(z) south: right of travel
	return (r[0] as Vector2) + right * lane_off

func lane_dir(dist: float) -> Vector2:
	var r = _pt(dist)
	return (r[1] as Vector2) * (1.0 if forward else -1.0)

func _end_node() -> int:
	var e: Dictionary = data.edges[edge]
	return int(e["b"]) if forward else int(e["a"])

func _next_edge() -> void:
	var node = _end_node()
	var options: Array = []
	for ei: int in data.node_edges[node]:
		if ei == edge:
			continue
		var e: Dictionary = data.edges[ei]
		if int(e.get("tr", 0)) != 1:
			continue
		var fwd = int(e["a"]) == node
		if int(e.get("o", 0)) == 1 and not fwd:
			continue
		options.append([ei, fwd])
	if options.is_empty():
		# dead end: turn around if two-way
		var e0: Dictionary = data.edges[edge]
		if int(e0.get("o", 0)) == 0:
			_set_edge(edge, not forward)
			s = 0.0
		return
	var pick: Array = options[randi() % options.size()]
	_set_edge(pick[0], pick[1])
	s = 0.0

func _pursue(car: Car) -> void:
	var to = pursue_target.global_position - car.global_position
	to.y = 0
	var fwd = -car.global_transform.basis.z
	var ang = Vector2(fwd.x, fwd.z).angle_to(Vector2(to.x, to.z))
	car.steer = clampf(ang * 2.0, -1.0, 1.0)
	var d = to.length()
	var v = fwd.dot(car.linear_velocity)
	car.throttle = 0.8 if (d > 12.0 and v < pursue_max) else (-0.5 if absf(ang) > 2.2 and d < 15.0 else 0.0)
	car.brake = 0.6 if d < 9.0 and v > 2.0 else 0.0
	car.handbrake = false

func drive(car: Car, delta: float) -> void:
	if pursue_target != null and is_instance_valid(pursue_target):
		_pursue(car)
		return
	if not has_driver:
		car.throttle = 0.0
		car.brake = 1.0
		car.steer = 0.0
		return
	var pos: Vector2 = Vector2(car.global_position.x, car.global_position.z)
	# progress along the edge: project onto the lane near our current s
	var best_s = s
	var best_d = INF
	for k in range(-4, 9):
		var ss = s + k * 1.5
		var d = lane_point(ss).distance_squared_to(pos)
		if d < best_d:
			best_d = d
			best_s = ss
	s = clampf(best_s, 0.0, _len)
	if s >= _len - 1.5:
		_next_edge()
	var spd = car.linear_velocity.length()
	var look = 5.0 + spd * 0.7
	var target = lane_point(s + look)
	if s + look > _len:
		# look into the next edge's start roughly by extending along the end direction
		target = lane_point(_len) + lane_dir(_len) * (s + look - _len)
	var fwd3 = -car.global_transform.basis.z
	var fwd = Vector2(fwd3.x, fwd3.z).normalized()
	var to = (target - pos).normalized()
	var ang = fwd.angle_to(to)
	car.steer = clampf(ang * 2.2, -1.0, 1.0)
	# corner speed
	var d_now = lane_dir(s)
	var d_ahead = lane_dir(minf(_len, s + 18.0))
	var corner: float = absf(d_now.angle_to(d_ahead))
	var want = cruise * lerpf(1.0, 0.45, clampf(corner / 1.2, 0.0, 1.0))
	if s > _len - 22.0:
		want = minf(want, 8.0)
	# red light at the end of the edge?
	var end_p = data.nodes[_end_node()]
	var dist_end = pos.distance_to(end_p)
	if world and dist_end < 26.0 and dist_end > 9.0:
		var si = world.signal_index_near(end_p, 6.0)
		if si >= 0:
			var ph = world.signal_phase(si)
			# axis A = mostly east-west travel, axis B = north-south
			var dir = lane_dir(s)
			var my_axis = 0 if absf(dir.x) > absf(dir.y) else 2
			if not (ph == my_axis or (ph == my_axis + 1 and dist_end < 14.0)):
				want = 0.0 if dist_end < 18.0 else minf(want, 4.0)
	# obstacles ahead (cars, people, the player)
	var space = car.get_world_3d().direct_space_state
	var origin = car.global_position + Vector3(0, 0.9, 0) + fwd3 * (float(car.info.get("L", 4.6)) * 0.5 + 0.3)
	var reach = 4.0 + spd * 1.4
	var q = PhysicsRayQueryParameters3D.create(origin, origin + fwd3 * reach, (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5))
	q.exclude = [car.get_rid()]
	var hit = space.intersect_ray(q)
	if not hit.is_empty():
		var hd = origin.distance_to(hit.position)
		want = minf(want, maxf(0.0, (hd - 3.0) * 0.8))
		if hd < 6.0:
			_blocked += delta
			if _blocked > 4.0 and hit.collider is Player:
				_blocked = 0.0
				Audio.play_at("horn", car.global_position)
	else:
		_blocked = 0.0
	var v_fwd = fwd3.dot(car.linear_velocity)
	if v_fwd < want - 0.5:
		car.throttle = clampf((want - v_fwd) * 0.35, 0.15, 0.9)
		car.brake = 0.0
	elif v_fwd > want + 0.8:
		car.throttle = 0.0
		car.brake = clampf((v_fwd - want) * 0.3, 0.2, 1.0)
	else:
		car.throttle = 0.12
		car.brake = 0.0
	car.handbrake = false
	# unstick: if we have not moved for a while with a clear road, respawn-teleport onto the lane
	if car.global_position.distance_to(_last) < 0.05 and want > 3.0:
		_stuck += delta
		if _stuck > 6.0:
			_stuck = 0.0
			var lp = lane_point(s + 6.0)
			var ld = lane_dir(s + 6.0)
			car.global_transform = Transform3D(Basis(Vector3.UP, atan2(-ld.x, -ld.y)), Vector3(lp.x, data.road_y + 0.5, lp.y))
			car.reset_physics_interpolation()
			car.linear_velocity = Vector3.ZERO
			car.angular_velocity = Vector3.ZERO
	else:
		_stuck = 0.0
	_last = car.global_position
