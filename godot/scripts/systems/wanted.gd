class_name Wanted
extends Node
## Wanted level. Crimes only count if someone sees them; how hard the police come depends on the POLICE
## setting (few / normal / off) and difficulty. Cops on foot and a cruiser come looking; break line of sight and
## leave the red search zone to lose them.

var level: int = 0
var search_center = Vector3.ZERO
var search_radius: float = 0.0
var _unseen: float = 0.0
var _cool: float = 0.0
var _spawn_t: float = 0.0
var player: Player
var data: WorldData
var crowd: Crowd
var traffic: Traffic
var cruiser: Car = null
signal changed(level: int)

func setup(p: Player, d: WorldData, c: Crowd, t: Traffic) -> void:
	player = p
	data = d
	crowd = c
	traffic = t
	name = "Wanted"
	p.wanted = self

func cap() -> int:
	match String(Game.settings.police):
		"off": return 0
		"few": return 2 if String(Game.settings.difficulty) == "relaxed" else 3
	return 3 if String(Game.settings.difficulty) == "relaxed" else 5

func crime(kind: String, at: Vector3) -> void:
	if cap() == 0:
		return
	if _cool > 0.0 and kind in ["assault", "carjack", "hit_ped"]:
		return
	var radius = {"gunfire": 70.0, "kill_cop": 80.0, "kill": 45.0, "carjack": 25.0, "assault": 20.0, "hit_ped": 30.0}.get(kind, 25.0)
	if String(Game.settings.police) == "few":
		radius *= 0.6
	var seen: bool = false
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc and npc.state != NPC.S.DEAD and npc.global_position.distance_to(at) < radius and npc.role in ["cop", "civilian", "tourist", "shopper", "banker", "clubber", "beachgoer"]:
			seen = true
			break
	if not seen:
		return
	var add = {"gunfire": 1, "kill": 1, "kill_cop": 2, "carjack": 1, "assault": 1, "hit_ped": 1}.get(kind, 1)
	if kind in ["carjack", "assault"] and level >= 1:
		add = 0
	set_level(mini(cap(), level + add))
	search_center = at
	_unseen = 0.0
	_cool = 30.0

func set_level(l: int) -> void:
	if l == level:
		return
	var before = level
	level = l
	search_radius = 70.0 + level * 35.0
	changed.emit(level)
	if level > 0 and before == 0:
		Game.notify("Wanted! Break line of sight and leave the red zone.", "wanted")

func clear() -> void:
	if level > 0:
		set_level(0)
	if cruiser and is_instance_valid(cruiser):
		cruiser.queue_free()
	cruiser = null
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc and npc.role == "cop" and npc.hostile:
			npc.hostile = false
			npc.target = null
			npc.model.procedural.set_pose("aim", false)
			npc.state = NPC.S.WALK if npc.edge >= 0 else NPC.S.HANG

func _physics_process(delta: float) -> void:
	_cool -= delta
	if level == 0 or player == null:
		return
	if cap() == 0:
		clear()
		return
	# is any cop looking at us?
	var seen: bool = false
	var space = player.get_world_3d().direct_space_state
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc == null or npc.role != "cop" or npc.state == NPC.S.DEAD:
			continue
		if npc.global_position.distance_to(player.global_position) > 45.0:
			continue
		var q = PhysicsRayQueryParameters3D.create(npc.global_position + Vector3(0, 1.6, 0), player.global_position + Vector3(0, 1.2, 0), 1)
		if space.intersect_ray(q).is_empty():
			seen = true
			break
	if cruiser and is_instance_valid(cruiser) and cruiser.global_position.distance_to(player.global_position) < 35.0:
		seen = true
	if seen:
		search_center = player.global_position
		_unseen = 0.0
	else:
		_unseen += delta
	var outside = Vector2(player.global_position.x - search_center.x, player.global_position.z - search_center.z).length() > search_radius
	var need = 12.0 + level * 4.0
	if String(Game.settings.police) == "few":
		need *= 0.6
	if outside and _unseen > need * 0.5 or _unseen > need * 1.6:
		clear()
		Game.unlock("clean_getaway")
		Game.notify("You lost the cops.", "info")
		return
	_spawn_t -= delta
	if _spawn_t <= 0.0:
		_spawn_t = 10.0 if String(Game.settings.police) == "few" else 6.0
		_send_units()

func _send_units() -> void:
	var cops = crowd.count_role("cop") if crowd else 0
	var max_cops = level * (1 if String(Game.settings.police) == "few" else 2)
	if crowd and cops < max_cops:
		var a = randf() * TAU
		var p = search_center + Vector3(cos(a), 0, sin(a)) * 55.0
		var npc = crowd._make("cop", CharacterModel.pick_ped(crowd.rng, "", "m"))
		npc.global_position = Vector3(p.x, data.walk_y + 0.2, p.z)
		npc.target = player
		npc.hostile = true
		npc.state = NPC.S.FIGHT if level < 2 else NPC.S.SHOOT
	if level >= 2 and (cruiser == null or not is_instance_valid(cruiser)) and traffic:
		var node = data.nearest_node(Vector2(search_center.x + 120.0, search_center.z), true)
		if node >= 0:
			var np = data.nodes[node]
			cruiser = traffic.park("police", Vector3(np.x, data.road_y, np.y), 0.0)
			if cruiser:
				var ai: TrafficAI = TrafficAI.new()
				ai.data = data
				ai.pursue_target = player
				ai.pursue_max = 13.0 if String(Game.settings.police) == "few" else 18.0
				cruiser.ai = ai

