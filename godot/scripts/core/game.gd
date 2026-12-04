extends Node
## Global game state (autoload "Game"): input map, settings, money, stats, achievements, save/load,
## time of day, voices and notifications. Everything else talks to the game through this node.

signal money_changed(cash: int, bank: int)
signal notified(text: String, kind: String)
signal achievement_unlocked(id: String)
signal stat_changed(stat: String, value: float)
signal subtitle(speaker: String, text: String, seconds: float)
signal settings_changed
signal rep_changed(rep: int, level: int)

const SAVE_PATH := "user://caravaggio_save.json"
const SETTINGS_PATH := "user://caravaggio_settings.json"

var cash: int = 1200
var bank: int = 3500
var stats: Dictionary = {}
var unlocked: Dictionary = {}          # achievement id -> unix time
var flags: Dictionary = {}             # story / side quest progress
var relationships: Dictionary = {}     # npc id -> int (0..100)
var hours: float = 9.5                 # time of day, 0..24
var day: int = 1
var time_scale: float = 1.0 / 2.0      # game minutes per real second / 60 -> 1 day = 48 real minutes
var paused_by_menu: bool = false
var qa_mode: bool = false
var world: Node = null                 # set by main.gd
var player: Node = null
var hud: Node = null
var settings = {
	"fps_cap": 0, "vsync": false, "quality": "high", "police": "few", "volume": 0.8, "voice_volume": 0.85,
	"show_fps": true, "mouse_sens": 0.0025, "invert_y": false, "ragdoll": true, "traffic": 14, "crowd": 36,
	"fov": 70.0, "difficulty": "relaxed", "screen_shake": true, "hit_stop": true,
}

# ---------------------------------------------------------------------------- achievements
const ACHIEVEMENTS := {
	"first_steps": ["First Steps", "Walk your first 100 metres on Ocean Drive."],
	"marathon": ["Marathon", "Travel 10 km on foot."],
	"sprinter": ["Sprinter", "Sprint for 60 seconds in total."],
	"roof_raider": ["Roof Raider", "Stand on 10 different rooftops."],
	"ladder_logic": ["Ladder Logic", "Climb a ladder that stands on a truck bed."],
	"high_view": ["Room With a View", "Stand on a roof higher than 40 metres."],
	"hauler": ["Hauler", "Drive 200 metres with cargo on a truck bed."],
	"yeet": ["Yeet", "Throw an object more than 20 metres."],
	"cat_whisperer": ["Cat Whisperer", "Pet 10 cats."],
	"good_boy": ["Good Boy", "Play fetch with a dog."],
	"dog_person": ["Dog Person", "Pet 10 dogs."],
	"purrfect": ["Purrfect", "Make a cat purr for 15 seconds."],
	"new_friend": ["New Friend", "Become friends with someone in South Beach."],
	"social_butterfly": ["Social Butterfly", "Have 25 conversations."],
	"best_friends": ["Ride or Die", "Max out a friendship."],
	"wheels": ["Wheels", "Drive any car."],
	"speed_demon": ["Speed Demon", "Reach 160 km/h."],
	"road_trip": ["Road Trip", "Drive 25 km."],
	"carjacker": ["Grand Theft Auto", "Take a car from its driver."],
	"swimmer": ["Biscayne Swim", "Swim 500 metres."],
	"diver": ["Deep Dive", "Dive below 3 metres."],
	"shopaholic": ["Shopaholic", "Buy 5 things in shops."],
	"big_spender": ["Big Spender", "Spend $10,000."],
	"night_owl": ["Night Owl", "Be outside at 3 AM."],
	"clean_getaway": ["Clean Getaway", "Lose a wanted level."],
	"truce": ["Truce", "Settle things with the Ocean Kings without a fight."],
	"story_1": ["Welcome to South Beach", "Complete the first story mission."],
	"story_done": ["Mangrove Money", "Finish the South Beach story."],
	"side_hustle": ["Side Hustle", "Complete 5 side quests."],
	"collector": ["Flamingo Collector", "Find all 12 rooftop flamingos."],
	"photographer": ["Tourist Trap", "Take a photo at 5 landmarks."],
	"make_it_rain": ["Make It Rain", "Knock over a fire hydrant."],
	"headhunter": ["Headhunter", "Land 10 headshots."],
	"demolition": ["Demolition Derby", "Blow up 5 cars."],
	"combo_king": ["Combo King", "Finish a four-hit punch combo."],
	"stuntman": ["Stuntman", "Land 5 stunt jumps."],
	"landlord": ["Landlord", "Buy a property on South Beach."],
	"good_samaritan": ["Good Samaritan", "Help out at 5 street events."],
	"vandal": ["Vandal", "Smash 25 pieces of street furniture."],
	"daily_grind": ["Daily Grind", "Complete 3 daily challenges."],
	"completionist": ["Living the Dream", "Unlock every other achievement."],
}

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	qa_mode = "--qa" in OS.get_cmdline_user_args()
	_setup_input()
	load_settings()
	apply_settings()
	if not qa_mode:
		load_game()

