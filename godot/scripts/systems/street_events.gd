class_name StreetEvents
extends Node
## Random things that happen around you between missions, the moment-to-moment reason to keep walking
## the streets: a purse snatcher to chase down, a car on fire with someone trapped inside, a lost tourist
## to walk to a landmark, an Ocean Kings ambush, a wallet on the sidewalk. Each pays cash and reputation.

const FIRST_DELAY := 75.0
const GAP := Vector2(70.0, 150.0)

var data: WorldData
var player: Player
var crowd: Crowd
var traffic: Traffic
var missions: Missions
var hud: HUD
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var active: Dictionary = {}
var _cooldown: float = FIRST_DELAY
var _tick: float = 0.0

const LANDMARKS := [
	["the Art Deco Welcome Center", Vector2(482, -180)],
	["Lummus Park", Vector2(512, -12)],
	["Española Way", Vector2(136, 598)],
	["Lincoln Road", Vector2(60, 1010)],
	["South Pointe Pier", Vector2(560, -1060)],
	["the Bass Museum", Vector2(330, 1500)],
]

func setup(d: WorldData, p: Player, c: Crowd, t: Traffic, m: Missions, h: HUD) -> void:
	data = d
	player = p
	crowd = c
	traffic = t
	missions = m
	hud = h
	name = "StreetEvents"
	rng.randomize()

func _process(delta: float) -> void:
	if player == null or Game.qa_mode:
		return
	_tick -= delta
	if _tick > 0.0:
		return
	_tick = 0.25
	if not active.is_empty():
		_update_active(0.25)
		return
	_cooldown -= 0.25
	if _cooldown > 0.0 or missions.active != "" or player.state != Player.State.NORMAL:
		return
	if player.wanted and player.wanted.get("level") != null and int(player.wanted.get("level")) > 0:
		return
	_start_random()

func _start_random() -> void:
	var kinds: Array = ["purse", "purse", "tourist", "fire", "wallet"]
	if Game.night_factor() > 0.5 or Game.rep_level() >= 2:
		kinds.append("ambush")
	var k: String = kinds[rng.randi() % kinds.size()]
	var ok: bool = false
	match k:
		"purse": ok = _start_purse()
		"tourist": ok = _start_tourist()
		"fire": ok = _start_fire()
		"wallet": ok = _start_wallet()
		"ambush": ok = _start_ambush()
	_cooldown = rng.randf_range(GAP.x, GAP.y) if ok else 10.0

func _spot_ahead(min_d: float, max_d: float) -> Vector3:
	# a sidewalk point on the road graph roughly in front of the player
	if data.edges.is_empty():
		return Vector3.INF
	var fwd: Vector3 = -player.model.global_transform.basis.z
	var here: Vector2 = Vector2(player.global_position.x, player.global_position.z)
	for attempt in 24:
		var ei: int = rng.randi() % data.edges.size()
		var e: Dictionary = data.edges[ei]
		var pt: Vector2 = WorldData.along(e["poly"], rng.randf_range(0.0, float(e["len"])))[0]
		var d: float = pt.distance_to(here)
		if d < min_d or d > max_d:
			continue
		var to: Vector2 = (pt - here).normalized()
		if to.dot(Vector2(fwd.x, fwd.z)) < -0.2:
			continue
		return Vector3(pt.x, data.walk_y, pt.y)
	return Vector3.INF

func _end(success: bool, cash: int, rep: int, line: String) -> void:
	if success:
		Game.add_cash(cash, line)
		Game.add_rep(rep, line)
		Game.stat_add("events_helped", 1.0)
		Audio.play_ui("cash")
	elif line != "":
		Game.notify(line, "info")
	for key in ["spot", "marker"]:
		var n: Variant = active.get(key)
		if n is Node and is_instance_valid(n):
			(n as Node).queue_free()
	if hud:
		hud.set_waypoint(Vector3.ZERO, "")
	active.clear()

func _update_active(dt: float) -> void:
	active["t"] = float(active.get("t", 0.0)) - dt
	match String(active.get("k", "")):
		"purse": _tick_purse()
		"tourist": _tick_tourist()
		"fire": _tick_fire()
		"wallet": _tick_wallet()
		"ambush": _tick_ambush()

# ---------------------------------------------------------------------------- purse snatch
func _start_purse() -> bool:
	var at: Vector3 = _spot_ahead(25.0, 60.0)
	if at == Vector3.INF:
		return false
	var victim: NPC = crowd._make("civilian", CharacterModel.pick_ped(rng, "", "f"))
	victim.global_position = at
	victim.reset_physics_interpolation()
	victim.start_hang(at, player.global_position - at)
	var thief: NPC = crowd._make("gang", CharacterModel.pick_ped(rng, "", "m"))
	thief.global_position = at + Vector3(1.2, 0, 0.6)
	thief.reset_physics_interpolation()
	thief.health = 30.0
	thief.danger = at
	thief._timer = 30.0
	thief.state = NPC.S.FLEE
	victim.bark("gun")
	Game.say("Woman", "My bag! Somebody stop him!", true, true)
	Game.notify("Purse snatcher! Chase him down.", "event")
	active = {"k": "purse", "victim": victim, "thief": thief, "t": 45.0, "caught": false}
	return true

