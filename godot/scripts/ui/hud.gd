class_name HUD
extends CanvasLayer
## On-screen UI built in code: rotating minimap with blips and GPS route, money + time + wanted stars, health and
## breath, objectives, interaction prompts, subtitles, dialogue choices, toasts (achievements, money, missions),
## speedometer, FPS, full-screen map with waypoints, pause menu (settings, achievements, controls), loading screen.

var data: WorldData
var player: Player
var missions: Missions
var wanted: Wanted
var world: WorldBuilder
var map_tex: Texture2D
var root: Control
var minimap: Control
var mini_rect: TextureRect
var mini_mat: ShaderMaterial
var blips: Control
var lbl_money: Label
var lbl_time: Label
var lbl_stars: Label
var lbl_objective: Label
var lbl_mission: Label
var lbl_prompt: Label
var lbl_sub: Label
var lbl_choices: Label
var lbl_speed: Label
var lbl_fps: Label
var lbl_rep: Label
var bar_health: ProgressBar
var bar_breath: ProgressBar
var toast_box: VBoxContainer
var bigmap: Control
var bigmap_rect: TextureRect
var bigmap_blips: Control
var pause_menu: Control
var loading: Control
var loading_bar: ProgressBar
var loading_lbl: Label
var waypoint = Vector3.ZERO
var waypoint_label: String = ""
var route: PackedVector2Array = PackedVector2Array()
var _route_t: float = 0.0
var _sub_t: float = 0.0
var _map_zoom: float = 1.0
var _map_center = Vector2.ZERO
var _dragging: bool = false
var big_open: bool = false
const MINI_R := 118.0
const MINI_SCALE := 1.6   # pixels per metre on the minimap

func _ready() -> void:
	layer = 10
	process_mode = Node.PROCESS_MODE_ALWAYS
	root = Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(root)
	_build_loading()
	Game.hud = self

func _font_label(size: int, color: Color = Color.WHITE, outline: int = 6) -> Label:
	var l: Label = Label.new()
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.85))
	l.add_theme_constant_override("outline_size", outline)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l

# ---------------------------------------------------------------------------- loading
func _build_loading() -> void:
	loading = ColorRect.new()
	(loading as ColorRect).color = Color(0.06, 0.03, 0.1)
	loading.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.add_child(loading)
	var title = _font_label(96, Color(1.0, 0.42, 0.7), 0)
	title.text = "CARAVAGGIO"
	title.set_anchors_preset(Control.PRESET_CENTER)
	title.position = Vector2(-330, -160)
	loading.add_child(title)
	var sub = _font_label(26, Color(0.4, 0.95, 0.92), 0)
	sub.text = "SOUTH BEACH  ·  MIAMI BEACH, FLORIDA"
	sub.set_anchors_preset(Control.PRESET_CENTER)
	sub.position = Vector2(-250, -40)
	loading.add_child(sub)
	loading_bar = ProgressBar.new()
	loading_bar.set_anchors_preset(Control.PRESET_CENTER)
	loading_bar.position = Vector2(-300, 40)
	loading_bar.size = Vector2(600, 14)
	loading_bar.show_percentage = false
	loading.add_child(loading_bar)
	loading_lbl = _font_label(20, Color(0.85, 0.85, 0.9), 0)
	loading_lbl.set_anchors_preset(Control.PRESET_CENTER)
	loading_lbl.position = Vector2(-300, 66)
	loading.add_child(loading_lbl)
	var credit = _font_label(14, Color(0.6, 0.6, 0.65), 0)
	credit.text = "Streets and buildings from OpenStreetMap (c) OpenStreetMap contributors, ODbL. Businesses are fictional."
	credit.set_anchors_preset(Control.PRESET_CENTER_BOTTOM)
	credit.position = Vector2(-380, -40)
	loading.add_child(credit)

func set_loading(step: String, frac: float) -> void:
	if loading_lbl:
		loading_lbl.text = step
		loading_bar.value = frac * 100.0

func hide_loading() -> void:
	if loading:
		var tw = create_tween()
		tw.tween_property(loading, "modulate:a", 0.0, 0.8)
		tw.tween_callback(loading.queue_free)

# ---------------------------------------------------------------------------- build
func build(d: WorldData, p: Player, m: Missions, w: Wanted, wb: WorldBuilder) -> void:
	data = d
	player = p
	missions = m
	wanted = w
	world = wb
	if ResourceLoader.exists("res://assets/world/map.png"):
		map_tex = load("res://assets/world/map.png")
	_build_minimap()
	_build_top_right()
	_build_texts()
	_build_bigmap()
	_build_pause()
	var ch: CombatHUD = CombatHUD.new()
	ch.name = "CombatHUD"
	root.add_child(ch)
	ch.setup(p)
	Game.notified.connect(_on_notify)
	Game.achievement_unlocked.connect(_on_achievement)
	Game.subtitle.connect(_on_subtitle)
	Game.money_changed.connect(_on_money)
	Game.rep_changed.connect(_refresh_rep)
	if missions:
		missions.objective_changed.connect(_on_objective)
		missions.mission_changed.connect(_on_mission)
	var dlg = get_tree().get_first_node_in_group("dialogue")
	if dlg:
		dlg.choices_changed.connect(_on_choices)
	_refresh_money()

