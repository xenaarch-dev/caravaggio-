class_name Properties
extends Node3D
## Buy into South Beach: Art Deco hotels on Ocean Drive and Collins, a nightclub, a parking garage.
## Each pays income every in-game morning and becomes a safehouse (save, heal, change the time).
## Higher-tier properties need street reputation, so the money loop feeds the rep loop and back.

var data: WorldData
var player: Player
var list: Array = []          # [{id, name, pos, price, income, rep, spot, sign}]
var _last_day: int = -1

func setup(d: WorldData, p: Player) -> void:
	data = d
	player = p
	name = "Properties"
	_last_day = Game.day
	_pick()
	for pr: Dictionary in list:
		_make_marker(pr)

func _pick() -> void:
	var hotels: Array = []
	var garages: Array = []
	for b: Dictionary in data.buildings:
		if b.get("door") == null or String(b.get("n", "")) == "":
			continue
		var door: Array = b["door"]
		var street: String = String(door[3])
		if int(b.get("s", 0)) == 1 and street in ["Ocean Drive", "Collins Avenue"]:
			hotels.append(b)
		elif int(b.get("s", 0)) == 3:
			garages.append(b)
	hotels.sort_custom(_bigger)
	var tiers: Array = [[25000, 1200, 0], [45000, 2000, 1], [80000, 3400, 2], [140000, 5600, 3], [250000, 9000, 4]]
	for i in mini(hotels.size(), tiers.size()):
		var b2: Dictionary = hotels[hotels.size() - 1 - i * maxi(1, hotels.size() / tiers.size())] if i > 0 else hotels[hotels.size() - 1]
		_add(b2, "the " + String(b2["n"]), tiers[i])
	if not garages.is_empty():
		_add(garages[0], String(garages[0]["n"]) + " garage", [60000, 2600, 2])

func _bigger(a: Dictionary, b: Dictionary) -> bool:
	return int(a.get("a", 0)) < int(b.get("a", 0))

func _add(b: Dictionary, label: String, tier: Array) -> void:
	for pr: Dictionary in list:
		if String(pr["id"]) == str(b["i"]):
			return
	var door: Array = b["door"]
	var yaw: float = float(door[2])
	var out: Vector3 = Vector3(sin(yaw), 0.0, cos(yaw))
	var pos: Vector3 = Vector3(float(door[0]), data.walk_y, float(door[1])) + out * 1.4
	list.append({"id": str(b["i"]), "name": label, "pos": pos, "yaw": yaw, "price": int(tier[0]), "income": int(tier[1]), "rep": int(tier[2])})

func owned(id: String) -> bool:
	return (Game.flags.get("properties", {}) as Dictionary).has(id)

func _make_marker(pr: Dictionary) -> void:
	var root: Node3D = Node3D.new()
	add_child(root)
	root.global_position = pr["pos"]
	root.add_to_group("map_blip")
	pr["root"] = root
	var lb: Label3D = Label3D.new()
	lb.font_size = 48
	lb.pixel_size = 0.006
	lb.outline_size = 12
	lb.billboard = BaseMaterial3D.BILLBOARD_ENABLED
	lb.position = Vector3(0, 2.6, 0)
	lb.visibility_range_end = 60.0
	root.add_child(lb)
	pr["label"] = lb
	pr["spot"] = InteractSpot.make(root, pr["pos"] + Vector3(0, 1.0, 0), "", _use.bind(pr), 2.8)
	_refresh(pr)

func _refresh(pr: Dictionary) -> void:
	var lb: Label3D = pr["label"]
	var spot: InteractSpot = pr["spot"]
	var root: Node3D = pr["root"]
	if owned(String(pr["id"])):
		lb.text = "%s\nYOURS  +$%s / day" % [String(pr["name"]).to_upper(), _commas(int(pr["income"]))]
		lb.modulate = Color(0.5, 1.0, 0.6)
		spot.prompt = "E  Safehouse: save, rest until morning"
		root.set_meta("blip_color", Color(0.3, 0.95, 0.45))
	else:
		lb.text = "%s\nFOR SALE  $%s" % [String(pr["name"]).to_upper(), _commas(int(pr["price"]))]
		lb.modulate = Color(1.0, 0.85, 0.35)
		var need: int = int(pr["rep"])
		if Game.rep_level() < need:
			spot.prompt = "Needs reputation: %s" % String(Game.REP_TITLES[need])
		else:
			spot.prompt = "E  Buy %s for $%s (pays $%s a day)" % [pr["name"], _commas(int(pr["price"])), _commas(int(pr["income"]))]
		root.set_meta("blip_color", Color(1.0, 0.8, 0.25))

func _use(_p: Node, pr: Dictionary) -> void:
	var id: String = pr["id"]
	if owned(id):
		Game.save_game()
		player.health = player.max_health
		if Game.hours > 6.0:
			Game.day += 1
		Game.hours = 8.0
		Game.notify("Saved. You slept until 8 AM.", "info")
		return
	if Game.rep_level() < int(pr["rep"]):
		Game.notify("They won't sell to a nobody. Build your reputation first.", "info")
		return
	if not Game.can_afford(int(pr["price"])):
		Game.notify("You need $%s." % _commas(int(pr["price"])), "info")
		return
	Game.add_cash(-int(pr["price"]), "Bought " + String(pr["name"]))
	var props: Dictionary = Game.flags.get("properties", {})
	props[id] = true
	Game.flags["properties"] = props
	Game.stat_set_max("properties", float(props.size()))
	Game.add_rep(80, "Property owner")
	Audio.play_ui("achievement")
	for q: Dictionary in list:
		_refresh(q)

func _process(_delta: float) -> void:
	if Game.day != _last_day:
		_last_day = Game.day
		var total: int = 0
		for pr: Dictionary in list:
			if owned(String(pr["id"])):
				total += int(pr["income"])
		if total > 0:
			Game.add_cash(total, "Property income")
			Game.notify("Your properties earned $%s today." % _commas(total), "rep")
		for pr2: Dictionary in list:
			_refresh(pr2)

func _commas(n: int) -> String:
	var s: String = str(n)
	var out: String = ""
	while s.length() > 3:
		out = "," + s.substr(s.length() - 3) + out
		s = s.substr(0, s.length() - 3)
	return s + out
