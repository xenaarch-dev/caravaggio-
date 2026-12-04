class_name Missions
extends Node
## Story missions and side quests, plus the props that make the sandbox work (the ladder-and-pickup set piece,
## crates, cones, balls, beach bottles, rooftop flamingos). Missions are step lists: each step has objective text,
## an optional map marker, an on_start and a check callable. Friends offer work in conversation.

signal objective_changed(text: String)
signal mission_changed(title: String)

var data: WorldData
var world: WorldBuilder
var player: Player
var crowd: Crowd
var traffic: Traffic
var animals: Animals
var props_root: Node3D
var active: String = ""
var step: int = -1
var steps: Array = []
var marker = Vector3.ZERO
var marker_label: String = ""
var defs: Dictionary = {}
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var ctx: Dictionary = {}              # per-mission scratch (vehicles, props, targets)
var flamingos: Array = []
var _celebrate_t: float = 0.0

func setup(d: WorldData, w: WorldBuilder, p: Player, c: Crowd, t: Traffic, a: Animals) -> void:
	data = d
	world = w
	player = p
	crowd = c
	traffic = t
	animals = a
	name = "Missions"
	rng.seed = 404
	props_root = Node3D.new()
	props_root.name = "Props"
	add_child(props_root)
	_define()

# ---------------------------------------------------------------------------- sandbox props
func spawn_prop(kind: String, pos: Vector3, yaw: float = 0.0, length: float = 7.0) -> Prop:
	var p = Prop.make(kind, length)
	props_root.add_child(p)
	p.global_transform = Transform3D(Basis(Vector3.UP, yaw), pos)
	p.reset_physics_interpolation()
	return p

## A building wall next to the street with a roof height in [hmin, hmax]; returns {pos, normal, edge_dir, b}.
func find_wall(near: Vector2, hmin: float, hmax: float, radius: float = 300.0) -> Dictionary:
	var best: Dictionary = {}
	var bd = INF
	for b: Dictionary in data.buildings_near(near, radius):
		var h: float = float(b["h"])
		if h < hmin or h > hmax or b.get("fp") == null:
			continue
		var fp: Array = b["fp"]
		var c: Array = b["c"]
		var cen: Vector2 = Vector2(float(c[0]), float(c[1]))
		for i in fp.size():
			var a: Vector2 = Vector2(float(fp[i][0]), float(fp[i][1]))
			var bb: Vector2 = Vector2(float(fp[(i + 1) % fp.size()][0]), float(fp[(i + 1) % fp.size()][1]))
			var L = a.distance_to(bb)
			if L < 9.0:
				continue
			var mid = (a + bb) * 0.5
			var dir = (bb - a).normalized()
			var n: Vector2 = Vector2(-dir.y, dir.x)
			if n.dot(mid - cen) < 0.0:
				n = -n
			# the spot in front of the wall must be outdoors and on land (not inside another building)
			var probe = mid + n * 2.4
			if not data.building_at(probe).is_empty() or data.is_water(probe.x, probe.y):
				continue
			var d = mid.distance_to(near)
			if d < bd:
				bd = d
				best = {"pos": mid, "normal": n, "edge_dir": dir, "b": b, "len": L}
	return best

func make_ladder_set_piece(near: Vector2) -> Dictionary:
	# a pickup parked against a wall whose roof is too high for the ladder alone (~7.7-9.6 m)
	# pick a 3-4 storey wall, then size the extension ladder so it is ~0.4 m too short from the ground but
	# reaches the roof when it stands on the pickup's bed (bed floor ~1.1 m up; you can pull up 1 m at the top)
	var w = find_wall(near, 8.0, 14.0, 300.0)
	if w.is_empty():
		w = find_wall(near, 6.0, 20.0, 700.0)
	if w.is_empty():
		return {}
	var pos: Vector2 = w["pos"]
	var n: Vector2 = w["normal"]
	var dir: Vector2 = w["edge_dir"]
	var truck_p = pos + n * 1.55
	var y = data.walk_y if data.terrain_height(truck_p.x, truck_p.y) > -0.05 else data.terrain_height(truck_p.x, truck_p.y)
	var truck = traffic.park("pickup", Vector3(truck_p.x, y + 0.2, truck_p.y), atan2(-dir.x, -dir.y))
	var roof_h: float = float((w["b"] as Dictionary)["h"])
	var L: float = clampf((roof_h - 1.05 - 0.6) / 0.968, 4.5, 13.0)
	var lad_p = pos + n * 3.6 + dir * 4.5
	var ladder = spawn_prop("ladder", Vector3(lad_p.x, y + 0.3, lad_p.y), atan2(-dir.x, -dir.y), L)
	ladder.rotation = Vector3(-PI * 0.5, atan2(-dir.x, -dir.y), 0)
	return {"truck": truck, "ladder": ladder, "wall": w}