const MINI_SHADER := """
shader_type canvas_item;
uniform sampler2D map_tex : filter_linear_mipmap;
uniform vec2 center_uv = vec2(0.5);
uniform float rot = 0.0;
uniform vec2 span = vec2(0.1);
void fragment() {
	vec2 p = UV - 0.5;
	float r = length(p);
	if (r > 0.5) discard;
	float c = cos(rot), s = sin(rot);
	vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
	vec2 uv = center_uv + q * span;
	vec4 col = texture(map_tex, uv);
	if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) col = vec4(0.15, 0.36, 0.5, 1.0);
	float rim = smoothstep(0.47, 0.5, r);
	COLOR = mix(col * vec4(0.95, 0.95, 1.0, 1.0), vec4(0.05, 0.05, 0.08, 1.0), rim);
	COLOR.a = 0.94;
}
"""

func _build_minimap() -> void:
	minimap = Control.new()
	minimap.position = Vector2(28, 0)
	minimap.size = Vector2(MINI_R * 2, MINI_R * 2)
	minimap.anchor_top = 1.0
	minimap.anchor_bottom = 1.0
	minimap.offset_top = -MINI_R * 2 - 46
	minimap.offset_bottom = -46
	minimap.offset_left = 28
	minimap.offset_right = 28 + MINI_R * 2
	minimap.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(minimap)
	mini_rect = TextureRect.new()
	mini_rect.texture = map_tex
	mini_rect.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	mini_rect.size = minimap.size
	mini_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	mini_mat = ShaderMaterial.new()
	var sh: Shader = Shader.new()
	sh.code = MINI_SHADER
	mini_mat.shader = sh
	mini_mat.set_shader_parameter("map_tex", map_tex)
	mini_rect.material = mini_mat
	minimap.add_child(mini_rect)
	blips = Control.new()
	blips.size = minimap.size
	blips.mouse_filter = Control.MOUSE_FILTER_IGNORE
	blips.draw.connect(_draw_blips)
	minimap.add_child(blips)
	bar_health = ProgressBar.new()
	bar_health.show_percentage = false
	bar_health.anchor_top = 1.0
	bar_health.anchor_bottom = 1.0
	bar_health.offset_left = 28
	bar_health.offset_right = 28 + MINI_R * 2
	bar_health.offset_top = -38
	bar_health.offset_bottom = -30
	var sb: StyleBoxFlat = StyleBoxFlat.new()
	sb.bg_color = Color(0.35, 0.9, 0.45)
	bar_health.add_theme_stylebox_override("fill", sb)
	root.add_child(bar_health)
	bar_breath = ProgressBar.new()
	bar_breath.show_percentage = false
	bar_breath.anchor_top = 1.0
	bar_breath.anchor_bottom = 1.0
	bar_breath.offset_left = 28
	bar_breath.offset_right = 28 + MINI_R * 2
	bar_breath.offset_top = -26
	bar_breath.offset_bottom = -20
	var sb2: StyleBoxFlat = StyleBoxFlat.new()
	sb2.bg_color = Color(0.45, 0.8, 1.0)
	bar_breath.add_theme_stylebox_override("fill", sb2)
	bar_breath.max_value = 30.0
	root.add_child(bar_breath)

func _build_top_right() -> void:
	var box: VBoxContainer = VBoxContainer.new()
	box.anchor_left = 1.0
	box.anchor_right = 1.0
	box.offset_left = -420
	box.offset_right = -28
	box.offset_top = 20
	box.alignment = BoxContainer.ALIGNMENT_BEGIN
	box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(box)
	lbl_time = _font_label(26, Color(0.95, 0.95, 1.0))
	lbl_time.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	box.add_child(lbl_time)
	lbl_money = _font_label(38, Color(0.45, 1.0, 0.55))
	lbl_money.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	box.add_child(lbl_money)
	lbl_rep = _font_label(18, Color(1.0, 0.78, 0.45), 4)
	lbl_rep.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	box.add_child(lbl_rep)
	lbl_stars = _font_label(34, Color(1.0, 0.85, 0.3))
	lbl_stars.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	box.add_child(lbl_stars)
	lbl_fps = _font_label(16, Color(0.8, 0.8, 0.8), 3)
	lbl_fps.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	box.add_child(lbl_fps)

