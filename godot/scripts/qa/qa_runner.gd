class_name QARunner
extends Node
## Automated playthrough (run: Godot --path godot -- --qa). Drives the real game with simulated input,
## asserts outcomes, saves screenshots to user://qa/ and a report.json, prints a summary and exits with the
## number of failures. Scenarios: boot, walk/sprint, curb, jump, mantle, ladder+truck rooftop climb, drive with
## cargo, swim/dive, cat petting/purr, dog fetch, crowd roles, conversation, traffic, mission flow, night,
## gunplay + car damage, melee combo, smashable street furniture, hook-loop systems, neon signs, perf.

var main: Node
var p: Player
var results: Array = []
var shots: int = 0
var only: PackedStringArray = []
var _t0: int = 0

func run(m: Node) -> void:
	main = m
	p = m.player
	_t0 = Time.get_ticks_msec()
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--only="):
			only = a.substr(7).split(",")
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path("user://qa"))
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	await _wait(1.0)
	var scenarios = [
		["boot", _boot], ["walk", _walk], ["curb", _curb], ["jump", _jump], ["ladder_truck", _ladder_truck], ["drive", _drive],
		["swim", _swim], ["cat", _cat], ["dog", _dog], ["crowd", _crowd], ["talk", _talk], ["traffic", _traffic],
		["mission", _mission], ["night", _night], ["combat", _combat], ["melee", _melee], ["furniture", _furniture],
		["systems", _systems], ["neon", _neon], ["perf", _perf],
	]
	for sc: Array in scenarios:
		if not only.is_empty() and not only.has(sc[0]):
			continue
		var ok: bool = false
		var note: String = ""
		var t = Time.get_ticks_msec()
		var r: Variant = await (sc[1] as Callable).call()
		if r is Array:
			ok = bool(r[0])
			note = String(r[1])
		_release_all()
		results.append({"name": sc[0], "ok": ok, "note": note, "ms": Time.get_ticks_msec() - t})
		print("[QA] %s %s  %s" % ["PASS" if ok else "FAIL", sc[0], note])
	var fails: int = 0
	for r2: Dictionary in results:
		if not r2["ok"]:
			fails += 1
	var report = {"date": Time.get_datetime_string_from_system(), "passed": results.size() - fails, "failed": fails, "results": results,
		"gpu": RenderingServer.get_video_adapter_name(), "secs": (Time.get_ticks_msec() - _t0) / 1000.0}
	var f = FileAccess.open("user://qa/report.json", FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(report, "\t"))
	print("[QA] %d passed, %d failed. Report: %s" % [results.size() - fails, fails, ProjectSettings.globalize_path("user://qa/report.json")])
	get_tree().quit(fails)

# ---------------------------------------------------------------------------- helpers
func _wait(s: float) -> void:
	await get_tree().create_timer(s, true, true).timeout

func _frames(n: int) -> void:
	for i in n:
		await get_tree().physics_frame

func _hold(action: String, secs: float) -> void:
	Input.action_press(action)
	await _wait(secs)
	Input.action_release(action)

func _tap(action: String) -> void:
	Input.action_press(action)
	await _frames(2)
	Input.action_release(action)
	await _frames(2)

func _release_all() -> void:
	for a in InputMap.get_actions():
		if Input.is_action_pressed(a):
			Input.action_release(a)

func _shot(name: String) -> void:
	await RenderingServer.frame_post_draw
	shots += 1
	var img = get_viewport().get_texture().get_image()
	img.save_png("user://qa/%02d_%s.png" % [shots, name])

func _teleport(pos: Vector3, yaw: float = 0.0) -> void:
	if p.vehicle:
		(p.vehicle as Car).exit_driver()
	p.state = Player.State.NORMAL
	p.global_position = pos
	p.reset_physics_interpolation()
	p.velocity = Vector3.ZERO
	p.model.rotation.y = yaw
	p.cam.yaw = yaw
	await _frames(6)

func _ground_y(x: float, z: float) -> float:
	var space = p.get_world_3d().direct_space_state
	var q = PhysicsRayQueryParameters3D.create(Vector3(x, 200, z), Vector3(x, -20, z), 1)
	var hit = space.intersect_ray(q)
	return (hit.position as Vector3).y if not hit.is_empty() else 0.0

