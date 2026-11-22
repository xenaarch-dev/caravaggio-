# CARAVAGGIO: Solana City

An original open-world crime game that runs in the browser. It's set in **Solana City**, in the fictional sun-belt state of **Palmira**, and built with three.js. It aims for the look and systems of a modern GTA-style game in a size one developer can build. It is not affiliated with or endorsed by Rockstar Games or Take-Two. All names, characters, brands and art are original.

- **Play:** open `public/index.html` through any static server (see below).
- **Story:** [`docs/STORY.md`](docs/STORY.md)
- **Handbook (controls and every system):** [`docs/HANDBOOK.md`](docs/HANDBOOK.md), also available in game from Esc → Handbook.

## Features
- **A city with seven regions:** the art deco hotels of Ocean Drive with neon, fins, awnings and café terraces; Solana Beach with lifeguard towers and umbrellas; the Downtown glass towers; Midtown; Coral Gardens; Little Port's container yards; and the Grassmarsh swamp. A causeway leads to **Palmira Key** (villas and a marina) and on to **Isla Dorado** (a walled mansion).
- **Living streets:** traffic AI on a lane graph that obeys working traffic lights, sidewalk pedestrians, street furniture, rooftop billboards with original parody ads, and a cruise ship offshore.
- **Day/night and weather:** a 12-minute day with a golden hour, plus clear, overcast, rain and tropical-storm weather with lightning, wet reflective roads and procedural clouds.
- **Water:** a depth-shaded ocean with shoreline foam. You can swim anywhere, cars sink in deep water, and Tarpon speedboats can be driven.
- **Wanted system:** six stars with reported, seen, lost and search states. Witnesses and CCTV build a description of your face, clothes, vehicle and weapon. Search zones, masks, outfit changes and resprays all reduce heat, and a helicopter joins at four stars.
- **Crime:** a lockpick minigame or window smash for car theft, trackers, carjacking, store robberies where aiming keeps the clerk off the panic button, and a criminal profile.
- **Two protagonists:** Frida and Rafa, with a sky-cam switch between them.
- **Story:** a 7-chapter campaign with in-engine cutscenes and subtitles, a guided tutorial prologue and a finale on the islands.
- **Combat and abilities:** a weapon wheel, Focus slow-motion, aim IK, a phone with apps (Glimpse social feed with live events, Scanr car scanner, BuxBank, Profile, Jobs, Radio), a minimap with GPS and a full map.
- **Audio:** procedural engines, sirens, guns, thunder and rain, plus two original radio stations generated live.

## Run locally
```bash
npm install
npm run build          # bundles src/ into public/game.js
npm run serve          # http://localhost:8123
```

## Code map
| File | What it does |
|---|---|
| `src/config.js` | City grid, districts, helpers |
| `src/terrain.js` | Coastline height field, islands, causeway, decks, water depth |
| `src/world.js` | Ground shader, instanced buildings with procedural windows, palms, neon, sky, clouds, ocean, collision, day/night |
| `src/props.js` | Art deco ledges and fins, rooftop clutter, traffic lights, street furniture, billboards, beach, boats, marina |
| `src/weather.js` | Rain, wetness, clouds, lightning |
| `src/vehicles.js` | Car and boat models, arcade physics, skid marks, particles |
| `src/characters.js` | Mixamo rigs, world-space animation retargeting, aim IK |
| `src/npc.js` | Traffic, pedestrians, police AI and pathing, helicopter |
| `src/wanted.js` | Wanted system and criminal profile |
| `src/missions.js` | Story missions and the Glimpse feed |
| `src/story.js` | Cast, cutscene director, tutorial |
| `src/hud.js` | HUD, minimap, map, stars |
| `src/audio.js` | Procedural audio and radio |
| `src/game.js` | Main loop, input, player, driving, combat, interactions, phone, camera, post-processing |

## Credits
- Character rigs (Soldier and Michelle, Mixamo) and the water normal map come from the [three.js examples](https://github.com/mrdoob/three.js). The models ship as base64 in `public/assets/model-*.js`.
- Everything else (city, cars, boats, props, textures, ads, music) is procedural and written for this project.