func _build_texts() -> void:
	lbl_mission = _font_label(28, Color(1.0, 0.75, 0.3))
	lbl_mission.position = Vector2(30, 24)
	root.add_child(lbl_mission)
	lbl_objective = _font_label(22, Color.WHITE)
	lbl_objective.position = Vector2(30, 60)
	lbl_objective.size = Vector2(760, 120)
	lbl_objective.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	root.add_child(lbl_objective)
	lbl_prompt = _font_label(24, Color(1, 1, 1))
	lbl_prompt.anchor_left = 0.5
	lbl_prompt.anchor_right = 0.5
	lbl_prompt.anchor_top = 1.0
	lbl_prompt.anchor_bottom = 1.0
	lbl_prompt.offset_left = -500
	lbl_prompt.offset_right = 500
	lbl_prompt.offset_top = -250
	lbl_prompt.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	root.add_child(lbl_prompt)
	lbl_sub = _font_label(28, Color(1, 1, 0.92))
	lbl_sub.anchor_left = 0.5
	lbl_sub.anchor_right = 0.5
	lbl_sub.anchor_top = 1.0
	lbl_sub.anchor_bottom = 1.0
	lbl_sub.offset_left = -640
	lbl_sub.offset_right = 640
	lbl_sub.offset_top = -170
	lbl_sub.offset_bottom = -100
	lbl_sub.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	lbl_sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	root.add_child(lbl_sub)
	lbl_choices = _font_label(24, Color(0.6, 1.0, 0.95))
	lbl_choices.anchor_left = 0.5
	lbl_choices.anchor_right = 0.5
	lbl_choices.anchor_top = 0.5
	lbl_choices.anchor_bottom = 0.5
	lbl_choices.offset_left = 120
	lbl_choices.offset_top = 40
	root.add_child(lbl_choices)
	lbl_speed = _font_label(40, Color(1, 1, 1))
	lbl_speed.anchor_left = 1.0
	lbl_speed.anchor_right = 1.0
	lbl_speed.anchor_top = 1.0
	lbl_speed.anchor_bottom = 1.0
	lbl_speed.offset_left = -300
	lbl_speed.offset_right = -40
	lbl_speed.offset_top = -100
	lbl_speed.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	root.add_child(lbl_speed)
	toast_box = VBoxContainer.new()
	toast_box.anchor_left = 0.5
	toast_box.anchor_right = 0.5
	toast_box.offset_left = -330
	toast_box.offset_right = 330
	toast_box.offset_top = 24
	toast_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(toast_box)

# ---------------------------------------------------------------------------- per frame
func _process(delta: float) -> void:
	if player == null:
		return
	var h: int = int(Game.hours)
	var m: int = int((Game.hours - h) * 60.0)
	lbl_time.text = "%02d:%02d  ·  Day %d" % [h, m, Game.day]
	var lvl = wanted.level if wanted else 0
	var cap = wanted.cap() if wanted else 0
	lbl_stars.text = "★".repeat(lvl) + "☆".repeat(maxi(0, cap - lvl)) if lvl > 0 else ""
	lbl_fps.visible = bool(Game.settings.show_fps)
	if lbl_fps.visible:
		lbl_fps.text = "%d FPS" % Engine.get_frames_per_second()
	bar_health.value = player.health
	bar_breath.visible = player.breath < 29.5
	bar_breath.value = player.breath
	lbl_prompt.text = player.interact_text if player.state != Player.State.VEHICLE else "F  Get out    H  Horn    Space  Handbrake"
	if player.vehicle:
		lbl_speed.text = "%d km/h" % int(player.vehicle.get("speed_kmh"))
	else:
		lbl_speed.text = ""
	_sub_t -= delta
	if _sub_t <= 0.0:
		lbl_sub.text = ""
	_update_minimap()
	_route_t -= delta
	if _route_t <= 0.0:
		_route_t = 1.5
		_update_route()
	if Input.is_action_just_pressed("map"):
		toggle_bigmap()
	if Input.is_action_just_pressed("pause"):
		if big_open:
			toggle_bigmap()
		else:
			toggle_pause()
	if Input.is_action_just_pressed("debug_overlay"):
		Game.set_setting("show_fps", not Game.settings.show_fps)
	if big_open:
		bigmap_blips.queue_redraw()

func _player_xz() -> Vector2:
	var p = player.global_position
	if player.vehicle:
		p = (player.vehicle as Node3D).global_position
	return Vector2(p.x, p.z)

func _world_to_uv(p: Vector2) -> Vector2:
	var b = data.bounds
	return (p - b.position) / b.size

func _update_minimap() -> void:
	if mini_mat == null:
		return
	var cam_yaw = player.cam.yaw if player.cam else 0.0
	var b = data.bounds
	var span: Vector2 = Vector2(MINI_R * 2.0 / MINI_SCALE / b.size.x, MINI_R * 2.0 / MINI_SCALE / b.size.y)
	mini_mat.set_shader_parameter("center_uv", _world_to_uv(_player_xz()))
	mini_mat.set_shader_parameter("rot", -cam_yaw)
	mini_mat.set_shader_parameter("span", span)
	blips.queue_redraw()

