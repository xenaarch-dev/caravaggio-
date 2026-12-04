class_name Dailies
extends Control
## Three daily challenges, re-rolled each real-world day (same three for everyone on that date).
## Progress is measured from the stat values at the start of the day, so everything you already do
## counts. A small panel under the money shows them at the start of the day, when one completes,
## and whenever you hold the map key.

const POOL := [
	{"id": "walk", "stat": "walked", "goal": 2000.0, "text": "Walk 2 km", "cash": 400, "rep": 20},
	{"id": "drive", "stat": "driven", "goal": 8000.0, "text": "Drive 8 km", "cash": 500, "rep": 20},
	{"id": "heads", "stat": "headshots", "goal": 5.0, "text": "Land 5 headshots", "cash": 700, "rep": 35},
	{"id": "smash", "stat": "props_smashed", "goal": 10.0, "text": "Smash 10 pieces of street furniture", "cash": 450, "rep": 20},
	{"id": "events", "stat": "events_helped", "goal": 2.0, "text": "Help at 2 street events", "cash": 800, "rep": 40},
	{"id": "cats", "stat": "cats_petted", "goal": 3.0, "text": "Pet 3 cats", "cash": 300, "rep": 15},
	{"id": "dogs", "stat": "dogs_petted", "goal": 3.0, "text": "Pet 3 dogs", "cash": 300, "rep": 15},
	{"id": "roofs", "stat": "rooftops", "goal": 4.0, "text": "Stand on 4 new rooftops", "cash": 500, "rep": 25},
	{"id": "swim", "stat": "swum", "goal": 300.0, "text": "Swim 300 m", "cash": 350, "rep": 15},
	{"id": "photos", "stat": "photos", "goal": 2.0, "text": "Take 2 landmark photos", "cash": 400, "rep": 20},
	{"id": "talk", "stat": "conversations", "goal": 6.0, "text": "Talk to 6 people", "cash": 300, "rep": 20},
	{"id": "wrecks", "stat": "cars_destroyed", "goal": 2.0, "text": "Blow up 2 cars", "cash": 600, "rep": 25},
	{"id": "combo", "stat": "combo_finishers", "goal": 3.0, "text": "Finish 3 four-hit combos", "cash": 450, "rep": 25},
	{"id": "shop", "stat": "purchases", "goal": 4.0, "text": "Buy 4 things from local shops", "cash": 250, "rep": 15},
]

var _panel: VBoxContainer
var _labels: Array[Label] = []
var _show_t: float = 10.0
var _tick: float = 0.0
var _last_text: String = ""

func setup() -> void:
	name = "Dailies"
	set_anchors_preset(Control.PRESET_TOP_RIGHT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_panel = VBoxContainer.new()
	_panel.position = Vector2(-430, 150)
	_panel.custom_minimum_size = Vector2(410, 0)
	_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_panel)
	var title: Label = _mk(18, Color(1.0, 0.85, 0.4))
	title.text = "TODAY IN SOUTH BEACH"
	for i in 3:
		_labels.append(_mk(17, Color(1, 1, 1)))
	_roll_if_new_day()

func _mk(size: int, c: Color) -> Label:
	var l: Label = Label.new()
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", c)
	l.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.9))
	l.add_theme_constant_override("outline_size", 6)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_panel.add_child(l)
	return l

func _today() -> String:
	var d: Dictionary = Time.get_date_dict_from_system()
	return "%04d-%02d-%02d" % [int(d["year"]), int(d["month"]), int(d["day"])]

func _roll_if_new_day() -> void:
	var st: Dictionary = Game.flags.get("daily", {})
	var today: String = _today()
	if String(st.get("date", "")) == today:
		return
	var rng: RandomNumberGenerator = RandomNumberGenerator.new()
	rng.seed = hash(today)
	var idx: Array = range(POOL.size())
	for i in range(idx.size() - 1, 0, -1):
		var j: int = rng.randi_range(0, i)
		var tmp: Variant = idx[i]
		idx[i] = idx[j]
		idx[j] = tmp
	var picks: Array = []
	var base: Dictionary = {}
	for k in 3:
		var c: Dictionary = POOL[int(idx[k])]
		picks.append(String(c["id"]))
		base[String(c["stat"])] = Game.stat(String(c["stat"]))
	Game.flags["daily"] = {"date": today, "ids": picks, "base": base, "done": []}
	_show_t = 12.0

func _def(id: String) -> Dictionary:
	for c: Dictionary in POOL:
		if String(c["id"]) == id:
			return c
	return {}

func _process(delta: float) -> void:
	_tick -= delta
	_show_t -= delta
	modulate.a = clampf(_show_t / 1.5, 0.0, 1.0) if not Input.is_action_pressed("map") else 1.0
	if _tick > 0.0:
		return
	_tick = 1.0
	_roll_if_new_day()
	var st: Dictionary = Game.flags.get("daily", {})
	var ids: Array = st.get("ids", [])
	var base: Dictionary = st.get("base", {})
	var done: Array = st.get("done", [])
	var text_all: String = ""
	for i in mini(ids.size(), _labels.size()):
		var c: Dictionary = _def(String(ids[i]))
		if c.is_empty():
			continue
		var prog: float = Game.stat(String(c["stat"])) - float(base.get(String(c["stat"]), 0.0))
		var goal: float = float(c["goal"])
		var finished: bool = done.has(String(c["id"]))
		if not finished and prog >= goal:
			finished = true
			done.append(String(c["id"]))
			st["done"] = done
			Game.flags["daily"] = st
			Game.add_cash(int(c["cash"]), "Daily: " + String(c["text"]))
			Game.add_rep(int(c["rep"]), "Daily challenge")
			Game.stat_add("dailies_done", 1.0)
			Audio.play_ui("achievement")
			_show_t = 8.0
		var shown: float = minf(prog, goal)
		var fmt: String = "%s   %d/%d" % [String(c["text"]), int(shown), int(goal)]
		if goal >= 1000.0:
			fmt = "%s   %.1f/%.0f km" % [String(c["text"]), shown / 1000.0, goal / 1000.0]
		_labels[i].text = ("✓ " if finished else "") + fmt
		_labels[i].add_theme_color_override("font_color", Color(0.5, 1.0, 0.6) if finished else Color(1, 1, 1))
		text_all += _labels[i].text
	_last_text = text_all