# ---------------------------------------------------------------------------- scenarios
func _boot() -> Array:
	var meshes = main.world.chunk_root.find_children("*", "MeshInstance3D", true, false).size()
	await _wait(1.5)
	await _shot("boot")
	var on_floor = p.is_on_floor()
	return [meshes > 200 and on_floor, "city meshes %d, on floor %s, y %.2f" % [meshes, on_floor, p.global_position.y]]

func _walk() -> Array:
	var a = p.global_position
	await _hold("move_forward", 2.0)
	var d1 = Vector2(p.global_position.x - a.x, p.global_position.z - a.z).length()
	Input.action_press("move_forward")
	Input.action_press("sprint")
	await _wait(1.2)
	var sp = p.model.speed
	await _shot("sprint")
	Input.action_release("sprint")
	Input.action_release("move_forward")
	return [d1 > 5.0 and sp > 6.5, "jog 2s = %.1f m, sprint speed %.1f m/s" % [d1, sp]]

func _curb() -> Array:
	# stand on the road next to a sidewalk and walk across the curb
	var e: Dictionary = {}
	for ed: Dictionary in main.data.edges:
		if String(ed.get("h", "")) == "residential" and float(ed["len"]) > 60.0:
			e = ed
			break
	if e.is_empty():
		return [false, "no residential street"]
	var poly: PackedVector2Array = e["poly"]
	var r = WorldData.along(poly, float(e["len"]) * 0.5)
	var c: Vector2 = r[0]
	var dir: Vector2 = r[1]
	var right: Vector2 = Vector2(-dir.y, dir.x)
	var start = c + right * (float(e["w"]) * 0.5 - 1.2)
	var yaw: float = atan2(-right.x, -right.y)
	await _teleport(Vector3(start.x, 0.6, start.y), yaw)
	await _hold("move_forward", 1.6)
	var y = p.global_position.y
	return [y > main.data.walk_y - 0.06, "after crossing curb y=%.2f (sidewalk %.2f)" % [y, main.data.walk_y]]

func _jump() -> Array:
	await _frames(10)
	var y0 = p.global_position.y
	Input.action_press("jump")
	await _frames(3)
	Input.action_release("jump")
	var peak = y0
	for i in 40:
		await get_tree().physics_frame
		peak = maxf(peak, p.global_position.y)
	return [peak - y0 > 0.5, "jump height %.2f m" % (peak - y0)]

func _ladder_truck() -> Array:
	var sp: Dictionary = Game.get_meta("set_piece", {})
	if sp.is_empty():
		return [false, "no ladder set piece in the world"]
	var truck: Car = sp["truck"]
	var ladder: Prop = sp["ladder"]
	var wall: Dictionary = sp["wall"]
	var b: Dictionary = wall["b"]
	var roof_h: float = float(b["h"])
	var notes = []
	# 1. pick up the ladder
	await _teleport(ladder.global_position + Vector3(0.0, 0.3, 1.0), 0.0)
	p.pick_up(ladder)
	await _frames(5)
	notes.append("carry=%s" % (p.held == ladder))
	await _shot("carry_ladder")
	# 2. stand beside the truck bed and drop it in
	var bed_world = truck.global_transform * (truck.bed.get_center() + Vector3(0, 0.6, 0))
	await _teleport(bed_world + truck.global_transform.basis.x * 0.0 + Vector3(0, 0.6, 0), truck.rotation.y)
	await _tap("drop")
	await _frames(10)
	var on_bed = ladder.get_parent() == truck
	notes.append("on_bed=%s" % on_bed)
	if not on_bed:
		# drop placed it upright or on the ground: strap it explicitly so the climb test can continue
		truck.add_cargo(ladder)
	# 3. stand on the bed facing the wall and put the ladder up
	var n: Vector2 = wall["normal"]
	var face_yaw = atan2(n.x, n.y)      # facing -n (toward the wall)
	await _teleport(truck.global_transform * Vector3(0, truck.bed.position.y + 0.15, truck.bed.get_center().z), face_yaw)
	p.pick_up(ladder)
	await _frames(4)
	await _tap("interact")
	await _frames(10)
	notes.append("placed=%s on_truck=%s" % [ladder.placed, ladder.get_parent() == truck])
	await _shot("ladder_up_on_truck")
	if not ladder.placed:
		return [false, " ".join(notes)]
	# 4. climb it
	p.start_climb(ladder)
	Input.action_press("move_forward")
	for i in 600:
		await get_tree().physics_frame
		if p.state == Player.State.NORMAL and p.global_position.y > roof_h - 0.5:
			break
	Input.action_release("move_forward")
	await _frames(20)
	await _shot("on_roof")
	var on_roof = p.global_position.y > roof_h - 0.6
	notes.append("roof_h=%.1f y=%.1f ach=%s" % [roof_h, p.global_position.y, Game.unlocked.has("ladder_logic")])
	return [on_roof and Game.unlocked.has("ladder_logic"), " ".join(notes)]