func _mini_pos(world_xz: Vector2) -> Vector2:
	var rel = (world_xz - _player_xz()) * MINI_SCALE
	var yaw = player.cam.yaw if player.cam else 0.0
	var c: float = cos(yaw)
	var s: float = sin(yaw)
	var r: Vector2 = Vector2(c * rel.x - s * rel.y, s * rel.x + c * rel.y)
	return Vector2(MINI_R, MINI_R) + r

func _clamp_r(p: Vector2, r: float) -> Vector2:
	var c: Vector2 = Vector2(MINI_R, MINI_R)
	var d = p - c
	if d.length() > r:
		return c + d.normalized() * r
	return p

func _draw_blips() -> void:
	if player == null:
		return
	# GPS route
	if route.size() >= 2:
		var pts: PackedVector2Array = PackedVector2Array()
		for q in route:
			pts.append(_mini_pos(q))
		blips.draw_polyline(pts, Color(0.75, 0.45, 1.0, 0.95), 5.0, true)
	# search zone
	if wanted and wanted.level > 0:
		var zc = _mini_pos(Vector2(wanted.search_center.x, wanted.search_center.z))
		blips.draw_circle(zc, wanted.search_radius * MINI_SCALE, Color(1, 0.1, 0.1, 0.18 + 0.08 * sin(Time.get_ticks_msec() * 0.008)))
	# mission givers
	if missions:
		for gb: Dictionary in missions.giver_blips():
			var gp: Vector3 = gb["pos"]
			var p = _clamp_r(_mini_pos(Vector2(gp.x, gp.z)), MINI_R - 8)
			blips.draw_circle(p, 8, Color(1.0, 0.8, 0.2) if gb["story"] else Color(0.4, 0.85, 1.0))
		if missions.marker != Vector3.ZERO:
			var mp = _clamp_r(_mini_pos(Vector2(missions.marker.x, missions.marker.z)), MINI_R - 8)
			blips.draw_circle(mp, 9, Color(1.0, 0.85, 0.15))
			blips.draw_arc(mp, 12, 0, TAU, 24, Color(0, 0, 0), 2.0)
	if waypoint != Vector3.ZERO:
		var wp = _clamp_r(_mini_pos(Vector2(waypoint.x, waypoint.z)), MINI_R - 8)
		blips.draw_circle(wp, 8, Color(0.8, 0.45, 1.0))
	# generic blips: properties for sale / owned, stunt ramps, events (nodes in group "map_blip")
	for bn: Node in get_tree().get_nodes_in_group("map_blip"):
		var b3: Node3D = bn as Node3D
		if b3 == null:
			continue
		var bp = _mini_pos(Vector2(b3.global_position.x, b3.global_position.z))
		if bp.distance_to(Vector2(MINI_R, MINI_R)) < MINI_R - 6:
			var bc: Color = bn.get_meta("blip_color", Color(1, 1, 1))
			blips.draw_rect(Rect2(bp - Vector2(5, 5), Vector2(10, 10)), Color(0, 0, 0, 0.8))
			blips.draw_rect(Rect2(bp - Vector2(4, 4), Vector2(8, 8)), bc)
	# vehicles and people nearby
	for v: Node in get_tree().get_nodes_in_group("vehicle"):
		var vp = _mini_pos(Vector2((v as Node3D).global_position.x, (v as Node3D).global_position.z))
		if vp.distance_to(Vector2(MINI_R, MINI_R)) < MINI_R - 4 and v != player.vehicle:
			var col = Color(0.3, 0.55, 1.0) if v.get("vid") == "police" else Color(0.85, 0.85, 0.85, 0.7)
			blips.draw_rect(Rect2(vp - Vector2(3, 3), Vector2(6, 6)), col)
	for n: Node in get_tree().get_nodes_in_group("npc"):
		var npc: NPC = n as NPC
		if npc == null or npc.state == NPC.S.DEAD:
			continue
		if npc.role in ["cop", "gang", "cartel", "friend"] or npc.hostile:
			var np = _mini_pos(Vector2(npc.global_position.x, npc.global_position.z))
			if np.distance_to(Vector2(MINI_R, MINI_R)) < MINI_R - 4:
				var col2 = Color(0.25, 0.5, 1.0) if npc.role == "cop" else (Color(1, 0.25, 0.25) if npc.hostile else (Color(0.4, 1.0, 0.5) if npc.role == "friend" else Color(1.0, 0.6, 0.2)))
				blips.draw_circle(np, 4.5, col2)
	# player arrow (points up = camera forward)
	var c: Vector2 = Vector2(MINI_R, MINI_R)
	var face = player.model.rotation.y if player.model else 0.0
	var yaw = player.cam.yaw if player.cam else 0.0
	var a = -(face - yaw)
	var tri: PackedVector2Array = PackedVector2Array([c + Vector2(0, -11).rotated(a), c + Vector2(7, 8).rotated(a), c + Vector2(-7, 8).rotated(a)])
	blips.draw_colored_polygon(tri, Color(1, 1, 1))
	blips.draw_polyline(PackedVector2Array([tri[0], tri[1], tri[2], tri[0]]), Color(0, 0, 0), 1.5)
	# north marker
	var n_dir = Vector2(0, -1).rotated(yaw)
	blips.draw_string(ThemeDB.fallback_font, c + n_dir * (MINI_R - 14) - Vector2(5, -6), "N", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color(1, 1, 1))