func _process(delta: float) -> void:
	if get_tree().paused:
		return
	hours += delta * time_scale / 60.0  # time_scale 0.5 -> 1 game hour = 2 real minutes
	if hours >= 24.0:
		hours -= 24.0
		day += 1
	if hours > 2.9 and hours < 3.1 and player != null and not player.get("inside"):
		unlock("night_owl")

# ---------------------------------------------------------------------------- input
func _key(code: Key) -> InputEventKey:
	var e: InputEventKey = InputEventKey.new()
	e.physical_keycode = code
	return e

func _mouse(button: MouseButton) -> InputEventMouseButton:
	var e: InputEventMouseButton = InputEventMouseButton.new()
	e.button_index = button
	return e

func _joy(button: JoyButton) -> InputEventJoypadButton:
	var e: InputEventJoypadButton = InputEventJoypadButton.new()
	e.button_index = button
	return e

func _axis(axis: JoyAxis, value: float) -> InputEventJoypadMotion:
	var e: InputEventJoypadMotion = InputEventJoypadMotion.new()
	e.axis = axis
	e.axis_value = value
	return e

func _setup_input() -> void:
	var map = {
		"move_forward": [_key(KEY_W), _key(KEY_UP), _axis(JOY_AXIS_LEFT_Y, -1.0)],
		"move_back": [_key(KEY_S), _key(KEY_DOWN), _axis(JOY_AXIS_LEFT_Y, 1.0)],
		"move_left": [_key(KEY_A), _key(KEY_LEFT), _axis(JOY_AXIS_LEFT_X, -1.0)],
		"move_right": [_key(KEY_D), _key(KEY_RIGHT), _axis(JOY_AXIS_LEFT_X, 1.0)],
		"look_left": [_axis(JOY_AXIS_RIGHT_X, -1.0)],
		"look_right": [_axis(JOY_AXIS_RIGHT_X, 1.0)],
		"look_up": [_axis(JOY_AXIS_RIGHT_Y, -1.0)],
		"look_down": [_axis(JOY_AXIS_RIGHT_Y, 1.0)],
		"sprint": [_key(KEY_SHIFT), _joy(JOY_BUTTON_LEFT_STICK)],
		"walk": [_key(KEY_ALT)],
		"crouch": [_key(KEY_CTRL), _key(KEY_C), _joy(JOY_BUTTON_RIGHT_STICK)],
		"jump": [_key(KEY_SPACE), _joy(JOY_BUTTON_A)],
		"interact": [_key(KEY_E), _joy(JOY_BUTTON_X)],
		"vehicle": [_key(KEY_F), _joy(JOY_BUTTON_Y)],
		"attack": [_mouse(MOUSE_BUTTON_LEFT), _axis(JOY_AXIS_TRIGGER_RIGHT, 1.0)],
		"aim": [_mouse(MOUSE_BUTTON_RIGHT), _axis(JOY_AXIS_TRIGGER_LEFT, 1.0)],
		"throw": [_key(KEY_G), _joy(JOY_BUTTON_RIGHT_SHOULDER)],
		"drop": [_key(KEY_Q)],
		"dive": [_key(KEY_Q), _joy(JOY_BUTTON_B)],
		"handbrake": [_key(KEY_SPACE), _joy(JOY_BUTTON_B)],
		"horn": [_key(KEY_H), _joy(JOY_BUTTON_LEFT_STICK)],
		"accelerate": [_key(KEY_W), _key(KEY_UP), _axis(JOY_AXIS_TRIGGER_RIGHT, 1.0)],
		"brake": [_key(KEY_S), _key(KEY_DOWN), _axis(JOY_AXIS_TRIGGER_LEFT, 1.0)],
		"steer_left": [_key(KEY_A), _key(KEY_LEFT), _axis(JOY_AXIS_LEFT_X, -1.0)],
		"steer_right": [_key(KEY_D), _key(KEY_RIGHT), _axis(JOY_AXIS_LEFT_X, 1.0)],
		"camera_toggle": [_key(KEY_V), _joy(JOY_BUTTON_BACK)],
		"map": [_key(KEY_M), _key(KEY_TAB)],
		"pause": [_key(KEY_ESCAPE), _key(KEY_P), _joy(JOY_BUTTON_START)],
		"phone_photo": [_key(KEY_T), _joy(JOY_BUTTON_DPAD_UP)],
		"talk_1": [_key(KEY_1), _joy(JOY_BUTTON_DPAD_LEFT)],
		"talk_2": [_key(KEY_2), _joy(JOY_BUTTON_DPAD_DOWN)],
		"talk_3": [_key(KEY_3), _joy(JOY_BUTTON_DPAD_RIGHT)],
		"slot_next": [_mouse(MOUSE_BUTTON_WHEEL_UP), _joy(JOY_BUTTON_DPAD_RIGHT)],
		"slot_prev": [_mouse(MOUSE_BUTTON_WHEEL_DOWN), _joy(JOY_BUTTON_DPAD_LEFT)],
		"reload": [_key(KEY_R), _joy(JOY_BUTTON_LEFT_SHOULDER)],
		"skip": [_key(KEY_ENTER), _key(KEY_KP_ENTER)],
		"debug_overlay": [_key(KEY_F3)],
	}
	for action: String in map:
		if not InputMap.has_action(action):
			InputMap.add_action(action, 0.25)
		for ev: InputEvent in map[action]:
			InputMap.action_add_event(action, ev)

