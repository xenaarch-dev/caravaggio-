class_name Animals
extends Node3D
## Spawns cats around cafés, restaurants and alleys, and dogs in parks (Flamingo Park's dog park) or out on walks
## with their owners. Adopted pets are kept forever and follow the player.

var data: WorldData
var player: Player
var list: Array[Animal] = []
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var _t: float = 0.0
var _seed: int = 500
var spots_cat: Array = []
var spots_dog: Array = []

func setup(d: WorldData, p: Player) -> void:
	data = d
	player = p
	name = "Animals"
	rng.seed = 31
	for poi: Dictionary in data.pois_of(["restaurant", "cafe", "fast_food", "bakery", "convenience"]):
		spots_cat.append(Vector3(float(poi["x"]), data.walk_y, float(poi["z"])))
	for pk: Dictionary in data.parks:
		var c: Array = pk["c"]
		spots_dog.append(Vector3(float(c[0]), 0.0, float(c[1])))

func _physics_process(delta: float) -> void:
	_t -= delta
	if _t > 0.0 or player == null:
		return
	_t = 1.0
	var pp = player.global_position
	for a in list.duplicate():
		if not is_instance_valid(a):
			list.erase(a)
		elif not a.adopted and a.global_position.distance_to(pp) > 130.0:
			list.erase(a)
			a.queue_free()
	var free_count: int = 0
	for a in list:
		if not a.adopted:
			free_count += 1
	if free_count < 8:
		_spawn(pp)

func _spawn(pp: Vector3) -> void:
	var want_cat = rng.randf() < 0.55
	var pool = spots_cat if want_cat else spots_dog
	var cands: Array = []
	for s: Vector3 in pool:
		var d = Vector2(s.x - pp.x, s.z - pp.z).length()
		if d > 25.0 and d < 100.0:
			cands.append(s)
	if cands.is_empty():
		# fall back: any sidewalk point near the player
		var a = rng.randf() * TAU
		cands.append(pp + Vector3(cos(a), 0, sin(a)) * rng.randf_range(30.0, 70.0))
	var spot: Vector3 = cands[rng.randi() % cands.size()]
	spot += Vector3(rng.randf_range(-4, 4), 0, rng.randf_range(-4, 4))
	var y = data.terrain_height(spot.x, spot.z)
	if y < data.water_y:
		return
	spot.y = maxf(y, data.walk_y) + 0.3
	var an: Animal = Animal.new()
	_seed += 1
	add_child(an)
	an.setup("cat" if want_cat else "dog", data, _seed)
	an.global_position = spot
	list.append(an)
	# some dogs come with an owner on a walk
	if not want_cat and rng.randf() < 0.4:
		var crowd: Crowd = get_tree().get_first_node_in_group("crowd") as Crowd
		if crowd:
			var owner = crowd._make("civilian", CharacterModel.pick_ped(rng))
			owner.global_position = spot + Vector3(1.2, 0, 0)
			var ei = data.nearest_node(Vector2(spot.x, spot.z))
			if ei >= 0 and not data.node_edges[ei].is_empty():
				var e: int = data.node_edges[ei][0]
				owner.start_walk(e, int(data.edges[e]["a"]) == ei, 0.0, 1.0)
				owner.walk_speed = 1.1
			an.owner_node = owner
			an.behaviour = Animal.B.FOLLOW

func spawn_at(species: String, pos: Vector3) -> Animal:
	var an: Animal = Animal.new()
	_seed += 1
	add_child(an)
	an.setup(species, data, _seed)
	an.global_position = pos
	list.append(an)
	return an