func scatter_props(center: Vector2) -> void:
	for i in 14:
		var a = rng.randf() * TAU
		var r = rng.randf_range(20.0, 140.0)
		var p = center + Vector2(cos(a), sin(a)) * r
		if not data.building_at(p).is_empty() or data.is_water(p.x, p.y):
			continue
		var y = data.walk_y if data.terrain_height(p.x, p.y) > -0.05 else data.terrain_height(p.x, p.y)
		var kinds = ["crate", "cone", "cone", "ball", "bottle", "crate", "beachball"]
		spawn_prop(kinds[i % kinds.size()], Vector3(p.x, y + 0.5, p.y), rng.randf() * TAU)

func place_flamingos() -> void:
	var spots = world.rooftop_spots.duplicate()
	spots.shuffle()
	var od = data.spawn_point("ocean_drive", Vector2(465, -133))
	spots.sort_custom(func(a: Vector3, b: Vector3) -> bool: return Vector2(a.x, a.z).distance_to(od) < Vector2(b.x, b.z).distance_to(od))
	var placed: int = 0
	var used: Array = []
	for s: Vector3 in spots:
		if placed >= 12:
			break
		var ok: bool = true
		for u: Vector3 in used:
			if u.distance_to(s) < 120.0:
				ok = false
		if not ok:
			continue
		var key = "flamingo_%d" % placed
		used.append(s)
		if Game.flags.get(key, false):
			placed += 1
			continue
		var f: Flamingo = Flamingo.new()
		f.key = key
		props_root.add_child(f)
		f.global_position = s
		flamingos.append(f)
		placed += 1

# ---------------------------------------------------------------------------- mission definitions
func _friend_pos(fid: String) -> Vector3:
	return crowd.friend_spot(String(Crowd.FRIENDS[fid]["spot"]))

func _near(p: Vector3, r: float) -> bool:
	return player.global_position.distance_to(p) < r or (player.vehicle and (player.vehicle as Node3D).global_position.distance_to(p) < r + 3.0)

func _od() -> Vector3:
	var od = data.spawn_point("ocean_drive", Vector2(465, -133))
	return Vector3(od.x, 0, od.y)

func _node_pos(key: String) -> Vector3:
	var n: Variant = ctx.get(key)
	if n != null and is_instance_valid(n) and n is Node3D:
		return (n as Node3D).global_position
	return Vector3.ZERO

