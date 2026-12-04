class_name Crowd
extends Node3D
## Populates South Beach around the player: who you meet depends on where you are and the hour.
## Ocean Drive: tourists, beachgoers, clubbers at night. Lincoln Road / Washington Ave: shoppers. Near banks
## (9-6): bankers in suits. Beach walk: joggers. Flamingo Park: the Ocean Kings. West Avenue piers at night:
## Los Manglares guarding a stash. Cops patrol in pairs. Named friends have their own spots.

var data: WorldData
var player: Player
var npcs: Array[NPC] = []
var groups: Dictionary = {}          # hotspot id -> Array[NPC]
var friends: Dictionary = {}         # id -> NPC
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var _t: float = 0.0
var _seed: int = 1000
var hotspots: Array = []             # [{id, pos, roles, count, hours:[from,to], radius}]

const FRIENDS := {
	"nico": {"name": "Nico", "char": "ped02", "spot": "washington", "line": "Yo, Frida! Pull up a chair."},
	"rosa": {"name": "Mama Rosa", "char": "ped23", "spot": "espanola", "line": "Mija! You eat today?"},
	"ines": {"name": "Inés", "char": "ped05", "spot": "beach_tower", "line": "Water's perfect today."},
	"dev": {"name": "Dev", "char": "ped14", "spot": "rooftop", "line": "Best view in Miami Beach up here."},
	"marisol": {"name": "Marisol", "char": "ped21", "spot": "lincoln_mall", "line": "Come see the new paintings."},
}

func setup(d: WorldData, p: Player) -> void:
	data = d
	player = p
	rng.seed = 77
	name = "Crowd"
	add_to_group("crowd")
	_make_hotspots()

func _make_hotspots() -> void:
	var flamingo = Vector2.ZERO
	for pk: Dictionary in data.parks:
		if String(pk.get("n", "")).contains("Flamingo"):
			var c: Array = pk["c"]
			flamingo = Vector2(float(c[0]), float(c[1]))
	if flamingo == Vector2.ZERO:
		flamingo = data.spawn_point("meridian", Vector2(-120, 30)) + Vector2(60, -40)
	hotspots.append({"id": "ocean_kings", "pos": flamingo, "roles": ["gang"], "count": 6, "hours": [0.0, 24.0], "radius": 6.0})
	# cartel stash: the westernmost pier on the bay
	var stash: Vector2 = Vector2(-1000, 300)
	var best = INF
	for b: Dictionary in data.buildings:
		var c2: Array = b["c"]
		if float(c2[0]) < best:
			best = float(c2[0])
			stash = Vector2(float(c2[0]) - 25.0, float(c2[1]))
	hotspots.append({"id": "manglares", "pos": stash, "roles": ["cartel"], "count": 5, "hours": [19.0, 5.0], "radius": 7.0})
	hotspots.append({"id": "manglares_day", "pos": stash, "roles": ["cartel"], "count": 2, "hours": [5.0, 19.0], "radius": 5.0})
	# clubbers outside the hotels on Ocean Drive at night
	var od = data.spawn_point("ocean_drive", Vector2(465, -133))
	for k in 3:
		hotspots.append({"id": "club_%d" % k, "pos": od + Vector2(-14.0, -140.0 + k * 140.0), "roles": ["clubber"], "count": 7, "hours": [20.0, 3.0], "radius": 5.0})
	# tourists and beachgoers on the sand
	for k in 4:
		var bz = od.y - 300.0 + k * 220.0
		var bx = od.x + 120.0
		for step in 40:
			var h = data.terrain_height(bx + step * 4.0, bz)
			if h < -0.15 and h > -0.45:
				bx = bx + step * 4.0
				break
		hotspots.append({"id": "beach_%d" % k, "pos": Vector2(bx, bz), "roles": ["beachgoer", "tourist"], "count": 6, "hours": [8.0, 19.0], "radius": 9.0})
	# bankers outside bank buildings in office hours
	var banks = data.buildings_of("bank")
	for i in mini(banks.size(), 4):
		var door: Variant = banks[i].get("door")
		if door is Array:
			hotspots.append({"id": "bank_%d" % i, "pos": Vector2(float(door[0]), float(door[1])) + Vector2(cos(float(door[2])), sin(float(door[2]))) * 2.5,
				"roles": ["banker"], "count": 3, "hours": [8.5, 18.0], "radius": 3.0})

