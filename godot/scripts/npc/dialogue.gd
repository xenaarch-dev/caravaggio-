class_name Dialogue
extends Node
## Spoken conversations with choices (keys 1-3 / d-pad). Strangers get small talk that varies with role, hour,
## weather and what you are doing; friends (Nico, Mama Rosa, Inés, Dev, Marisol) remember you, warm up over time,
## and hand out side quests. Lines are voiced with the OS text-to-speech voices and subtitled.

signal choices_changed(options: Array)
signal finished

var npc: NPC = null
var player: Player = null
var queue: Array = []          # [{who, text, female}] or {choices: [[label, callable]]}
var waiting_choice: bool = false
var _line_t: float = 0.0
var _options: Array = []
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var missions: Node = null

const SMALL_TALK := {
	"civilian": [["Living here is crazy in season.", "Born and raised on Collins. Wouldn't live anywhere else."], ["You new around here?", "The cafecito on Washington is the best, trust me."]],
	"tourist": [["We're from Ohio! It's so pink here!", "We walked all of Ocean Drive. Twice."], ["Do you know a good place for stone crab?", "Everyone says it's the thing to eat."]],
	"shopper": [["Lincoln Road on a Saturday. Never again.", "Okay, maybe one more store."], ["I came for sunglasses. I've bought everything but sunglasses.", ""]],
	"banker": [["Sorry, I've got two minutes.", "Rates, rates, rates. That's all anyone asks about."], ["You look like you could use a savings plan.", "Just kidding. Mostly."]],
	"jogger": [["Can't stop, heart rate zone!", "Beach walk, five miles, every morning."], ["Sunrise run is the only cool part of the day.", ""]],
	"beachgoer": [["Watch out for the man o' war, they're out today.", "And reapply sunscreen. Seriously."], ["Best tan line spot is by the lifeguard tower.", ""]],
	"clubber": [["The DJ at the Starlight is unreal tonight!", "You coming in? Line's long but worth it."], ["My feet are done. My soul is not.", ""]],
	"cop": [["Everything alright?", "Keep it easy tonight, okay?"], ["We've had reports of a gang fight near Flamingo Park.", "Stay away from there after dark."]],
	"gang": [["You don't look like you're from around here.", "Ocean Kings run this park."], ["What you want?", "Make it quick."]],
	"cartel": [["You are in the wrong place.", "Walk away."], ["", ""]],
}

func _ready() -> void:
	add_to_group("dialogue")
	rng.randomize()

func busy() -> bool:
	return npc != null

func start_with(n: NPC, p: Player) -> void:
	if npc != null:
		return
	npc = n
	player = p
	queue.clear()
	Game.stat_add("conversations")
	if n.role == "friend":
		_friend_talk(n)
	else:
		_stranger_talk(n)
	_advance()

func _her() -> String:
	return "Frida" if player == null or player.character_id == "frida" else "Rafa"

func _me_female() -> bool:
	return player == null or player.character_id == "frida"

func line(who: String, text: String, female: bool) -> void:
	if text != "":
		queue.append({"who": who, "text": text, "female": female})

func choices(opts: Array) -> void:
	queue.append({"choices": opts})

func _stranger_talk(n: NPC) -> void:
	var who = n.role.capitalize()
	var greet = "Hey." if Game.night_factor() < 0.5 else "Evening."
	if player and player.held:
		greet = "Nice %s." % player.held.display_name
	elif player and player.state == Player.State.SWIM:
		greet = "You're dripping on me."
	line(_her(), greet, _me_female())
	var bank: Array = SMALL_TALK.get(n.role, SMALL_TALK["civilian"])
	var pair: Array = bank[rng.randi() % bank.size()]
	line(who, String(pair[0]), n.model.female)
	choices([
		["Tell me more.", _c_more.bind(who, String(pair[1]), n)],
		["Know anywhere good around here?", _c_recommend.bind(who, n)],
		["Never mind.", _c_bye.bind(who, n)],
	])

func _c_more(who: String, text: String, n: NPC) -> void:
	line(who, text if text != "" else "That's all I got.", n.model.female)
	line(_her(), "Good to know. Take care.", _me_female())
	n.model.gesture("Agree")

func _c_recommend(who: String, n: NPC) -> void:
	line(who, _recommend(n), n.model.female)
	line(_her(), "Thanks!", _me_female())

func _c_bye(who: String, n: NPC) -> void:
	line(who, "Okay then.", n.model.female)