func _update_route() -> void:
	var goal = Vector3.ZERO
	if missions and missions.marker != Vector3.ZERO:
		goal = missions.marker
	elif waypoint != Vector3.ZERO:
		goal = waypoint
	if goal == Vector3.ZERO:
		route = PackedVector2Array()
		return
	var me = _player_xz()
	var g2: Vector2 = Vector2(goal.x, goal.z)
	if me.distance_to(g2) < 30.0:
		route = PackedVector2Array([me, g2])
		return
	var nodes = data.route(me, g2)
	var pts: PackedVector2Array = PackedVector2Array([me])
	for i in nodes:
		pts.append(data.nodes[i])
	pts.append(g2)
	route = pts

func set_waypoint(p: Vector3, label: String = "") -> void:
	waypoint = p
	waypoint_label = label
	_route_t = 0.0
	if label != "":
		_on_notify("Waypoint: " + label, "info")

func _on_money(_c: int, _b: int) -> void:
	_refresh_money()

func _on_objective(t: String) -> void:
	lbl_objective.text = t

func _on_mission(t: String) -> void:
	lbl_mission.text = t

func _refresh_money() -> void:
	lbl_money.text = "$%s" % _commas(Game.cash)
	_refresh_rep(Game.rep(), Game.rep_level())

func _refresh_rep(r: int, lv: int) -> void:
	if lbl_rep == null:
		return
	var nxt: String = ""
	if lv + 1 < Game.REP_LEVELS.size():
		nxt = "  %d/%d" % [r, int(Game.REP_LEVELS[lv + 1])]
	lbl_rep.text = "%s%s" % [Game.rep_title().to_upper(), nxt]

func _commas(n: int) -> String:
	var s: String = str(absi(n))
	var out: String = ""
	while s.length() > 3:
		out = "," + s.substr(s.length() - 3) + out
		s = s.substr(0, s.length() - 3)
	return ("-" if n < 0 else "") + s + out

# ---------------------------------------------------------------------------- messages
func _on_subtitle(speaker: String, text: String, secs: float) -> void:
	lbl_sub.text = ("%s: %s" % [speaker, text]) if speaker != "" else text
	_sub_t = secs

func _on_choices(options: Array) -> void:
	var t: String = ""
	for i in options.size():
		t += "%d  %s\n" % [i + 1, options[i]]
	lbl_choices.text = t

func _on_notify(text: String, kind: String) -> void:
	if kind == "wasted":
		var w = _font_label(110, Color(0.85, 0.1, 0.12), 10)
		w.text = "WASTED"
		w.set_anchors_preset(Control.PRESET_CENTER)
		w.position = Vector2(-260, -90)
		root.add_child(w)
		var tw = create_tween()
		tw.tween_interval(3.5)
		tw.tween_property(w, "modulate:a", 0.0, 1.0)
		tw.tween_callback(w.queue_free)
		return
	var panel: PanelContainer = PanelContainer.new()
	var sb: StyleBoxFlat = StyleBoxFlat.new()
	sb.bg_color = {"mission": Color(0.25, 0.12, 0.02, 0.85), "money": Color(0.03, 0.2, 0.08, 0.8), "achievement": Color(0.2, 0.05, 0.25, 0.9),
		"wanted": Color(0.3, 0.02, 0.02, 0.85), "friend": Color(0.03, 0.18, 0.2, 0.85),
		"event": Color(0.28, 0.08, 0.12, 0.88), "rep": Color(0.25, 0.16, 0.03, 0.85)}.get(kind, Color(0.05, 0.05, 0.08, 0.75))
	sb.corner_radius_top_left = 8
	sb.corner_radius_top_right = 8
	sb.corner_radius_bottom_left = 8
	sb.corner_radius_bottom_right = 8
	sb.content_margin_left = 16
	sb.content_margin_right = 16
	sb.content_margin_top = 8
	sb.content_margin_bottom = 8
	panel.add_theme_stylebox_override("panel", sb)
	var l = _font_label(22, Color.WHITE, 2)
	l.text = text
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	panel.add_child(l)
	toast_box.add_child(panel)
	if toast_box.get_child_count() > 4:
		toast_box.get_child(0).queue_free()
	var tw = create_tween()
	tw.tween_interval(3.8 if kind != "achievement" else 6.0)
	tw.tween_property(panel, "modulate:a", 0.0, 0.6)
	tw.tween_callback(panel.queue_free)

func _on_achievement(id: String) -> void:
	var a: Array = Game.ACHIEVEMENTS.get(id, [id, ""])
	Audio.play_ui("achievement")
	_on_notify("🏆  ACHIEVEMENT UNLOCKED\n%s — %s" % [a[0], a[1]], "achievement")