func _define() -> void:
	defs["story_1"] = {"title": "Welcome to South Beach", "giver": "nico", "requires": "", "reward": 500, "ach": "story_1", "steps": [
		{"text": "Meet Nico at the café on Washington Avenue.", "marker": _s1a_marker, "check": _s1a_check, "done": _s1a_done},
		{"text": "Get in the pickup Nico parked nearby.", "start": _s1b_start, "marker": _s1b_marker, "check": _s1b_check},
		{"text": "Drive to Ocean Drive and see the neon.", "marker": _od, "check": _s1c_check},
	]}
	defs["story_2"] = {"title": "Up On The Roof", "giver": "nico", "requires": "story_1", "reward": 1500, "ach": "", "steps": [
		{"text": "A buyer left a package on a hotel roof and the stairs are locked. Grab the ladder by the pickup.", "start": _s2a_start, "marker": _s2a_marker, "check": _s2a_check},
		{"text": "Load the ladder onto the pickup's bed: stand next to the bed and press Q.", "marker": _s2b_marker, "check": _s2b_check},
		{"text": "Park against the hotel wall, climb onto the bed (Space), stand the ladder up (E) and climb to the roof.", "marker": _s2c_marker, "check": _s2c_check},
		{"text": "Grab the package.", "marker": _s2d_marker, "check": _s2d_check},
		{"text": "Bring the package back to Nico.", "marker": _s1a_marker, "check": _s2e_check, "done": _s2e_done},
	]}
	defs["story_3"] = {"title": "Lincoln Road Lift", "giver": "marisol", "requires": "story_2", "reward": 2200, "ach": "", "steps": [
		{"text": "Pick up the painting crate outside Marisol's gallery.", "start": _s3a_start, "marker": _s3a_marker, "check": _s3a_check},
		{"text": "Deliver the painting to the collector: drop it at the door.", "marker": _s3b_marker, "check": _s3b_check, "done": _s3b_done},
	]}
	defs["story_4"] = {"title": "Flamingo Park Truce", "giver": "nico", "requires": "story_3", "reward": 3000, "ach": "", "steps": [
		{"text": "The Ocean Kings are shaking down Nico's friends. Go to Flamingo Park and find their leader.", "marker": _s4a_marker, "check": _s4a_check, "done": _s4a_done},
		{"text": "Settle it: press 1 to talk it out, or start a fight and win it.", "check": _s4b_check},
	]}
	defs["story_5"] = {"title": "Mangrove Money", "giver": "nico", "requires": "story_4", "reward": 10000, "ach": "story_done", "steps": [
		{"text": "After dark, Los Manglares stash cash at the bay piers. Go there at night.", "marker": _s5a_marker, "check": _s5a_check},
		{"text": "Steal the cash bag from the stash.", "start": _s5b_start, "marker": _s5b_marker, "check": _s5b_check},
		{"text": "Get away: shake off anyone chasing you and bring the bag to Ocean Drive.", "marker": _od, "check": _s5c_check, "done": _s5c_done},
	]}
	defs["side_rosa"] = {"title": "Mama Rosa's Deliveries", "giver": "rosa", "requires": "", "reward": 600, "side": true, "steps": [
		{"text": "Pick up the food order from Mama Rosa.", "start": _rosa_start, "marker": _rosa_marker_food, "check": _rosa_check_food},
		{"text": "Deliver it while it's hot: drop it at the door.", "marker": _rosa_marker_door, "check": _rosa_check_door},
	]}
	defs["side_ines"] = {"title": "Beach Cleanup", "giver": "ines", "requires": "", "reward": 400, "side": true, "steps": [
		{"text": "Collect 6 bottles from the sand and drop them next to Inés.", "start": _ines_start, "marker": _ines_marker, "check": _ines_check},
	]}
	defs["side_nico_race"] = {"title": "Collins Sprint", "giver": "nico", "requires": "story_1", "reward": 900, "side": true, "steps": [
		{"text": "Get a car and hit the checkpoints up Collins Avenue. Faster pays more.", "start": _race_start, "marker": _race_marker, "check": _race_check},
	]}
	defs["side_dev"] = {"title": "Rooftop Flamingos", "giver": "dev", "requires": "", "reward": 250, "side": true, "steps": [
		{"text": "Dev hid 12 pink flamingos on rooftops around South Beach. Find them (ladders and trucks help).", "check": _dev_check},
	]}
	defs["side_marisol"] = {"title": "Gallery Night", "giver": "marisol", "requires": "", "reward": 500, "side": true, "steps": [
		{"text": "Take photos (T) at 5 landmarks: parks, hotels, the beach.", "check": _marisol_check},
	]}

# ---- story 1
func _s1a_marker() -> Vector3:
	return _friend_pos("nico")

func _s1a_check() -> bool:
	return _near(_friend_pos("nico"), 4.0)

func _s1a_done() -> void:
	Game.say("Nico", "Frida! Look at you, back in South Beach. Rafa said you'd come.", false)
	Game.say("Nico", "I got a truck for you. Bison pickup, parked on the next block. Take it for a spin.", false)

func _s1b_start() -> void:
	var np = _friend_pos("nico")
	var node = data.nearest_node(Vector2(np.x + 40.0, np.z), true)
	var p2 = data.nodes[node] if node >= 0 else Vector2(np.x + 40.0, np.z)
	ctx["truck"] = traffic.park("pickup", Vector3(p2.x + 3.0, data.road_y, p2.y), 0.0)