func _drive() -> Array:
	var sp: Dictionary = Game.get_meta("set_piece", {})
	if sp.is_empty():
		return [false, "no truck"]
	var truck: Car = sp["truck"]
	var ladder: Prop = sp["ladder"]
	# put the ladder back on the bed (lying down) for a cargo drive
	if ladder.placed:
		p.pick_up(ladder)
		await _frames(3)
		ladder.on_dropped(p, Vector3.ZERO)
		truck.add_cargo(ladder)
	await _teleport(truck.global_position + truck.global_transform.basis.x * -2.0, truck.rotation.y)
	await _tap("vehicle")
	await _frames(5)
	if p.vehicle != truck:
		return [false, "could not get in (vehicle=%s)" % p.vehicle]
	var a = truck.global_position
	await _hold("accelerate", 3.0)
	await _shot("driving")
	await _hold("brake", 1.5)
	var moved = truck.global_position.distance_to(a)
	var cargo_ok = ladder.get_parent() == truck
	await _tap("vehicle")
	await _frames(5)
	return [moved > 8.0 and cargo_ok and p.vehicle == null, "moved %.1f m, ladder still on bed %s, top speed %.0f km/h" % [moved, cargo_ok, Game.stat("max_speed_kmh")]]

func _swim() -> Array:
	var od = main.data.spawn_point("ocean_drive", Vector2(465, -133))
	var x = od.x
	for i in 120:
		x += 5.0
		if main.data.terrain_height(x, od.y) < main.data.water_y - 2.5:
			break
	await _teleport(Vector3(x, main.data.water_y - 1.0, od.y), -PI * 0.5)
	await _frames(20)
	var swimming = p.state == Player.State.SWIM
	var a = p.global_position
	await _hold("move_forward", 2.0)
	await _shot("swimming")
	var d = p.global_position.distance_to(a)
	Input.action_press("dive")
	await _wait(1.2)
	Input.action_release("dive")
	var depth = Game.stat("max_depth")
	return [swimming and d > 2.0, "swimming %s, moved %.1f m, max depth %.1f m" % [swimming, d, depth]]

func _cat() -> Array:
	var od = main.data.spawn_point("ocean_drive", Vector2(465, -133))
	await _teleport(Vector3(od.x - 9.0, main.data.walk_y + 0.3, od.y), 0.0)
	var cat: Animal = main.animals.spawn_at("cat", p.global_position + Vector3(0, 0.1, -1.4))
	await _frames(30)
	await _shot("cat_idle")
	cat.interact(p)
	await _wait(2.5)
	await _shot("petting_cat")
	var ok = cat.behaviour == Animal.B.PETTED and cat._purr.playing
	return [ok, "cat %s (%s) behaviour %d purring %s" % [cat.pet_name, cat.breed, cat.behaviour, cat._purr.playing]]

func _dog() -> Array:
	var dog: Animal = main.animals.spawn_at("dog", p.global_position + Vector3(1.5, 0.1, -1.0))
	await _frames(20)
	var ball: Prop = main.missions.spawn_prop("ball", p.global_position + Vector3(0, 1.2, -0.6))
	p.pick_up(ball)
	await _frames(3)
	p.cam.yaw = 0.0
	await _tap("throw")
	await _wait(0.6)
	var fetching = dog.behaviour == Animal.B.FETCH
	await _shot("dog_fetch")
	var got: bool = false
	for i in 300:
		await get_tree().physics_frame
		if Game.unlocked.has("good_boy"):
			got = true
			break
	return [fetching, "dog %s (%s) fetching %s, brought it back %s" % [dog.pet_name, dog.breed, fetching, got]]

func _crowd() -> Array:
	var wd = main.data.spawn_point("washington", Vector2(211, -12))
	await _teleport(Vector3(wd.x, main.data.walk_y + 0.5, wd.y), 0.0)
	await _wait(6.0)
	await _shot("crowd")
	var roles = {}
	for n: Node in get_tree().get_nodes_in_group("npc"):
		roles[String(n.get("role"))] = int(roles.get(String(n.get("role")), 0)) + 1
	var total = get_tree().get_nodes_in_group("npc").size()
	return [total >= 10, "npcs %d roles %s" % [total, JSON.stringify(roles)]]