# ---------------------------------------------------------------------------- full map
func _build_bigmap() -> void:
	bigmap = ColorRect.new()
	(bigmap as ColorRect).color = Color(0.03, 0.05, 0.08, 0.96)
	bigmap.set_anchors_preset(Control.PRESET_FULL_RECT)
	bigmap.visible = false
	bigmap.mouse_filter = Control.MOUSE_FILTER_STOP
	root.add_child(bigmap)
	bigmap_rect = TextureRect.new()
	bigmap_rect.texture = map_tex
	bigmap_rect.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	bigmap_rect.stretch_mode = TextureRect.STRETCH_SCALE
	bigmap_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	bigmap.add_child(bigmap_rect)
	bigmap_blips = Control.new()
	bigmap_blips.set_anchors_preset(Control.PRESET_FULL_RECT)
	bigmap_blips.mouse_filter = Control.MOUSE_FILTER_IGNORE
	bigmap_blips.draw.connect(_draw_bigmap)
	bigmap.add_child(bigmap_blips)
	var help = _font_label(20, Color(0.9, 0.9, 0.95))
	help.text = "SOUTH BEACH  ·  Click: set waypoint   Right click: clear   Wheel: zoom   Drag: pan   M / Esc: close"
	help.position = Vector2(30, 20)
	bigmap.add_child(help)
	bigmap.gui_input.connect(_bigmap_input)

func _map_px_per_m() -> float:
	var vs = root.get_viewport_rect().size
	var b = data.bounds
	return minf(vs.x / b.size.x, vs.y / b.size.y) * _map_zoom

func _map_to_screen(p: Vector2) -> Vector2:
	var vs = root.get_viewport_rect().size
	return vs * 0.5 + (p - _map_center) * _map_px_per_m()

func _screen_to_map(s: Vector2) -> Vector2:
	var vs = root.get_viewport_rect().size
	return _map_center + (s - vs * 0.5) / _map_px_per_m()

func _layout_bigmap() -> void:
	var b = data.bounds
	var tl = _map_to_screen(b.position)
	var br = _map_to_screen(b.end)
	bigmap_rect.position = tl
	bigmap_rect.size = br - tl

func toggle_bigmap() -> void:
	big_open = not big_open
	bigmap.visible = big_open
	if big_open:
		_map_center = _player_xz()
		_map_zoom = 2.2
		_layout_bigmap()
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
		get_tree().paused = true
	else:
		if not pause_menu.visible:
			get_tree().paused = false
			if not Game.qa_mode:
				Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _bigmap_input(e: InputEvent) -> void:
	if e is InputEventMouseButton:
		var mb: InputEventMouseButton = e as InputEventMouseButton
		if mb.pressed and mb.button_index == MOUSE_BUTTON_WHEEL_UP:
			_map_zoom = minf(_map_zoom * 1.15, 12.0)
		elif mb.pressed and mb.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			_map_zoom = maxf(_map_zoom / 1.15, 0.8)
		elif mb.button_index == MOUSE_BUTTON_LEFT:
			if mb.pressed:
				_dragging = false
			elif not _dragging:
				var p = _screen_to_map(mb.position)
				set_waypoint(Vector3(p.x, 0, p.y), "marked on map")
		elif mb.pressed and mb.button_index == MOUSE_BUTTON_RIGHT:
			waypoint = Vector3.ZERO
			route = PackedVector2Array()
		_layout_bigmap()
	elif e is InputEventMouseMotion and (e as InputEventMouseMotion).button_mask & MOUSE_BUTTON_MASK_LEFT:
		_dragging = true
		_map_center -= (e as InputEventMouseMotion).relative / _map_px_per_m()
		_layout_bigmap()