func _s1b_marker() -> Vector3:
	return _node_pos("truck")

func _s1b_check() -> bool:
	return player.vehicle != null

func _s1c_check() -> bool:
	return _near(_od(), 25.0)

# ---- story 2: the ladder + truck rooftop job
func _s2a_start() -> void:
	var np = _friend_pos("nico")
	var sp = make_ladder_set_piece(Vector2(np.x, np.z))
	ctx.merge(sp, true)
	if sp.has("wall"):
		var b: Dictionary = (sp["wall"] as Dictionary)["b"]
		var c: Array = b["c"]
		ctx["roof"] = Vector3(float(c[0]), float(b["h"]) + 0.4, float(c[1]))
		ctx["package"] = spawn_prop("package", ctx["roof"])

func _s2a_marker() -> Vector3:
	return _node_pos("ladder")

func _s2a_check() -> bool:
	return ctx.has("ladder") and player.held == ctx["ladder"]

func _s2b_marker() -> Vector3:
	return _node_pos("truck")

func _s2b_check() -> bool:
	var l: Variant = ctx.get("ladder")
	return l != null and is_instance_valid(l) and (l as Node).get_parent() == ctx.get("truck")

func _s2c_marker() -> Vector3:
	return ctx.get("roof", Vector3.ZERO)

func _s2c_check() -> bool:
	return ctx.has("roof") and player.global_position.y > float((ctx["roof"] as Vector3).y) - 1.2

func _s2d_marker() -> Vector3:
	return _node_pos("package")

func _s2d_check() -> bool:
	return ctx.has("package") and player.held == ctx["package"]

func _s2e_check() -> bool:
	if not ctx.has("package") or not is_instance_valid(ctx["package"]):
		return false
	var near = _near(_friend_pos("nico"), 4.0)
	return near and (player.held == ctx["package"] or _node_pos("package").distance_to(_friend_pos("nico")) < 5.0)

func _s2e_done() -> void:
	Game.say("Nico", "From a rooftop? You're insane. I love it.", false)

# ---- story 3
func _s3a_start() -> void:
	var mp = _friend_pos("marisol")
	ctx["crate"] = spawn_prop("crate", mp + Vector3(2.0, 0.5, 1.0))
	ctx["buyers"] = _random_doors(Vector2(mp.x, mp.z), 1)

func _s3a_marker() -> Vector3:
	return _node_pos("crate")

func _s3a_check() -> bool:
	return ctx.get("crate") != null and player.held == ctx.get("crate")

func _s3b_marker() -> Vector3:
	var b: Array = ctx.get("buyers", [])
	return b[0] if not b.is_empty() else Vector3.ZERO

func _s3b_check() -> bool:
	var b: Array = ctx.get("buyers", [])
	return not b.is_empty() and player.held == null and _node_pos("crate").distance_to(b[0]) < 4.0

func _s3b_done() -> void:
	Game.say("Collector", "Exquisite. Tell Marisol the money is wired.", true)

# ---- story 4
func _s4a_marker() -> Vector3:
	return _hotspot("ocean_kings")

func _s4a_check() -> bool:
	return _near(_hotspot("ocean_kings"), 10.0)

func _s4a_done() -> void:
	Game.say("King Teo", "You're Nico's people. Talk fast.", false)

func _s4b_check() -> bool:
	if Input.is_action_just_pressed("talk_1"):
		Game.say(_me(), "Nico pays you nothing, you leave his people alone, and nobody needs a hospital.", player.character_id == "frida")
		Game.say("King Teo", "...Fine. Truce. For now.", false)
		Game.set_flag("truce", true)
		Game.unlock("truce")
		return true
	var hostile_alive: int = 0
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc and npc.faction == "ocean_kings" and npc.state != NPC.S.DEAD and npc.hostile:
			hostile_alive += 1
	if hostile_alive > 0:
		ctx["fighting"] = true
	return ctx.get("fighting", false) and hostile_alive == 0

# ---- story 5
func _s5a_marker() -> Vector3:
	return _hotspot("manglares")

func _s5a_check() -> bool:
	return Game.night_factor() > 0.5 and _near(_hotspot("manglares"), 30.0)

func _s5b_start() -> void:
	ctx["bag"] = spawn_prop("package", _hotspot("manglares") + Vector3(0, 0.6, 0))