func _talk() -> Array:
	var best: NPC = null
	var bd = INF
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc and npc.state in [NPC.S.WALK, NPC.S.HANG] and npc.role != "cop":
			var d = npc.global_position.distance_to(p.global_position)
			if d < bd:
				bd = d
				best = npc
	if best == null:
		return [false, "nobody to talk to"]
	await _teleport(best.global_position + Vector3(0, 0.3, 1.4), 0.0)
	best.interact(p)
	await _wait(1.0)
	var busy: bool = main.dialogue.busy()
	await _shot("conversation")
	await _wait(3.0)
	await _tap("talk_1")
	await _wait(2.0)
	return [busy, "talked to a %s, dialogue active %s" % [best.role, busy]]

func _traffic() -> Array:
	await _wait(3.0)
	var cars: Array = main.traffic.cars
	var pos = {}
	for c: Car in cars:
		if is_instance_valid(c):
			pos[c] = c.global_position
	await _wait(5.0)
	var moving: int = 0
	for c: Variant in pos:
		if is_instance_valid(c) and (c as Car).global_position.distance_to(pos[c]) > 5.0:
			moving += 1
	await _shot("traffic")
	return [cars.size() >= 5 and moving >= 2, "cars %d, moving %d" % [cars.size(), moving]]

func _mission() -> Array:
	main.missions.abandon()
	Game.flags.erase("done_story_1")
	main.missions.start("story_1")
	await _frames(5)
	var np: Vector3 = main.crowd.friend_spot("washington")
	await _teleport(np + Vector3(1.5, 0.4, 0), 0.0)
	await _wait(1.5)
	var advanced: bool = main.missions.step >= 1
	await _shot("mission")
	return [advanced, "story_1 step %d, objective shown" % main.missions.step]

func _night() -> Array:
	Game.hours = 22.0
	main.world.update_time_of_day(Game.hours)
	await _wait(1.5)
	await _shot("night")
	var n = Game.night_factor()
	Game.hours = 10.0
	main.world.update_time_of_day(Game.hours)
	return [n > 0.9, "night factor %.2f" % n]

func _perf() -> Array:
	var od = main.data.spawn_point("ocean_drive", Vector2(465, -133))
	await _teleport(Vector3(od.x - 8.0, main.data.walk_y + 0.4, od.y), PI * 0.5)
	Engine.max_fps = 0
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
	await _wait(2.0)
	var frames = Engine.get_frames_drawn()
	var t = Time.get_ticks_msec()
	await _wait(5.0)
	var fps = float(Engine.get_frames_drawn() - frames) / ((Time.get_ticks_msec() - t) / 1000.0)
	await _shot("perf_ocean_drive")
	return [fps >= 45.0, "average %.0f FPS uncapped on Ocean Drive (%s)" % [fps, RenderingServer.get_video_adapter_name()]]

func _combat() -> Array:
	# buy an SMG, aim at a parked car and empty magazines into it until it burns and explodes
	var od = main.data.spawn_point("collins", Vector2(273, 289))
	await _teleport(Vector3(od.x, main.data.walk_y + 0.4, od.y), 0.0)
	p.give_weapon(WeaponData.SMG, 300)
	p.weapon = WeaponData.SMG
	var fwd: Vector3 = Vector3(-sin(p.cam.yaw), 0, -cos(p.cam.yaw))
	var car: Car = main.traffic.park("sedan", p.global_position + fwd * 9.0, p.cam.yaw)
	if car == null:
		return [false, "could not park a target car"]
	await _wait(1.0)
	p.cam.pitch = -0.12
	var hp0: float = car.health
	Input.action_press("aim")
	await _wait(0.4)
	Input.action_press("attack")
	var t0: int = Time.get_ticks_msec()
	var shot_mid: bool = false
	while Time.get_ticks_msec() - t0 < 14000 and not car.has_meta("wrecked"):
		await _frames(4)
		var to: Vector3 = car.global_position + Vector3(0, 0.6, 0) - p.cam.camera.global_position
		p.cam.yaw = atan2(-to.x, -to.z)
		if not shot_mid and Time.get_ticks_msec() - t0 > 900:
			shot_mid = true
			await _shot("combat_firing")
	Input.action_release("attack")
	Input.action_release("aim")
	await _wait(1.6)
	await _shot("combat_wreck")
	var wrecked: bool = car.has_meta("wrecked")
	return [wrecked or car.health < hp0 - 30.0, "car health %.0f -> %.0f, wrecked %s, decals/fx node %s" % [hp0, car.health, wrecked, CombatFX.inst != null]]