func _in_hours(h: Array) -> bool:
	var a: float = float(h[0])
	var b: float = float(h[1])
	var t = Game.hours
	return (t >= a and t < b) if a < b else (t >= a or t < b)

func _physics_process(delta: float) -> void:
	_t -= delta
	if _t > 0.0 or player == null:
		return
	_t = 0.6
	var pp = player.global_position
	var p2: Vector2 = Vector2(pp.x, pp.z)
	for n in npcs.duplicate():
		if not is_instance_valid(n):
			npcs.erase(n)
			continue
		if n.global_position.distance_to(pp) > 160.0 and n.role != "friend":
			npcs.erase(n)
			n.queue_free()
	_update_hotspots(p2)
	var target: int = int(Game.settings.get("crowd", 36))
	if Game.night_factor() > 0.7 and (Game.hours > 2.0 and Game.hours < 6.0):
		target = target / 3
	var guard: int = 0
	while _walkers() < target and guard < 4:
		guard += 1
		_spawn_walker(p2)

func _walkers() -> int:
	var c: int = 0
	for n in npcs:
		if is_instance_valid(n) and n.state in [NPC.S.WALK, NPC.S.FLEE]:
			c += 1
	return c

func _role_for(p: Vector2, street: String) -> String:
	var h = Game.hours
	var night = Game.night_factor() > 0.5
	var r = rng.randf()
	if street.contains("Lincoln") or street.contains("Washington") or street.contains("Española") or street.contains("Espanola"):
		return "shopper" if r < 0.55 and not night else ("clubber" if night and r < 0.4 else "civilian")
	if street.contains("Ocean Drive") or street.contains("Collins"):
		if night:
			return "clubber" if r < 0.45 else ("tourist" if r < 0.7 else "civilian")
		return "tourist" if r < 0.45 else ("jogger" if r < 0.55 else "civilian")
	if h > 8.0 and h < 18.0 and r < 0.12:
		return "banker"
	if r < 0.08:
		return "jogger"
	if r < 0.035 and not night:
		return "cop"
	return "civilian"

func _char_for(role: String) -> String:
	match role:
		"banker": return CharacterModel.pick_ped(rng, "suit")
		"clubber": return CharacterModel.pick_ped(rng, "dress" if rng.randf() < 0.5 else "")
		"beachgoer": return CharacterModel.pick_ped(rng, "short")
		"jogger": return CharacterModel.pick_ped(rng, "short")
		"cop": return CharacterModel.pick_ped(rng, "", "m")
		"gang": return CharacterModel.pick_ped(rng, "", "m")
		"cartel": return CharacterModel.pick_ped(rng, "jacket" if rng.randf() < 0.5 else "", "m")
	return CharacterModel.pick_ped(rng)

func _spawn_walker(p2: Vector2) -> void:
	for attempt in 10:
		var ei = rng.randi() % data.edges.size()
		var e: Dictionary = data.edges[ei]
		var L: float = e["len"]
		if L < 12.0:
			continue
		var s = rng.randf_range(0.0, L)
		var pt: Vector2 = WorldData.along(e["poly"], s)[0]
		var d = pt.distance_to(p2)
		if d < 35.0 or d > 115.0:
			continue
		var role = _role_for(pt, String(e.get("n", "")))
		var npc = _make(role, _char_for(role))
		npc.start_walk(ei, rng.randf() < 0.5, s, 1.0 if rng.randf() < 0.5 else -1.0)
		if role == "cop":
			# cops patrol in pairs
			var partner = _make("cop", _char_for("cop"))
			partner.start_walk(ei, npc.forward, maxf(0.0, s - 1.2), npc.side)
		return

func _make(role: String, cid: String) -> NPC:
	var npc: NPC = NPC.new()
	_seed += 1
	add_child(npc)
	npc.setup(role, cid, data, _seed)
	npc.crowd = self
	npcs.append(npc)
	return npc

