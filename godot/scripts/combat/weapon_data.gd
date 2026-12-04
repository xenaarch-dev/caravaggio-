class_name WeaponData
extends RefCounted
## Weapon definitions. Damage is per projectile; the shotgun fires `pellets` of them.
## spread: radians of cone at rest; bloom: added per shot (decays); move_spread: added at full sprint.
## trauma: camera shake added per shot (game-feel tiers: small 0.12-0.2, medium 0.35, large 0.6+).

const FISTS := 0
const PISTOL := 1
const SMG := 2
const SHOTGUN := 3

const DEFS := {
	FISTS: {"name": "Fists", "auto": false},
	PISTOL: {"name": "Pistol", "auto": false, "damage": 34.0, "rate": 0.2, "mag": 12, "reload": 1.35, "range": 160.0,
		"spread": 0.006, "bloom": 0.012, "move_spread": 0.03, "pellets": 1, "recoil": 0.028, "trauma": 0.12,
		"impulse": 7.0, "sound": "pistol", "ammo_type": "9mm", "price": 0},
	SMG: {"name": "SMG", "auto": true, "damage": 19.0, "rate": 0.075, "mag": 30, "reload": 1.8, "range": 120.0,
		"spread": 0.016, "bloom": 0.007, "move_spread": 0.04, "pellets": 1, "recoil": 0.014, "trauma": 0.07,
		"impulse": 4.5, "sound": "smg", "ammo_type": "9mm", "price": 2500},
	SHOTGUN: {"name": "Shotgun", "auto": false, "damage": 13.0, "rate": 0.85, "mag": 6, "reload": 2.6, "range": 45.0,
		"spread": 0.075, "bloom": 0.0, "move_spread": 0.02, "pellets": 9, "recoil": 0.09, "trauma": 0.38,
		"impulse": 5.5, "sound": "shotgun", "ammo_type": "shells", "price": 4200},
}

## Melee combo chain: jab, cross, hook, uppercut. Hits inside `window` seconds of the last one continue the chain.
const COMBO := [
	{"damage": 10.0, "push": 3.0, "lift": 0.8, "cd": 0.28, "trauma": 0.1, "stop": 0},
	{"damage": 13.0, "push": 4.0, "lift": 1.0, "cd": 0.3, "trauma": 0.14, "stop": 0},
	{"damage": 18.0, "push": 6.0, "lift": 1.4, "cd": 0.38, "trauma": 0.22, "stop": 1},
	{"damage": 30.0, "push": 9.0, "lift": 4.5, "cd": 0.6, "trauma": 0.4, "stop": 2},
]
const COMBO_WINDOW := 0.7

static func def(w: int) -> Dictionary:
	return DEFS.get(w, DEFS[FISTS])

static func display_name(w: int) -> String:
	return String(def(w)["name"])