func _s5b_marker() -> Vector3:
	return _node_pos("bag")

func _s5b_check() -> bool:
	return ctx.get("bag") != null and player.held == ctx.get("bag")

func _s5c_check() -> bool:
	var chasing: int = 0
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc and npc.faction == "manglares" and npc.hostile and npc.state != NPC.S.DEAD and npc.global_position.distance_to(player.global_position) < 60.0:
			chasing += 1
	return _near(_od(), 30.0) and chasing == 0 and (player.wanted == null or player.wanted.level == 0)

func _s5c_done() -> void:
	Game.say("Nico", "Ten grand in a gym bag. South Beach, baby.", false)

# ---- side quests
func _rosa_start() -> void:
	var rp = _friend_pos("rosa")
	ctx["food"] = spawn_prop("package", rp + Vector3(1.5, 0.5, 0))
	ctx["doors"] = _random_doors(Vector2(rp.x, rp.z), 1)

func _rosa_marker_food() -> Vector3:
	return _node_pos("food")

func _rosa_check_food() -> bool:
	return ctx.get("food") != null and player.held == ctx.get("food")

func _rosa_marker_door() -> Vector3:
	var d: Array = ctx.get("doors", [])
	return d[0] if not d.is_empty() else Vector3.ZERO

func _rosa_check_door() -> bool:
	var d: Array = ctx.get("doors", [])
	return not d.is_empty() and player.held == null and _node_pos("food").distance_to(d[0]) < 4.0

func _ines_start() -> void:
	var ip = _friend_pos("ines")
	var list: Array = []
	for i in 6:
		var p = ip + Vector3(rng.randf_range(-30, 30), 0.0, rng.randf_range(-60, 60))
		p.y = maxf(data.terrain_height(p.x, p.z), data.water_y + 0.1) + 0.3
		list.append(spawn_prop("bottle", p))
	ctx["bottles"] = list

func _ines_marker() -> Vector3:
	return _friend_pos("ines")

func _ines_check() -> bool:
	var ip = _friend_pos("ines")
	var n: int = 0
	for b: Variant in ctx.get("bottles", []):
		if b == null or not is_instance_valid(b):
			n += 1
		elif (b as Node3D).global_position.distance_to(ip) < 5.0 and player.held != b:
			n += 1
	objective_changed.emit("Bottles cleaned up: %d / 6" % n)
	return n >= 6

func _race_start() -> void:
	ctx["cps"] = _road_checkpoints("Collins Avenue", 6)
	ctx["cp"] = 0
	ctx["race_t"] = 0.0

func _race_marker() -> Vector3:
	var cps: Array = ctx.get("cps", [])
	var i: int = ctx.get("cp", 0)
	return cps[i] if i < cps.size() else Vector3.ZERO

func _race_check() -> bool:
	var cps: Array = ctx.get("cps", [])
	var i: int = ctx.get("cp", 0)
	if player.vehicle == null or cps.is_empty():
		return false
	ctx["race_t"] = float(ctx["race_t"]) + get_physics_process_delta_time()
	if i < cps.size() and (player.vehicle as Node3D).global_position.distance_to(cps[i]) < 14.0:
		ctx["cp"] = i + 1
		Audio.play_ui("cash")
	objective_changed.emit("Checkpoint %d / %d    %.1f s" % [int(ctx["cp"]), cps.size(), float(ctx["race_t"])])
	if int(ctx["cp"]) >= cps.size():
		var bonus: int = maxi(0, int((90.0 - float(ctx["race_t"])) * 25.0))
		Game.add_cash(bonus, "Race time bonus")
		return true
	return false

func _dev_check() -> bool:
	objective_changed.emit("Flamingos found: %d / 12" % int(Game.stat("flamingos")))
	return Game.stat("flamingos") >= 12.0

func _marisol_check() -> bool:
	objective_changed.emit("Photos: %d / 5" % int(Game.stat("photos")))
	return Game.stat("photos") >= 5.0

func _me() -> String:
	return "Frida" if player.character_id == "frida" else "Rafa"

func _hotspot(id: String) -> Vector3:
	for hs: Dictionary in crowd.hotspots:
		if hs["id"] == id:
			var p: Vector2 = hs["pos"]
			return Vector3(p.x, data.walk_y, p.y)
	return Vector3.ZERO