func _draw_bigmap() -> void:
	if route.size() >= 2:
		var pts: PackedVector2Array = PackedVector2Array()
		for q in route:
			pts.append(_map_to_screen(q))
		bigmap_blips.draw_polyline(pts, Color(0.75, 0.45, 1.0), 4.0, true)
	if missions:
		for gb: Dictionary in missions.giver_blips():
			var gp: Vector3 = gb["pos"]
			var sp = _map_to_screen(Vector2(gp.x, gp.z))
			bigmap_blips.draw_circle(sp, 9, Color(1.0, 0.8, 0.2) if gb["story"] else Color(0.4, 0.85, 1.0))
			bigmap_blips.draw_string(ThemeDB.fallback_font, sp + Vector2(12, 6), String(gb["label"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color.WHITE)
		if missions.marker != Vector3.ZERO:
			bigmap_blips.draw_circle(_map_to_screen(Vector2(missions.marker.x, missions.marker.z)), 10, Color(1.0, 0.85, 0.15))
	if waypoint != Vector3.ZERO:
		bigmap_blips.draw_circle(_map_to_screen(Vector2(waypoint.x, waypoint.z)), 9, Color(0.8, 0.45, 1.0))
	if wanted and wanted.level > 0:
		bigmap_blips.draw_circle(_map_to_screen(Vector2(wanted.search_center.x, wanted.search_center.z)), wanted.search_radius * _map_px_per_m(), Color(1, 0.1, 0.1, 0.25))
	var pp = _map_to_screen(_player_xz())
	bigmap_blips.draw_circle(pp, 8, Color.WHITE)
	bigmap_blips.draw_arc(pp, 11, 0, TAU, 24, Color(0, 0, 0), 2.0)
	# street names for the main roads
	var named = {}
	for e: Dictionary in data.edges:
		var n: String = String(e.get("n", ""))
		if n == "" or named.has(n) or String(e.get("h", "")) not in ["trunk", "primary", "secondary", "tertiary"]:
			continue
		named[n] = true
		var poly: PackedVector2Array = e["poly"]
		var mid = poly[poly.size() / 2]
		bigmap_blips.draw_string(ThemeDB.fallback_font, _map_to_screen(mid), n, HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color(1, 1, 1, 0.8))

# ---------------------------------------------------------------------------- pause menu
func _btn(text: String, cb: Callable, parent: Container, color: Color = Color(0.18, 0.12, 0.25)) -> Button:
	var b: Button = Button.new()
	b.text = text
	b.custom_minimum_size = Vector2(420, 52)
	b.add_theme_font_size_override("font_size", 22)
	var sb: StyleBoxFlat = StyleBoxFlat.new()
	sb.bg_color = color
	sb.corner_radius_top_left = 6
	sb.corner_radius_top_right = 6
	sb.corner_radius_bottom_left = 6
	sb.corner_radius_bottom_right = 6
	b.add_theme_stylebox_override("normal", sb)
	var sbh: StyleBoxFlat = sb.duplicate() as StyleBoxFlat
	sbh.bg_color = color.lightened(0.25)
	b.add_theme_stylebox_override("hover", sbh)
	b.add_theme_stylebox_override("focus", sbh)
	b.pressed.connect(cb)
	parent.add_child(b)
	return b

var _settings_box: VBoxContainer
var _ach_box: VBoxContainer
var _controls_box: Label

func _build_pause() -> void:
	pause_menu = ColorRect.new()
	(pause_menu as ColorRect).color = Color(0.03, 0.02, 0.06, 0.82)
	pause_menu.set_anchors_preset(Control.PRESET_FULL_RECT)
	pause_menu.visible = false
	root.add_child(pause_menu)
	var hb: HBoxContainer = HBoxContainer.new()
	hb.set_anchors_preset(Control.PRESET_FULL_RECT)
	hb.offset_left = 80
	hb.offset_top = 80
	hb.add_theme_constant_override("separation", 60)
	pause_menu.add_child(hb)
	var col: VBoxContainer = VBoxContainer.new()
	col.add_theme_constant_override("separation", 12)
	hb.add_child(col)
	var title = _font_label(64, Color(1.0, 0.42, 0.7), 0)
	title.text = "PAUSED"
	col.add_child(title)
	_btn("RESUME", toggle_pause, col, Color(0.1, 0.3, 0.2))
	_btn("SAVE & QUIT", _save_quit, col, Color(0.45, 0.08, 0.1))
	_btn("SETTINGS", _show_panel.bind("settings"), col)
	_btn("ACHIEVEMENTS", _show_panel.bind("achievements"), col)
	_btn("CONTROLS", _show_panel.bind("controls"), col)
	_btn("ABANDON MISSION", _abandon, col)
	var right: ScrollContainer = ScrollContainer.new()
	right.custom_minimum_size = Vector2(900, 860)
	hb.add_child(right)
	var stack: VBoxContainer = VBoxContainer.new()
	right.add_child(stack)
	_settings_box = VBoxContainer.new()
	_settings_box.add_theme_constant_override("separation", 8)
	stack.add_child(_settings_box)
	_ach_box = VBoxContainer.new()
	stack.add_child(_ach_box)
	_controls_box = _font_label(20, Color(0.9, 0.9, 0.95), 2)
	_controls_box.text = """ON FOOT   W A S D move · Shift sprint · Alt walk · Ctrl crouch · Space jump / climb onto ledges
          E interact (pick up, pet, talk, climb ladder) · Q drop / lay ladder down · G throw (or take a placed ladder)
          LMB punch · RMB + LMB shoot (pistol) · mouse wheel switch fists / pistol · T photo · V first person
CARRYING  E next to a wall = stand the ladder up (works on a truck bed) · Q on a truck bed = strap it down
LADDERS   E at the foot to climb · W / S up and down · W at the top climbs onto the roof · Space lets go
SWIMMING  W A S D swim · Shift fast crawl · Q / Ctrl dive · breath bar under the map
DRIVING   W gas · S brake / reverse · A D steer · Space handbrake · H horn · F get in / out
TALKING   1 2 3 choose a reply · Enter skip a line
MAP       M / Tab full map (click to set a GPS waypoint) · Esc pause · F3 FPS counter
CONTROLLER  left stick move · right stick camera · A jump · X interact · Y vehicle · RB throw · RT/LT shoot/aim"""
	stack.add_child(_controls_box)
	_show_panel("settings")

func _show_panel(which: String) -> void:
	_settings_box.visible = which == "settings"
	_ach_box.visible = which == "achievements"
	_controls_box.visible = which == "controls"
	if which == "settings":
		_build_settings()
	elif which == "achievements":
		_build_achievements()

func _cycle_row(label: String, key: String, values: Array, names: Array) -> void:
	var hb: HBoxContainer = HBoxContainer.new()
	var l = _font_label(22, Color.WHITE, 2)
	l.text = label
	l.custom_minimum_size = Vector2(300, 0)
	hb.add_child(l)
	var b: Button = Button.new()
	var idx = values.find(Game.settings[key])
	b.text = String(names[maxi(idx, 0)])
	b.custom_minimum_size = Vector2(300, 44)
	b.add_theme_font_size_override("font_size", 20)
	b.pressed.connect(_cycle_pressed.bind(b, key, values, names))
	hb.add_child(b)
	_settings_box.add_child(hb)

func _cycle_pressed(b: Button, key: String, values: Array, names: Array) -> void:
	var i = (values.find(Game.settings[key]) + 1) % values.size()
	Game.set_setting(key, values[i])
	b.text = String(names[i])

func _abandon() -> void:
	if missions:
		missions.abandon()
	toggle_pause()

func _build_settings() -> void:
	for c in _settings_box.get_children():
		c.queue_free()
	var h = _font_label(36, Color(0.4, 0.95, 0.92), 0)
	h.text = "SETTINGS"
	_settings_box.add_child(h)
	_cycle_row("Frame rate cap", "fps_cap", [0, 60, 120, 144, 165, 240, 360], ["Unlimited", "60", "120", "144", "165", "240", "360"])
	_cycle_row("VSync", "vsync", [false, true], ["Off (lowest latency)", "On (no tearing)"])
	_cycle_row("Graphics", "quality", ["low", "medium", "high", "ultra"], ["Low", "Medium", "High", "Ultra"])
	_cycle_row("Police", "police", ["few", "normal", "off"], ["Few (relaxed)", "Normal", "Off"])
	_cycle_row("Difficulty", "difficulty", ["relaxed", "normal"], ["Relaxed", "Normal"])
	_cycle_row("Traffic", "traffic", [6, 10, 14, 20, 28], ["Light", "Some", "Normal", "Busy", "Rush hour"])
	_cycle_row("Crowds", "crowd", [16, 26, 36, 50, 70], ["Quiet", "Some", "Normal", "Busy", "Spring break"])
	_cycle_row("Ragdolls", "ragdoll", [true, false], ["On", "Off"])
	_cycle_row("FPS counter", "show_fps", [true, false], ["On", "Off"])
	_cycle_row("Field of view", "fov", [60.0, 70.0, 80.0, 90.0], ["60", "70", "80", "90"])
	_cycle_row("Volume", "volume", [0.0, 0.3, 0.6, 0.8, 1.0], ["Mute", "30%", "60%", "80%", "100%"])
	var note = _font_label(16, Color(0.7, 0.7, 0.75), 0)
	note.text = "Smoothness: the game runs physics at 120 Hz with interpolation, so motion stays smooth at any frame rate.\nUnlimited + VSync off lets the GPU render as many frames as it can; your monitor still shows at most its refresh rate (e.g. 144 Hz)."
	note.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	note.custom_minimum_size = Vector2(800, 0)
	_settings_box.add_child(note)

func _build_achievements() -> void:
	for c in _ach_box.get_children():
		c.queue_free()
	var h = _font_label(36, Color(1.0, 0.8, 0.3), 0)
	h.text = "ACHIEVEMENTS  %d / %d" % [Game.unlocked.size(), Game.ACHIEVEMENTS.size()]
	_ach_box.add_child(h)
	for id: String in Game.ACHIEVEMENTS:
		var a: Array = Game.ACHIEVEMENTS[id]
		var got = Game.unlocked.has(id)
		var l = _font_label(20, Color(1.0, 0.9, 0.5) if got else Color(0.6, 0.6, 0.65), 2)
		l.text = ("🏆 " if got else "🔒 ") + "%s — %s" % [a[0], a[1]]
		_ach_box.add_child(l)

func toggle_pause() -> void:
	var on = not pause_menu.visible
	pause_menu.visible = on
	get_tree().paused = on
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE if on else (Input.MOUSE_MODE_CAPTURED if not Game.qa_mode else Input.MOUSE_MODE_VISIBLE)
	if on:
		_show_panel("settings")

func _save_quit() -> void:
	Game.save_game()
	get_tree().quit()
