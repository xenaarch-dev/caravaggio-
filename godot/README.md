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
crowd roles, a conversation, traffic, the first mission, night lighting, gunplay until a car explodes, a punch
combo, knocking over a fire hydrant, the stunt/property/daily systems, neon on Ocean Drive at night, and an
uncapped frame-rate test.
Screenshots and `report.json` land in `%APPDATA%\Godot\app_userdata\CARAVAGGIO\qa\`. Add `--only=ladder_truck,swim`
to run a subset.

## Checks without playing
`Run checks.bat` runs two headless checks: every script compiles with the autoloads registered, and the booted
scene has a camera, lights and visible meshes (scripts from awesome-gamedev-agent-skills, Apache-2.0, see CREDITS.md).

## What is in it
- **Architecture**: ten Miami Beach styles chosen per building from its street, height, use and footprint:
  Art Deco apartments and hotels (eyebrow ledges over every window row, stepped crowns, a central pylon with
  the hotel's name in neon), Streamline Moderne (rounded corners, ribbon windows, speed bands, portholes),
  Mediterranean Revival (barrel-tile hip roofs, arched windows, shutters, wrought-iron balconettes, arcades on
  Española Way), MiMo slabs and glass condos (balconies with glass rails), storefronts with canvas awnings,
  churches with bell towers, parking garages. 24 palettes, 8 window variants per style, sun bleaching and
  streaks, lit rooms and roll-down shutters at night.
- **South Florida ground cover**: sea oats on the dunes, sea grape at the beach edge, bougainvillea over
  Mediterranean walls, red mangroves with prop roots on the bay, saw palmettos in the parks.
- **Street furniture you can smash**: yellow fire hydrants (they geyser and launch whoever stands on them),
  parking pay stations (loose change), newspaper boxes, trash cans, lit bus shelters. Cars plough through them.
- **Combat**: pistol, SMG and pump shotgun with real spread, bloom, recoil, reloads and distance falloff;
  headshots; muzzle flashes, tracers, sparks, dust, blood, bullet holes; hit markers and damage-direction arcs;
  hit-stop and trauma camera shake; a four-hit punch combo (jab, cross, hook, uppercut); crouch behind cover;
  enemies who see you (view cone, line of sight, darkness), warn, react after a human delay, hunt your last
  known position and give up. Cars crumple where they hit, smoke, catch fire and explode into charred wrecks.
- **Things to do between missions**: street events (purse snatcher, car fire with a trapped driver, lost
  tourist, a found wallet, Ocean Kings ambush), 10 stunt ramps with slow-motion unique jumps, buyable Ocean
  Drive hotels and a garage that pay daily and act as safehouses, three daily challenges, street reputation
  from Tourist to Legend of South Beach that gates property.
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
- **Controls added**: mouse wheel switches weapons, R reloads, hold RMB to aim, crouch (C/Ctrl) next to a wall
  or low object to take cover, key 2 cycles items at a sports-shop gun counter.
- **Game**: 5 story missions, 5 side quests, 41 achievements, police with a red search zone, GTA-style minimap with
  GPS route, full map with waypoints, shops, saves, settings (FPS cap up to unlimited, VSync, quality, police,
  traffic, crowds, FOV), Xbox controller.

## Rebuilding data
- `tools/build_world.py` turns `data/south_beach_osm.json` into `assets/world/south_beach.glb`, `ground_mask.png`,
  `map.png` and `data/world.json`, then runs `tools/build_shrubs.py` (ground cover placement).
- `tools/bake_characters.mjs` converts the browser build's characters/vehicles into GLBs and bakes animations.
- `tools/api_check.py` checks scripts against Godot's class reference without running the engine.

## Using Claude with the editor
`addons/godot_mcp_enhanced` (MIT, PiMPStudios/Claude-GoDot-MCP) is included but disabled. Enable it in
Project > Project Settings > Plugins, then follow its README to connect Claude Code on this PC.

Credits: map data (c) OpenStreetMap contributors (ODbL 1.0); characters and vehicles as listed in `../docs/CREDITS.md`.