func _update_hotspots(p2: Vector2) -> void:
	for hs: Dictionary in hotspots:
		var id: String = hs["id"]
		var pos: Vector2 = hs["pos"]
		var active = _in_hours(hs["hours"]) and pos.distance_to(p2) < 150.0
		var g: Array = groups.get(id, [])
		g = g.filter(func(n: Variant) -> bool: return is_instance_valid(n))
		if active and g.is_empty():
			var count: int = hs["count"]
			for k in count:
				var role: String = hs["roles"][k % (hs["roles"] as Array).size()]
				var npc = _make(role, _char_for(role))
				var a = TAU * k / count + rng.randf_range(-0.2, 0.2)
				var rad: float = float(hs["radius"]) * rng.randf_range(0.4, 1.0)
				var gy = data.walk_y if data.terrain_height(pos.x, pos.y) > -0.05 else data.terrain_height(pos.x, pos.y)
				var spot: Vector3 = Vector3(pos.x + cos(a) * rad, gy + 0.05, pos.y + sin(a) * rad)
				npc.start_hang(spot, Vector3(pos.x, gy, pos.y))
				if role in ["clubber"]:
					npc.state = NPC.S.DANCE if Game.night_factor() > 0.5 else NPC.S.HANG
				g.append(npc)
		elif not active and not g.is_empty() and pos.distance_to(p2) > 170.0:
			for n: NPC in g:
				npcs.erase(n)
				n.queue_free()
			g.clear()
		groups[id] = g
	# friends stay put at their spots (spawned when you come near)
	for fid: String in FRIENDS:
		var f: Dictionary = FRIENDS[fid]
		var spot = friend_spot(String(f["spot"]))
		var near = Vector2(spot.x, spot.z).distance_to(p2) < 120.0
		var have: NPC = friends.get(fid)
		if near and (have == null or not is_instance_valid(have)):
			var npc = _make("friend", String(f["char"]))
			npc.npc_name = String(f["name"])
			npc.friend_id = fid
			npc.start_hang(spot, spot + Vector3(1, 0, 0))
			friends[fid] = npc
		elif not near and have != null and is_instance_valid(have) and Vector2(have.global_position.x, have.global_position.z).distance_to(p2) > 180.0:
			npcs.erase(have)
			have.queue_free()
			friends.erase(fid)

func friend_spot(spot: String) -> Vector3:
	var p = Vector2.ZERO
	match spot:
		"washington": p = data.spawn_point("washington", Vector2(211, -12)) + Vector2(9, 0)
		"lincoln_mall": p = data.spawn_point("lincoln_mall", Vector2(0, -900)) + Vector2(0, 4)
		"espanola":
			p = data.spawn_point("washington", Vector2(211, -12)) + Vector2(-20, -180)
		"beach_tower":
			var od = data.spawn_point("ocean_drive", Vector2(465, -133))
			p = od + Vector2(150, 0)
			for step in 50:
				var h = data.terrain_height(od.x + step * 5.0, od.y)
				if h < -0.3:
					p = Vector2(od.x + step * 5.0 - 6.0, od.y)
					break
		"rooftop":
			var od2 = data.spawn_point("ocean_drive", Vector2(465, -133))
			var best: Dictionary = {}
			var bd = INF
			for b: Dictionary in data.buildings_near(od2, 200.0):
				if float(b["h"]) > 12.0 and float(b["h"]) < 30.0:
					var c: Array = b["c"]
					var dd = Vector2(float(c[0]), float(c[1])).distance_to(od2)
					if dd < bd:
						bd = dd
						best = b
			if not best.is_empty():
				var c3: Array = best["c"]
				return Vector3(float(c3[0]), float(best["h"]) + 0.1, float(c3[1]))
			p = od2
	var y = data.walk_y if data.terrain_height(p.x, p.y) > -0.05 else data.terrain_height(p.x, p.y)
	return Vector3(p.x, y + 0.05, p.y)

## Carjacked drivers and similar: someone who runs away from `from`.
func spawn_fleeing(at: Vector3, from: Vector3) -> void:
	var npc = _make("civilian", _char_for("civilian"))
	npc.global_position = at
	npc.reset_physics_interpolation()
	npc.danger = from
	npc._timer = 10.0
	npc.state = NPC.S.FLEE
	npc.bark("gun")

func count_role(role: String) -> int:
	var c: int = 0
	for n in npcs:
		if is_instance_valid(n) and n.role == role:
			c += 1
	return c