func _random_doors(near: Vector2, n: int) -> Array:
	var out: Array = []
	var bs = data.buildings_near(near, 350.0)
	bs.shuffle()
	for b: Dictionary in bs:
		var door: Variant = b.get("door")
		if door is Array and Vector2(float(door[0]), float(door[1])).distance_to(near) > 120.0:
			var a: float = float(door[2])
			out.append(Vector3(float(door[0]) + sin(a) * 1.5, data.walk_y, float(door[1]) + cos(a) * 1.5))
			if out.size() >= n:
				break
	return out

func _road_checkpoints(road: String, n: int) -> Array:
	var pts: Array = []
	for e: Dictionary in data.edges:
		if String(e.get("n", "")) == road:
			var poly: PackedVector2Array = e["poly"]
			pts.append(poly[poly.size() / 2])
	pts.sort_custom(func(a: Vector2, b: Vector2) -> bool: return a.y > b.y)
	var out: Array = []
	if pts.is_empty():
		return out
	for i in n:
		var p: Vector2 = pts[int(float(i) / maxf(1.0, n - 1.0) * (pts.size() - 1))]
		out.append(Vector3(p.x, data.road_y, p.y))
	return out

# ---------------------------------------------------------------------------- running missions
func available(fid: String) -> String:
	for id: String in defs:
		var d: Dictionary = defs[id]
		if String(d["giver"]) != fid or Game.flags.get("done_" + id, false) or id == active:
			continue
		var req: String = String(d.get("requires", ""))
		if req != "" and not Game.flags.get("done_" + req, false):
			continue
		return id
	return ""

## Dialogue hook: a [label, callable] choice if this friend has work for you.
func friend_offer(fid: String) -> Array:
	var id = available(fid)
	if id == "" or active != "":
		return []
	var title: String = String(defs[id]["title"])
	return ["Got any work for me? (%s)" % title, start.bind(id)]

func start(id: String) -> void:
	if not defs.has(id):
		return
	active = id
	ctx.clear()
	steps = defs[id]["steps"]
	step = -1
	mission_changed.emit(String(defs[id]["title"]))
	Game.notify(("SIDE QUEST: " if defs[id].get("side", false) else "MISSION: ") + String(defs[id]["title"]), "mission")
	_next_step()

func _next_step() -> void:
	step += 1
	if step >= steps.size():
		_complete()
		return
	var s: Dictionary = steps[step]
	if s.has("start"):
		(s["start"] as Callable).call()
	objective_changed.emit(String(s["text"]))

func _complete() -> void:
	var d: Dictionary = defs[active]
	Game.set_flag("done_" + active, true)
	Game.add_cash(int(d.get("reward", 0)), String(d["title"]))
	if String(d.get("ach", "")) != "":
		Game.unlock(String(d["ach"]))
	if d.get("side", false):
		Game.stat_add("side_quests")
	Audio.play_ui("achievement")
	Game.notify("COMPLETE: " + String(d["title"]), "mission")
	active = ""
	step = -1
	steps = []
	marker = Vector3.ZERO
	objective_changed.emit("")
	mission_changed.emit("")
	Game.save_game()

func abandon() -> void:
	if active == "":
		return
	Game.notify("Mission abandoned.", "info")
	active = ""
	steps = []
	marker = Vector3.ZERO
	objective_changed.emit("")
	mission_changed.emit("")

func _physics_process(_delta: float) -> void:
	if active == "" or step < 0 or step >= steps.size():
		marker = Vector3.ZERO
		return
	var s: Dictionary = steps[step]
	if s.has("marker"):
		marker = (s["marker"] as Callable).call()
	else:
		marker = Vector3.ZERO
	if (s["check"] as Callable).call():
		if s.has("done"):
			(s["done"] as Callable).call()
		_next_step()

## Map blips for mission givers that have work.
func giver_blips() -> Array:
	var out: Array = []
	if active != "":
		return out
	for fid: String in Crowd.FRIENDS:
		var id = available(fid)
		if id != "":
			out.append({"pos": _friend_pos(fid), "story": not defs[id].get("side", false), "label": String(Crowd.FRIENDS[fid]["name"])})
	return out
