class_name CombatHUD
extends Control
## Crosshair that opens with the real weapon spread, hit markers (white hit, gold headshot, red kill),
## ammo and reload, cover state, and red damage arcs pointing at whoever just hit you.

var player: Player
var _marker_t: float = 0.0
var _marker_kind: String = ""
var _damage_arcs: Array = []      # [{dir: Vector3 world, t: float}]
var _ammo: Label
var _weapon: Label
var _cover: Label
var _spread_px: float = 0.0

func setup(p: Player) -> void:
	player = p
	set_anchors_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_weapon = _label(20, Color(0.92, 0.92, 0.96))
	_ammo = _label(34, Color(1, 1, 1))
	_cover = _label(18, Color(0.6, 1.0, 0.75))
	_cover.text = "IN COVER"
	player.hit_confirmed.connect(_on_hit)
	player.damaged_from.connect(_on_damaged)

func _label(size: int, c: Color) -> Label:
	var l: Label = Label.new()
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", c)
	l.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.85))
	l.add_theme_constant_override("outline_size", 6)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(l)
	return l

func _on_hit(kind: String) -> void:
	_marker_kind = kind
	_marker_t = 0.32 if kind == "hit" else 0.5

func _on_damaged(from_pos: Vector3) -> void:
	_damage_arcs.append({"dir": from_pos - player.global_position, "t": 1.2})
	if _damage_arcs.size() > 6:
		_damage_arcs.pop_front()

func _process(delta: float) -> void:
	if player == null:
		return
	_marker_t = maxf(0.0, _marker_t - delta)
	for a: Dictionary in _damage_arcs:
		a["t"] = float(a["t"]) - delta
	_damage_arcs = _damage_arcs.filter(_alive_arc)
	var vs: Vector2 = get_viewport_rect().size
	var armed: bool = player.weapon != WeaponData.FISTS
	_weapon.visible = armed
	_ammo.visible = armed
	if armed:
		var d: Dictionary = WeaponData.def(player.weapon)
		var t: String = String(d["ammo_type"])
		_weapon.text = WeaponData.display_name(player.weapon) + ("   RELOADING" if player.reloading > 0.0 else "")
		_ammo.text = "%d  /  %d" % [int(player.mag.get(player.weapon, 0)), int(player.reserve.get(t, 0))]
		_ammo.position = Vector2(vs.x - 260.0, vs.y - 96.0)
		_ammo.size = Vector2(230, 40)
		_weapon.position = Vector2(vs.x - 260.0, vs.y - 124.0)
		_weapon.size = Vector2(230, 28)
		var cam: Camera3D = get_viewport().get_camera_3d()
		var fov: float = deg_to_rad(cam.fov if cam else 70.0)
		_spread_px = lerpf(_spread_px, tan(player.current_spread()) / tan(fov * 0.5) * vs.y * 0.5, 1.0 - exp(-20.0 * delta))
	_cover.visible = player.in_cover
	_cover.position = Vector2(vs.x * 0.5 - 60.0, vs.y * 0.5 + 60.0)
	_cover.size = Vector2(120, 24)
	_cover.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	queue_redraw()

func _alive_arc(a: Dictionary) -> bool:
	return float(a["t"]) > 0.0

func _draw() -> void:
	if player == null:
		return
	var vs: Vector2 = get_viewport_rect().size
	var c: Vector2 = vs * 0.5
	var aiming: bool = Input.is_action_pressed("aim") and player.weapon != WeaponData.FISTS and player.state == Player.State.NORMAL
	if aiming:
		var gap: float = 6.0 + _spread_px
		var col: Color = Color(1, 1, 1, 0.9)
		for dv: Vector2 in [Vector2(1, 0), Vector2(-1, 0), Vector2(0, 1), Vector2(0, -1)]:
			draw_line(c + dv * gap + Vector2(1, 1), c + dv * (gap + 10.0) + Vector2(1, 1), Color(0, 0, 0, 0.6), 3.0)
			draw_line(c + dv * gap, c + dv * (gap + 10.0), col, 2.0)
		draw_circle(c, 1.6, col)
		if player.weapon == WeaponData.SHOTGUN:
			draw_arc(c, gap + 4.0, 0.0, TAU, 32, Color(1, 1, 1, 0.35), 1.5)
	if _marker_t > 0.0:
		var a: float = clampf(_marker_t / 0.25, 0.0, 1.0)
		var mc: Color = Color(1, 1, 1, a)
		if _marker_kind == "head":
			mc = Color(1.0, 0.82, 0.25, a)
		elif _marker_kind == "kill":
			mc = Color(1.0, 0.18, 0.15, a)
		var s: float = 9.0 if _marker_kind == "hit" else 13.0
		for dv2: Vector2 in [Vector2(1, 1), Vector2(-1, 1), Vector2(1, -1), Vector2(-1, -1)]:
			draw_line(c + dv2 * 5.0, c + dv2 * (5.0 + s), mc, 2.5)
	# damage direction arcs around the screen centre, rotated into camera space
	var cam: Camera3D = get_viewport().get_camera_3d()
	if cam:
		for arc: Dictionary in _damage_arcs:
			var dir: Vector3 = arc["dir"]
			var local: Vector3 = cam.global_transform.basis.inverse() * dir
			var ang: float = atan2(local.x, -local.z) - PI * 0.5
			var al: float = clampf(float(arc["t"]), 0.0, 1.0)
			draw_arc(c, minf(vs.x, vs.y) * 0.22, ang - 0.32, ang + 0.32, 18, Color(0.95, 0.1, 0.08, 0.75 * al), 7.0)
	if player.reloading > 0.0 and player.weapon != WeaponData.FISTS:
		var total: float = float(WeaponData.def(player.weapon)["reload"])
		var f: float = 1.0 - player.reloading / maxf(total, 0.01)
		draw_arc(c, 16.0, -PI * 0.5, -PI * 0.5 + TAU * f, 32, Color(1, 1, 1, 0.8), 3.0)