# ---------------------------------------------------------------------------- settings
func load_settings() -> void:
	if not FileAccess.file_exists(SETTINGS_PATH):
		return
	var f = FileAccess.open(SETTINGS_PATH, FileAccess.READ)
	if f == null:
		return
	var d: Variant = JSON.parse_string(f.get_as_text())
	if d is Dictionary:
		for k: String in d:
			if settings.has(k):
				settings[k] = d[k]

func save_settings() -> void:
	var f = FileAccess.open(SETTINGS_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(settings, "\t"))

func apply_settings() -> void:
	Engine.max_fps = int(settings.fps_cap)
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_ENABLED if settings.vsync else DisplayServer.VSYNC_DISABLED)
	var vp = get_viewport()
	match String(settings.quality):
		"low":
			vp.scaling_3d_scale = 0.67
			vp.msaa_3d = Viewport.MSAA_DISABLED
			vp.use_taa = false
			vp.screen_space_aa = Viewport.SCREEN_SPACE_AA_FXAA
		"medium":
			vp.scaling_3d_scale = 0.85
			vp.msaa_3d = Viewport.MSAA_DISABLED
			vp.use_taa = true
		"high":
			vp.scaling_3d_scale = 1.0
			vp.msaa_3d = Viewport.MSAA_2X
			vp.use_taa = true
		_:
			vp.scaling_3d_scale = 1.0
			vp.msaa_3d = Viewport.MSAA_4X
			vp.use_taa = true
	AudioServer.set_bus_volume_db(0, linear_to_db(clampf(float(settings.volume), 0.0001, 1.0)))
	settings_changed.emit()

func set_setting(key: String, value: Variant) -> void:
	settings[key] = value
	apply_settings()
	save_settings()

# ---------------------------------------------------------------------------- money, stats, achievements
func add_cash(amount: int, reason: String = "") -> void:
	cash = max(0, cash + amount)
	if amount < 0:
		stat_add("spent", -amount)
		if stat("spent") >= 10000:
			unlock("big_spender")
	money_changed.emit(cash, bank)
	if reason != "":
		notify(("+$%d  %s" if amount >= 0 else "-$%d  %s") % [absi(amount), reason], "money")

func can_afford(amount: int) -> bool:
	return cash >= amount

func stat(name: String) -> float:
	return float(stats.get(name, 0.0))