func _tick_purse() -> void:
	var thief: NPC = active["thief"]
	var victim: NPC = active["victim"]
	if not is_instance_valid(thief) or not is_instance_valid(victim):
		_end(false, 0, 0, "")
		return
	if hud:
		hud.set_waypoint(thief.global_position, "")
	if not bool(active["caught"]):
		if thief.state == NPC.S.DEAD or thief.health < 20.0:
			active["caught"] = true
			active["t"] = 40.0
			var bag_pos: Vector3 = thief.global_position + Vector3(0.6, 0.3, 0)
			active["spot"] = InteractSpot.make(self, bag_pos, "E  Pick up the handbag", _grab_bag)
			Game.notify("Grab the bag and take it back.", "event")
			return
		# keep him running from you
		thief.danger = player.global_position
		thief._timer = 6.0
		if thief.state != NPC.S.FLEE and thief.state != NPC.S.DEAD:
			thief.state = NPC.S.FLEE
		if float(active["t"]) <= 0.0 or thief.global_position.distance_to(player.global_position) > 90.0:
			_end(false, 0, 0, "He got away.")
	else:
		if bool(active.get("has_bag", false)):
			if hud:
				hud.set_waypoint(victim.global_position, "Return the bag")
			if player.global_position.distance_to(victim.global_position) < 2.8:
				victim.model.gesture("Agree")
				Game.say("Woman", "Oh my God, thank you! Here, please take this.", true, true)
				_end(true, rng.randi_range(120, 260), 40, "Returned a stolen bag")
		elif float(active["t"]) <= 0.0:
			_end(false, 0, 0, "")

func _grab_bag(_p: Node) -> void:
	active["has_bag"] = true
	var s: Variant = active.get("spot")
	if s is Node and is_instance_valid(s):
		(s as Node).queue_free()
	active.erase("spot")
	Audio.play_ui("shutter")

# ---------------------------------------------------------------------------- lost tourist
func _start_tourist() -> bool:
	var at: Vector3 = _spot_ahead(12.0, 35.0)
	if at == Vector3.INF:
		return false
	var lm: Array = LANDMARKS[rng.randi() % LANDMARKS.size()]
	var dest: Vector2 = lm[1]
	var dist: float = dest.distance_to(Vector2(at.x, at.z))
	if dist < 150.0 or dist > 900.0:
		return false
	var t: NPC = crowd._make("tourist", CharacterModel.pick_ped(rng, "short"))
	t.global_position = at
	t.reset_physics_interpolation()
	t.start_hang(at, player.global_position - at)
	active = {"k": "tourist", "npc": t, "dest": Vector3(dest.x, data.walk_y, dest.y), "name": lm[0], "t": 300.0, "following": false}
	active["spot"] = InteractSpot.make(self, at + Vector3(0, 1.0, 0), "E  Help the lost tourist", _tourist_accept, 3.0)
	Game.notify("A tourist looks lost.", "event")
	return true

func _tourist_accept(_p: Node) -> void:
	var t: NPC = active["npc"]
	active["following"] = true
	var s: Variant = active.get("spot")
	if s is Node and is_instance_valid(s):
		(s as Node).queue_free()
	active.erase("spot")
	t.target = player
	t.state = NPC.S.FOLLOW
	Game.say("Tourist", "Could you walk me to %s? My phone died." % active["name"], false, true)
	if hud:
		hud.set_waypoint(active["dest"], String(active["name"]))

func _tick_tourist() -> void:
	var t: NPC = active["npc"]
	if not is_instance_valid(t) or t.state == NPC.S.DEAD:
		_end(false, 0, 0, "The tourist is gone.")
		return
	if not bool(active["following"]):
		if t.global_position.distance_to(player.global_position) > 80.0:
			_end(false, 0, 0, "")
		return
	if t.state != NPC.S.FOLLOW:
		_end(false, 0, 0, "The tourist ran off.")
		return
	var dest: Vector3 = active["dest"]
	if player.global_position.distance_to(dest) < 14.0 and t.global_position.distance_to(dest) < 18.0:
		t.state = NPC.S.HANG
		t.hang_spot = t.global_position
		Game.say("Tourist", "This is it! You're a lifesaver. Here, for your trouble.", false, true)
		_end(true, rng.randi_range(80, 180), 30, "Walked a tourist to " + String(active["name"]))
	elif player.vehicle != null:
		Game.notify("The tourist won't get in a stranger's car. Walk.", "info")
	elif float(active["t"]) <= 0.0:
		_end(false, 0, 0, "The tourist gave up and called a cab.")