func _recommend(n: NPC) -> String:
	var kinds = ["restaurant", "cafe", "bar", "ice_cream", "clothes"]
	var options = n.data.pois_of(kinds)
	if options.is_empty():
		return "Just walk Ocean Drive, you'll find something."
	var near: Array = []
	for p: Dictionary in options:
		if String(p.get("n", "")) == "":
			continue
		if Vector2(float(p["x"]), float(p["z"])).distance_to(Vector2(n.global_position.x, n.global_position.z)) < 400.0:
			near.append(p)
	if near.is_empty():
		near = options
	var pick: Dictionary = near[rng.randi() % near.size()]
	var hud = Game.hud
	if hud and hud.has_method("set_waypoint"):
		hud.set_waypoint(Vector3(float(pick["x"]), 0, float(pick["z"])), String(pick.get("n", "")))
	var what = {"restaurant": "eat at", "cafe": "get a cafecito at", "bar": "grab a drink at", "ice_cream": "get helado at", "clothes": "shop at"}.get(String(pick["k"]), "check out")
	return "You should %s %s. I'll mark it for you." % [what, String(pick.get("n", "the place on the corner"))]

func _friend_talk(n: NPC) -> void:
	var fid = n.friend_id
	var rel = Game.relationship(fid)
	var nm = n.npc_name
	var f = n.model.female
	var warmth: String = "Hey, you."
	if rel >= 60:
		warmth = "My favourite person in Miami Beach!"
	elif rel >= 20:
		warmth = "There she is!" if _me_female() else "There he is!"
	line(nm, warmth, f)
	var quest_opt: Array = []
	if missions and missions.has_method("friend_offer"):
		quest_opt = missions.friend_offer(fid)
	var opts: Array = [["How's it going?", _c_friend_chat.bind(n, fid, rel)]]
	if not quest_opt.is_empty():
		opts.append(quest_opt)
	opts.append(["See you later.", _c_friend_bye.bind(n, fid, rel)])
	choices(opts)

func _c_friend_chat(n: NPC, fid: String, rel: int) -> void:
	for l: String in _friend_chat(fid, rel):
		line(n.npc_name, l, n.model.female)
	line(_her(), "I hear you.", _me_female())
	Game.add_relationship(fid, 6)
	n.model.gesture("Agree")

func _c_friend_bye(n: NPC, fid: String, rel: int) -> void:
	line(n.npc_name, "Don't be a stranger." if rel < 50 else "Love you, bye!", n.model.female)
	Game.add_relationship(fid, 1)

func _friend_chat(fid: String, rel: int) -> Array:
	var deep = rel >= 40
	match fid:
		"nico":
			return ["Business is slow, but the races on Collins are picking up.", "I'm thinking of opening my own garage someday." if deep else "You ever drive a Mako? Pure fire."]
		"rosa":
			return ["The ventanita line was around the block this morning.", "My son calls every Sunday from Hialeah. He thinks I don't know he's lonely." if deep else "Take a pastelito, you look thin."]
		"ines":
			return ["Pulled two tourists out of a rip current today.", "I came here to swim in the Olympics once. Now I swim for these people." if deep else "Swim parallel to the shore if it pulls you out."]
		"dev":
			return ["From up here you can see the cruise ships leave.", "I put a flamingo statue on twelve roofs around here. Find them all and I'll owe you." if deep else "Climb up sometime, the sunset is unreal."]
		"marisol":
			return ["I'm painting the lifeguard towers, one a week.", "My gallery is behind on rent. Art doesn't pay like it used to." if deep else "Come to the opening Friday. Free wine."]
	return ["Nice day, huh?"]

func _advance() -> void:
	if queue.is_empty():
		_end()
		return
	var step: Dictionary = queue.pop_front()
	if step.has("choices"):
		_options = step["choices"]
		waiting_choice = true
		var labels: Array = []
		for o: Array in _options:
			labels.append(o[0])
		choices_changed.emit(labels)
		return
	Game.say(String(step["who"]), String(step["text"]), bool(step["female"]))
	_line_t = clampf(0.8 + String(step["text"]).length() * 0.06, 1.4, 7.0)

func _process(delta: float) -> void:
	if npc == null:
		return
	if not is_instance_valid(npc) or npc.state == NPC.S.DEAD:
		_end()
		return
	if waiting_choice:
		for i in 3:
			if i < _options.size() and Input.is_action_just_pressed("talk_%d" % (i + 1)):
				waiting_choice = false
				choices_changed.emit([])
				var o: Array = _options[i]
				line(_her(), String(o[0]), _me_female())
				(o[1] as Callable).call()
				_advance()
				return
		return
	_line_t -= delta
	if Input.is_action_just_pressed("skip"):
		_line_t = 0.0
	if _line_t <= 0.0 and (not Game.is_speaking() or _line_t < -2.0):
		_advance()

func _end() -> void:
	if npc and is_instance_valid(npc):
		npc.end_talk()
	npc = null
	waiting_choice = false
	choices_changed.emit([])
	finished.emit()
