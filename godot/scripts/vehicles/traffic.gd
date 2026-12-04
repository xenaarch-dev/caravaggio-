class_name Traffic
extends Node3D
## Keeps South Beach's real streets busy: spawns AI cars on the OSM road graph around the player,
## drives them in their lane (right-hand traffic), obeys signals, brakes for cars and people,
## and recycles cars that fall far behind. Also parks a few pickups (with ladders nearby) for the player.

var data: WorldData
var world: WorldBuilder
var player: Player
var cars: Array[Car] = []
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var _t: float = 0.0
const CIVIL := ["compact", "coupe", "hatch", "sedan", "wagon", "offroad", "pickup", "suv", "taxi", "taxi", "sedan", "compact", "postvan", "citybus"]
const RARE := ["goblin", "hero", "concept1"]

func setup(d: WorldData, w: WorldBuilder, p: Player) -> void:
	data = d
	world = w
	player = p
	rng.seed = 2026
	name = "Traffic"
	add_to_group("traffic")

func target_count() -> int:
	return int(Game.settings.get("traffic", 14))

func _physics_process(delta: float) -> void:
	_t -= delta
	if _t > 0.0 or player == null:
		return
	_t = 0.5
	var pp = player.global_position
	for c in cars.duplicate():
		if not is_instance_valid(c):
			cars.erase(c)
			continue
		if c.driver != null:
			cars.erase(c)       # the player took it; it is theirs now
			continue
		if c.global_position.distance_to(pp) > 340.0 or c.global_position.y < -20.0:
			cars.erase(c)
			c.queue_free()
	var guard: int = 0
	while cars.size() < target_count() and guard < 6:
		guard += 1
		_spawn_near(pp)

func _spawn_near(pp: Vector3) -> void:
	# pick a random traffic edge 120-280 m away, out of the camera's sight if possible
	for attempt in 12:
		var ei = rng.randi() % data.edges.size()
		var e: Dictionary = data.edges[ei]
		if int(e.get("tr", 0)) != 1 or String(e.get("h", "")) in ["living_street"]:
			continue
		var poly: PackedVector2Array = e["poly"]
		var L: float = e["len"]
		if L < 25.0:
			continue
		var s = rng.randf_range(8.0, L - 8.0)
		var forward: bool = true
		if int(e.get("o", 0)) == 0 and rng.randf() < 0.5:
			forward = false
		var pd = WorldData.along(poly, s if forward else L - s)
		var p2: Vector2 = pd[0]
		var dist = p2.distance_to(Vector2(pp.x, pp.z))
		if dist < 110.0 or dist > 290.0:
			continue
		var ai: TrafficAI = TrafficAI.new()
		ai.setup(data, world, ei, forward, s)
		var lane_pt = ai.lane_point(s)
		var dir = ai.lane_dir(s)
		var id = CIVIL[rng.randi() % CIVIL.size()] if rng.randf() > 0.03 else RARE[rng.randi() % RARE.size()]
		var car: Car = Car.new()
		car.name = "Car_%s_%d" % [id, Time.get_ticks_msec() % 100000]
		add_child(car)
		if not car.setup(id):
			car.queue_free()
			return
		car.ai = ai
		car.global_transform = Transform3D(Basis(Vector3.UP, atan2(-dir.x, -dir.y)), Vector3(lane_pt.x, data.road_y + 0.25, lane_pt.y))
		car.reset_physics_interpolation()
		car.linear_velocity = Vector3(dir.x, 0, dir.y) * ai.cruise * 0.6
		cars.append(car)
		return

## A parked vehicle (not part of the traffic pool).
func park(id: String, pos: Vector3, yaw: float) -> Car:
	var car: Car = Car.new()
	add_child(car)
	if not car.setup(id):
		car.queue_free()
		return null
	car.global_transform = Transform3D(Basis(Vector3.UP, yaw), pos + Vector3(0, 0.3, 0))
	car.reset_physics_interpolation()
	return car