# ---------------------------------------------------------------------------- car on fire with a trapped driver
func _start_fire() -> bool:
	var best: Car = null
	var bd: float = 1e9
	for v: Node in get_tree().get_nodes_in_group("vehicle"):
		var c: Car = v as Car
		if c == null or c.driver != null or c.has_meta("wrecked") or c.ai == null:
			continue
		var d: float = c.global_position.distance_to(player.global_position)
		if d > 30.0 and d < 110.0 and d < bd:
			bd = d
			best = c
	if best == null or best.damage == null:
		return false
	best.ai.has_driver = false
	best.ai = null
	best.health = 18.0
	best.damage.on_health(18.0)
	best.damage._burn_t = 22.0          # longer fuse: time to run over and help
	active = {"k": "fire", "car": best, "t": 22.0}
	active["spot"] = InteractSpot.make(best, best.global_position + Vector3(0, 1.0, 0), "E  Pull the driver out", _rescue, 3.4)
	Game.notify("A car is on fire and the driver is trapped!", "event")
	Game.say("Bystander", "Somebody help him, the car's going to blow!", false, true)
	return true

func _rescue(_p: Node) -> void:
	var c: Car = active["car"]
	if is_instance_valid(c):
		crowd.spawn_fleeing(c.global_position + c.global_transform.basis.x * -2.2, c.global_position)
	Game.say("Driver", "You saved my life. I owe you, I mean it.", false, true)
	_end(true, rng.randi_range(200, 400), 60, "Pulled a driver from a burning car")
	# leave the fire burning: get clear before it goes up
	if is_instance_valid(c) and c.damage:
		c.damage._burn_t = 5.0

func _tick_fire() -> void:
	var c: Car = active["car"]
	if not is_instance_valid(c):
		_end(false, 0, 0, "")
		return
	if hud:
		hud.set_waypoint(c.global_position, "Burning car")
	if c.has_meta("wrecked"):
		_end(false, 0, -10, "Too late. The car exploded.")

# ---------------------------------------------------------------------------- wallet on the sidewalk
func _start_wallet() -> bool:
	var at: Vector3 = _spot_ahead(10.0, 30.0)
	if at == Vector3.INF:
		return false
	var owner_npc: NPC = crowd._make("banker", CharacterModel.pick_ped(rng, "suit"))
	var far: Vector3 = _spot_ahead(60.0, 140.0)
	if far == Vector3.INF:
		owner_npc.queue_free()
		return false
	owner_npc.global_position = far
	owner_npc.reset_physics_interpolation()
	owner_npc.start_hang(far, at - far)
	active = {"k": "wallet", "owner": owner_npc, "t": 180.0, "has": false}
	active["spot"] = InteractSpot.make(self, at + Vector3(0, 0.15, 0), "E  Pick up the wallet", _wallet_take)
	return true

func _wallet_take(_p: Node) -> void:
	active["has"] = true
	var s: Variant = active.get("spot")
	if s is Node and is_instance_valid(s):
		(s as Node).queue_free()
	active.erase("spot")
	Game.notify("A wallet with an ID inside. Return it to its owner, or keep the cash (keep walking).", "event")

func _tick_wallet() -> void:
	var o: NPC = active["owner"]
	if not is_instance_valid(o):
		_end(false, 0, 0, "")
		return
	if not bool(active["has"]):
		if float(active["t"]) < 120.0:
			_end(false, 0, 0, "")
		return
	if hud:
		hud.set_waypoint(o.global_position, "Wallet owner")
	if player.global_position.distance_to(o.global_position) < 2.8:
		Game.say("Owner", "My wallet! Everything's still here. Honest people still exist in this town.", false, true)
		_end(true, 150, 45, "Returned a lost wallet")
	elif float(active["t"]) <= 0.0 or player.global_position.distance_to(o.global_position) > 260.0:
		Game.add_cash(rng.randi_range(60, 140), "Kept a wallet")
		Game.add_rep(-15, "Kept someone's wallet")
		_end(false, 0, 0, "")

# ---------------------------------------------------------------------------- ambush
func _start_ambush() -> bool:
	var at: Vector3 = _spot_ahead(20.0, 40.0)
	if at == Vector3.INF:
		return false
	var crew: Array = []
	for i in 3:
		var g: NPC = crowd._make("gang", CharacterModel.pick_ped(rng, "", "m"))
		g.global_position = at + Vector3(rng.randf_range(-3, 3), 0, rng.randf_range(-3, 3))
		g.reset_physics_interpolation()
		g.armed = i < 2
		g.provoke(player)
		crew.append(g)
	Game.say("Ocean King", "That's the one who's been running their mouth. Get 'em!", false, true)
	Game.notify("Ambush! Take cover (crouch behind something) and fight back.", "event")
	active = {"k": "ambush", "crew": crew, "t": 120.0}
	return true

func _tick_ambush() -> void:
	var alive: int = 0
	for g: Variant in active["crew"]:
		if g is NPC and is_instance_valid(g) and (g as NPC).state != NPC.S.DEAD:
			alive += 1
	if alive == 0:
		_end(true, rng.randi_range(250, 500), 50, "Survived an Ocean Kings ambush")
	elif float(active["t"]) <= 0.0 or player.state == Player.State.DEAD:
		_end(false, 0, 0, "")