func stat_add(name: String, amount: float = 1.0) -> float:
	var v = stat(name) + amount
	stats[name] = v
	stat_changed.emit(name, v)
	_check_stat_achievements(name, v)
	return v

func stat_set_max(name: String, value: float) -> void:
	if value > stat(name):
		stats[name] = value
		_check_stat_achievements(name, value)

func _check_stat_achievements(name: String, v: float) -> void:
	match name:
		"walked":
			if v >= 100.0: unlock("first_steps")
			if v >= 10000.0: unlock("marathon")
		"sprint_time":
			if v >= 60.0: unlock("sprinter")
		"rooftops":
			if v >= 10.0: unlock("roof_raider")
		"max_roof_h":
			if v >= 40.0: unlock("high_view")
		"cats_petted":
			if v >= 10.0: unlock("cat_whisperer")
		"dogs_petted":
			if v >= 10.0: unlock("dog_person")
		"purr_time":
			if v >= 15.0: unlock("purrfect")
		"conversations":
			if v >= 25.0: unlock("social_butterfly")
		"driven":
			if v >= 25000.0: unlock("road_trip")
		"max_speed_kmh":
			if v >= 160.0: unlock("speed_demon")
		"swum":
			if v >= 500.0: unlock("swimmer")
		"max_depth":
			if v >= 3.0: unlock("diver")
		"purchases":
			if v >= 5.0: unlock("shopaholic")
		"cargo_distance":
			if v >= 200.0: unlock("hauler")
		"throw_distance":
			if v >= 20.0: unlock("yeet")
		"side_quests":
			if v >= 5.0: unlock("side_hustle")
		"flamingos":
			if v >= 12.0: unlock("collector")
		"photos":
			if v >= 5.0: unlock("photographer")
		"hydrants_burst":
			if v >= 1.0: unlock("make_it_rain")
		"headshots":
			if v >= 10.0: unlock("headhunter")
		"cars_destroyed":
			if v >= 5.0: unlock("demolition")
		"combo_finishers":
			if v >= 1.0: unlock("combo_king")
		"stunt_jumps":
			if v >= 5.0: unlock("stuntman")
		"properties":
			if v >= 1.0: unlock("landlord")
		"events_helped":
			if v >= 5.0: unlock("good_samaritan")
		"props_smashed":
			if v >= 25.0: unlock("vandal")
		"dailies_done":
			if v >= 3.0: unlock("daily_grind")

func unlock(id: String) -> void:
	if unlocked.has(id) or not ACHIEVEMENTS.has(id):
		return
	unlocked[id] = int(Time.get_unix_time_from_system())
	achievement_unlocked.emit(id)
	if id != "completionist" and unlocked.size() >= ACHIEVEMENTS.size() - 1:
		unlock("completionist")
	save_game()

func notify(text: String, kind: String = "info") -> void:
	notified.emit(text, kind)

func relationship(id: String) -> int:
	return int(relationships.get(id, 0))

func add_relationship(id: String, amount: int) -> int:
	var before = relationship(id)
	var v: int = clampi(before + amount, 0, 100)
	relationships[id] = v
	if before < 40 and v >= 40:
		unlock("new_friend")
		notify("You and %s are friends now." % id.capitalize(), "friend")
	if v >= 100:
		unlock("best_friends")
	return v

# ---------------------------------------------------------------------------- voices (OS text to speech)
var _voices: PackedStringArray = []
var _voice_of: Dictionary = {}
var _utterance: int = 0

func voices() -> PackedStringArray:
	if _voices.is_empty() and DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH):
		_voices = DisplayServer.tts_get_voices_for_language("en")
	return _voices

func voice_for(speaker: String, female: bool) -> String:
	if _voice_of.has(speaker):
		return _voice_of[speaker]
	var all = DisplayServer.tts_get_voices() if DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH) else []
	var pick: String = ""
	var candidates: Array[String] = []
	for v: Dictionary in all:
		var lang: String = String(v.get("language", ""))
		if not lang.begins_with("en"):
			continue
		var nm = String(v.get("name", "")).to_lower()
		var is_f = nm.contains("zira") or nm.contains("aria") or nm.contains("jenny") or nm.contains("susan") or nm.contains("hazel") or nm.contains("eva") or nm.contains("female") or nm.contains("ava") or nm.contains("emma") or nm.contains("michelle") or nm.contains("libby") or nm.contains("sonia")
		if is_f == female:
			candidates.append(String(v.get("id", "")))
	if candidates.is_empty():
		for v: Dictionary in all:
			if String(v.get("language", "")).begins_with("en"):
				candidates.append(String(v.get("id", "")))
	if not candidates.is_empty():
		pick = candidates[absi(speaker.hash()) % candidates.size()]
	_voice_of[speaker] = pick
	return pick