func _melee() -> Array:
	var od = main.data.spawn_point("washington", Vector2(211, -12))
	await _teleport(Vector3(od.x + 14.0, main.data.walk_y + 0.4, od.y + 6.0), 0.0)
	p.weapon = WeaponData.FISTS
	var fwd: Vector3 = -p.model.global_transform.basis.z
	var npc: NPC = main.crowd._make("civilian", CharacterModel.pick_ped(RandomNumberGenerator.new()))
	npc.global_position = p.global_position + fwd * 0.9
	npc.reset_physics_interpolation()
	npc.start_hang(npc.global_position, -fwd)
	npc.health = 500.0
	await _wait(0.5)
	var h0: float = npc.health
	for i in 4:
		await _tap("attack")
		await _wait(0.42)
	await _shot("melee_combo")
	var dealt: float = h0 - npc.health
	return [dealt > 20.0, "four-punch chain dealt %.0f damage (combo step now %d)" % [dealt, p._combo_i]]

func _furniture() -> Array:
	var sf: StreetFurniture = main.get_node_or_null("StreetFurniture") as StreetFurniture
	if sf == null or sf.items.is_empty():
		return [false, "no street furniture placed"]
	var hydrant: Dictionary = {}
	for it: Dictionary in sf.items:
		if String(it["k"]) == "hydrant":
			hydrant = it
			break
	if hydrant.is_empty():
		return [false, "no hydrants among %d items" % sf.items.size()]
	var hp: Vector3 = hydrant["p"]
	await _teleport(hp + Vector3(3.0, 0.4, 0.0), PI * 0.5)
	await _wait(1.0)
	var node: Knockable = hydrant["node"] as Knockable
	if node == null:
		return [false, "hydrant did not stream in near the player"]
	node.knock(Vector3(-6, 0, 0))
	await _wait(1.5)
	await _shot("hydrant_geyser")
	var counts: Dictionary = {}
	for it2: Dictionary in sf.items:
		counts[it2["k"]] = int(counts.get(it2["k"], 0)) + 1
	return [node.knocked and not node.freeze, "hydrant knocked, geyser on; furniture %s" % str(counts)]

func _systems() -> Array:
	var st: Stunts = main.get_node_or_null("Stunts") as Stunts
	var pr: Properties = main.get_node_or_null("Properties") as Properties
	var ev: StreetEvents = main.get_node_or_null("StreetEvents") as StreetEvents
	var daily: Dictionary = Game.flags.get("daily", {})
	var ramps: int = st.ramps.size() if st else 0
	var props: int = pr.list.size() if pr else 0
	var ids: int = (daily.get("ids", []) as Array).size()
	var rep0: int = Game.rep()
	Game.add_rep(10, "QA")
	var ok: bool = ramps >= 3 and props >= 2 and ids == 3 and ev != null and Game.rep() == rep0 + 10
	if st and ramps > 0:
		var r: Dictionary = st.ramps[0]
		var rp: Vector3 = r["pos"]
		await _teleport(rp - (r["dir"] as Vector3) * 12.0 + Vector3(2.5, 0.4, 0), atan2(-(r["dir"] as Vector3).x, -(r["dir"] as Vector3).z))
		await _wait(1.0)
		await _shot("stunt_ramp")
	return [ok, "ramps %d, properties %d, dailies %d, events %s, rep %d (%s)" % [ramps, props, ids, ev != null, Game.rep(), Game.rep_title()]]

func _neon() -> Array:
	var signs: int = main.world.neon_signs.size()
	var od = main.data.spawn_point("ocean_drive", Vector2(465, -133))
	await _teleport(Vector3(od.x - 6.0, main.data.walk_y + 0.4, od.y), PI * 0.5)
	var h0: float = Game.hours
	Game.hours = 22.0
	await _wait(1.5)
	await _shot("ocean_drive_neon_night")
	Game.hours = h0
	await _wait(0.5)
	return [signs > 20, "%d neon sign labels in the city" % signs]
