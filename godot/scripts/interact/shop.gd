class_name ShopMarker
extends Node3D
## A counter at a real South Beach business (from OpenStreetMap POIs, renamed): buy a cafecito, a cubano,
## helado, a mojito, sunglasses... Food and drink heal you.

var kind: String = "cafe"
var shop_name: String = ""
var items: Array = []

const MENU := {
	"cafe": [["cafecito", 3, 15], ["café con leche", 4, 20], ["pastelito", 3, 18]],
	"restaurant": [["Cuban sandwich", 12, 45], ["stone crab plate", 38, 70], ["ropa vieja", 16, 55]],
	"fast_food": [["croquetas", 6, 25], ["empanada", 5, 22], ["batido", 6, 25]],
	"bar": [["mojito", 14, 10], ["Cuba libre", 12, 10], ["agua fresca", 5, 15]],
	"ice_cream": [["guava helado", 6, 20], ["coconut paleta", 4, 15], ["mango sorbet", 6, 20]],
	"bakery": [["guava pastelito", 3, 18], ["Cuban bread", 4, 22], ["flan", 5, 20]],
	"convenience": [["water", 2, 12], ["sunscreen", 9, 0], ["energy drink", 4, 20]],
	"clothes": [["sunglasses", 45, 0], ["linen shirt", 70, 0], ["straw hat", 30, 0]],
	# bait & tackle counter with a locked case behind it: ammo and long guns (third value < 0 = special item)
	"sports": [["9mm ammo (48)", 60, -1], ["shotgun shells (24)", 80, -2], ["SMG", 2500, -3], ["pump shotgun", 4200, -4], ["body armour", 600, -5]],
}
var _sel: int = 0

func setup(k: String, nm: String) -> void:
	kind = k if MENU.has(k) else "cafe"
	shop_name = nm
	items = MENU[kind]
	add_to_group("shop")
	set_meta("reach", 2.4)

func interact_prompt(_p: Node) -> String:
	var it: Array = items[_pick()]
	var more: String = "   [2] next item" if kind == "sports" else ""
	return "E  Buy %s at %s ($%d)%s" % [it[0], shop_name if shop_name != "" else kind.capitalize(), it[1], more]

func _pick() -> int:
	if kind == "sports":
		return _sel % items.size()
	return int(Game.hours * 3.0) % items.size()

func _unhandled_input(event: InputEvent) -> void:
	if kind != "sports" or not event.is_action_pressed("talk_2"):
		return
	var pl: Player = Game.player as Player
	if pl and pl.interact_target == self:
		_sel = (_sel + 1) % items.size()
		Audio.play_ui("shutter")

func interact(p: Node) -> void:
	var it: Array = items[_pick()]
	var cost: int = it[1]
	if not Game.can_afford(cost):
		Game.notify("Not enough cash.", "info")
		return
	Game.add_cash(-cost, String(it[0]))
	Game.stat_add("purchases")
	Audio.play_at("cash", global_position, -6.0)
	var pl: Player = p as Player
	if pl and int(it[2]) > 0:
		pl.health = minf(pl.max_health, pl.health + float(it[2]))
	if pl and int(it[2]) < 0:
		match int(it[2]):
			-1: pl.reserve["9mm"] = int(pl.reserve.get("9mm", 0)) + 48
			-2: pl.reserve["shells"] = int(pl.reserve.get("shells", 0)) + 24
			-3: pl.give_weapon(WeaponData.SMG, 60)
			-4: pl.give_weapon(WeaponData.SHOTGUN, 12)
			-5:
				pl.max_health = 150.0
				pl.health = 150.0
		Game.notify("Bought %s. Scroll the mouse wheel to switch weapons, R to reload." % it[0], "info")