## Speak a line out loud (OS voices) and show it as a subtitle.
func say(speaker: String, text: String, female: bool = false, interrupt: bool = false, pitch: float = 1.0, rate: float = 1.0) -> void:
	var secs: float = clampf(0.6 + text.length() * 0.062 / rate, 1.6, 9.0)
	subtitle.emit(speaker, text, secs)
	if qa_mode or not DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH):
		return
	var v = voice_for(speaker, female)
	if v == "":
		return
	_utterance += 1
	DisplayServer.tts_speak(text, v, int(clampf(float(settings.voice_volume), 0.0, 1.0) * 100.0), pitch, rate, _utterance, interrupt)

func is_speaking() -> bool:
	return DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH) and DisplayServer.tts_is_speaking()

# ---------------------------------------------------------------------------- save / load
func save_game() -> void:
	if qa_mode:
		return
	var d = {
		"v": 2, "cash": cash, "bank": bank, "stats": stats, "unlocked": unlocked, "flags": flags,
		"relationships": relationships, "hours": hours, "day": day,
	}
	if player != null and is_instance_valid(player) and player.has_method("save_state"):
		d["player"] = player.save_state()
	var f = FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(d))

func load_game() -> void:
	if not FileAccess.file_exists(SAVE_PATH):
		return
	var f = FileAccess.open(SAVE_PATH, FileAccess.READ)
	if f == null:
		return
	var d: Variant = JSON.parse_string(f.get_as_text())
	if not (d is Dictionary):
		return
	cash = int(d.get("cash", cash))
	bank = int(d.get("bank", bank))
	stats = d.get("stats", {}) if d.get("stats", {}) is Dictionary else {}
	unlocked = d.get("unlocked", {}) if d.get("unlocked", {}) is Dictionary else {}
	flags = d.get("flags", {}) if d.get("flags", {}) is Dictionary else {}
	relationships = d.get("relationships", {}) if d.get("relationships", {}) is Dictionary else {}
	hours = float(d.get("hours", hours))
	day = int(d.get("day", day))
	set_meta("player_state", d.get("player", {}))

# ---------------------------------------------------------------------------- reputation
## Street reputation: earned from story, street events, stunts, dailies and owning property.
## Levels unlock perks (shop discounts, property purchases, better daily rewards).
const REP_LEVELS := [0, 150, 450, 1000, 2000, 3600, 6000]
const REP_TITLES := ["Tourist", "Regular", "Local", "Known Face", "Player", "Big Fish", "Legend of South Beach"]

func rep() -> int:
	return int(flags.get("rep", 0))

func rep_level() -> int:
	var r: int = rep()
	var lv: int = 0
	for i in REP_LEVELS.size():
		if r >= int(REP_LEVELS[i]):
			lv = i
	return lv

func rep_title() -> String:
	return String(REP_TITLES[rep_level()])

func add_rep(amount: int, reason: String = "") -> void:
	var before: int = rep_level()
	flags["rep"] = maxi(0, rep() + amount)
	var after: int = rep_level()
	if amount != 0 and reason != "":
		notify("%+d REP  %s" % [amount, reason], "rep")
	if after > before:
		notify("Reputation up: %s" % rep_title(), "achievement")
		Audio.play_ui("achievement")
	rep_changed.emit(rep(), after)

func flag(name: String) -> Variant:
	return flags.get(name, null)

func set_flag(name: String, value: Variant = true) -> void:
	flags[name] = value

func night_factor() -> float:
	# 0 at day, 1 at deep night, smooth around dusk/dawn
	var h = hours
	if h >= 7.0 and h <= 18.0:
		return 0.0
	if h > 18.0 and h < 20.0:
		return smoothstep(18.0, 20.0, h)
	if h > 5.5 and h < 7.0:
		return 1.0 - smoothstep(5.5, 7.0, h)
	return 1.0
