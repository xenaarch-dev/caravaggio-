class_name InteractSpot
extends Node3D
## A generic "press E here" point: a prompt and a callback. Used by street events and properties.

var prompt: String = "E  Interact"
var action: Callable
var reach: float = 2.6

static func make(parent: Node, pos: Vector3, text: String, cb: Callable, r: float = 2.6) -> InteractSpot:
	var s: InteractSpot = InteractSpot.new()
	s.prompt = text
	s.action = cb
	s.reach = r
	parent.add_child(s)
	s.global_position = pos
	return s

func _ready() -> void:
	add_to_group("interactable")
	set_meta("reach", reach)

func interact_prompt(_p: Node) -> String:
	return prompt

func interact(p: Node) -> void:
	if action.is_valid():
		action.call(p)
