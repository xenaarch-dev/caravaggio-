extends Node3D
## Boots CARAVAGGIO: South Beach. Loads the OSM-built city, spawns Frida, the camera, traffic, crowds, animals,
## missions, police and the HUD, then hands control to the player (or to the QA runner with `-- --qa`).

var data: WorldData
var world: WorldBuilder
var player: Player
var cam: CameraRig
var traffic: Traffic
var crowd: Crowd
var animals: Animals
var missions: Missions
var wanted: Wanted
var dialogue: Dialogue
var hud: HUD
var ready_to_play: bool = false

func _ready() -> void:
	hud = HUD.new()
	add_child(hud)
	await get_tree().process_frame
	_boot()

func _step(text: String, frac: float) -> void:
	hud.set_loading(text, frac)

func _boot() -> void:
	_step("Reading the map of South Beach", 0.02)
	await get_tree().process_frame
	data = WorldData.new()
	if not data.load_file("res://data/world.json"):
		_step("ERROR: data/world.json is missing", 0.0)
		return
	world = WorldBuilder.new()
	add_child(world)
	world.progress.connect(_step)
	Game.world = world
	await get_tree().process_frame
	world.build(data)
	var fx: CombatFX = CombatFX.new()
	add_child(fx)
	await get_tree().process_frame
	_step("Frida arrives", 0.9)
	cam = CameraRig.new()
	cam.name = "CameraRig"
	add_child(cam)
	player = Player.new()
	player.name = "Player"
	add_child(player)
	player.setup(data, cam, "frida")
	cam.target = player
	Game.player = player
	var start = data.spawn_point("washington", Vector2(211, -12)) + Vector2(14, 6)
	player.global_position = Vector3(start.x, 1.0, start.y)
	player.reset_physics_interpolation()
	if Game.has_meta("player_state"):
		player.load_state(Game.get_meta("player_state"))
	var stunts: Stunts = Stunts.new()
	add_child(stunts)
	stunts.setup(data, player)
	var properties: Properties = Properties.new()
	add_child(properties)
	properties.setup(data, player)
	var furniture: StreetFurniture = StreetFurniture.new()
	add_child(furniture)
	furniture.setup(data, player)
	dialogue = Dialogue.new()
	dialogue.name = "Dialogue"
	add_child(dialogue)
	traffic = Traffic.new()
	add_child(traffic)
	traffic.setup(data, world, player)
	crowd = Crowd.new()
	add_child(crowd)
	crowd.setup(data, player)
	animals = Animals.new()
	add_child(animals)
	animals.setup(data, player)
	wanted = Wanted.new()
	add_child(wanted)
	wanted.setup(player, data, crowd, traffic)
	missions = Missions.new()
	add_child(missions)
	missions.setup(data, world, player, crowd, traffic, animals)
	dialogue.missions = missions
	_make_shops()
	# the sandbox set piece from the brief: a ladder and a pickup next to a building too tall for the ladder alone
	var sp = missions.make_ladder_set_piece(Vector2(player.global_position.x, player.global_position.z))
	if not sp.is_empty():
		Game.set_meta("set_piece", sp)
	missions.scatter_props(Vector2(player.global_position.x, player.global_position.z))
	missions.place_flamingos()
	hud.build(data, player, missions, wanted, world)
	var events: StreetEvents = StreetEvents.new()
	add_child(events)
	events.setup(data, player, crowd, traffic, missions, hud)
	var dailies: Dailies = Dailies.new()
	hud.root.add_child(dailies)
	dailies.setup()
	_step("Ready", 1.0)
	await get_tree().create_timer(0.4).timeout
	hud.hide_loading()
	ready_to_play = true
	if Game.qa_mode:
		var qa: QARunner = QARunner.new()
		qa.name = "QA"
		add_child(qa)
		qa.run(self)
		return
	if not Game.flags.get("done_story_1", false):
		missions.start("story_1")
	Game.notify("Welcome to South Beach. WASD to move, Shift to sprint, M for the map, Esc for settings.", "info")

func _make_shops() -> void:
	var root: Node3D = Node3D.new()
	root.name = "Shops"
	add_child(root)
	for p: Dictionary in data.pois:
		var k: String = String(p.get("k", ""))
		if not ShopMarker.MENU.has(k):
			continue
		var s: ShopMarker = ShopMarker.new()
		root.add_child(s)
		s.setup(k, String(p.get("n", "")))
		s.global_position = Vector3(float(p["x"]), data.walk_y + 1.0, float(p["z"]))

func _process(delta: float) -> void:
	if not ready_to_play:
		return
	var cp = cam.camera.global_position if cam and cam.camera else Vector3.ZERO
	world.tick(delta, cp)
	Audio.update_ambience(cp, data)

func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_CLOSE_REQUEST:
		Game.save_game()
