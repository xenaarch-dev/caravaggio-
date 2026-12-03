# CARAVAGGIO: South Beach (Godot 4.7 port)

The open-world game rebuilt in Godot 4.7 on a real map: **South Beach, Miami Beach, Florida**, built from
OpenStreetMap. Every street, block and building footprint is real (2,061 buildings, 927 streets, Lummus Park,
Flamingo Park, Lincoln Road, Española Way, the beach and the bay). Businesses have invented names.

## Run it
1. Install **Godot 4.7.2** (standard build) from godotengine.org.
2. Open Godot, **Import** this `godot` folder, and let it finish importing (the first import takes a few minutes).
3. Press **F5** (or run `Run CARAVAGGIO.bat`, after setting the `GODOT` variable to your Godot exe).

Optional photo textures (CC0, Poly Haven): `powershell -ExecutionPolicy Bypass -File godot\tools\fetch_textures.ps1`,
then reopen the project. Without them the shaders draw procedural asphalt, concrete, sand, grass and stucco.

## Automated playtest
`Run QA playtest.bat` (or `Godot --path godot -- --qa`) plays the game by itself: boot, walk/sprint, curb steps,
jump, the ladder-on-truck rooftop climb, driving with cargo, swimming/diving, petting a cat (purr), dog fetch,
crowd roles, a conversation, traffic, the first mission, night lighting and an uncapped frame-rate test.
Screenshots and `report.json` land in `%APPDATA%\Godot\app_userdata\CARAVAGGIO\qa\`. Add `--only=ladder_truck,swim`
to run a subset.

## What is in it
- **World**: roads with clean intersections, raised sidewalks and curbs, lane paint, zebra crossings, traffic
  signals, walkable roofs with parapets, rooftop AC units and tanks, pools, piers, palms and shade trees,
  street lamps (real lights near you at night), beach umbrellas and lifeguard towers, Atlantic surf with foam,
  day/night cycle (1 game hour = 2 minutes).
- **Interaction**: carry anything (ladders, crates, cones, balls, bottles), throw, drop. Stand a ladder against a
  wall, or load it on a pickup, park against a building, climb onto the bed and stand it up there to reach roofs
  the ladder alone cannot. Mantle onto ledges and truck beds.
- **People**: tourists, shoppers, bankers in suits, joggers, beachgoers, clubbers who dance at night, the Ocean
  Kings in Flamingo Park, Los Manglares at the bay piers after dark, cops in pairs, and five friends (Nico,
  Mama Rosa, Inés, Dev, Marisol) who remember you, talk (OS voices) and give work. Ragdolls.
- **Animals**: procedural dogs and cats with shell fur; they sit, lie down, stretch, groom, scratch, sniff, shake
  off water, sleep at night, follow, fetch, purr, wag, roll over, and can be adopted.
- **Game**: 5 story missions, 5 side quests, 32 achievements, police with a red search zone, GTA-style minimap with
  GPS route, full map with waypoints, shops, saves, settings (FPS cap up to unlimited, VSync, quality, police,
  traffic, crowds, FOV), Xbox controller.

## Rebuilding data
- `tools/build_world.py` turns `data/south_beach_osm.json` into `assets/world/south_beach.glb`, `ground_mask.png`,
  `map.png` and `data/world.json`.
- `tools/bake_characters.mjs` converts the browser build's characters/vehicles into GLBs and bakes animations.
- `tools/api_check.py` checks scripts against Godot's class reference without running the engine.

## Using Claude with the editor
`addons/godot_mcp_enhanced` (MIT, PiMPStudios/Claude-GoDot-MCP) is included but disabled. Enable it in
Project > Project Settings > Plugins, then follow its README to connect Claude Code on this PC.

Credits: map data (c) OpenStreetMap contributors (ODbL 1.0); characters and vehicles as listed in `../docs/CREDITS.md`.
