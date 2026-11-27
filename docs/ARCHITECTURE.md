# CARAVAGGIO architecture

A browser open-world game in three.js (WebGL 2), bundled by esbuild into one `public/game.js`. No server code: a static host or the desktop launcher serves `public/`.

## Frame loop (src/game.js)

`loop()` runs once per `requestAnimationFrame`:

1. Input: keyboard sets `G.keys` (held) and `G.keysOnce` (this frame); mouse sets `G.mouse`.
2. Cutscenes: `G.director.update()`. While a scene plays (`inCine`) player control, missions and agents pause. Scenes queue; they never replace each other.
3. Systems that answer "what can I do here?" each return a prompt string or `null`, chained by priority into the HUD help line: life, missions, quests, interiors, empire, social.
4. Player: `updateOnFoot` or vehicle driving. Movement is relative to the rendered camera; S steps backwards.
5. World: NPC traffic and pedestrians (`npc.js`), interior life (`interior_life.js`), residents (`agents.js`), animals, wanted level.
6. Camera: follow cam with collision lift, then post-processing (bloom, GTAO on ultra, grade, SMAA) and `composer.render()`.

## Modules

| Module | Owns |
| --- | --- |
| `game.js` | Boot, renderer, quality presets, input, player control, camera, phone apps, save wiring |
| `world.js`, `terrain.js`, `cityplus.js` | City grid (17 x 17 roads, 90 m blocks), buildings, islands, collision boxes |
| `interiors.js`, `interior_life.js` | 1,026 enterable buildings built on demand; staff and customers with A* inside |
| `npc.js` | Traffic, pedestrians, cops, gang members; road A* (`navPath`) |
| `social.js` | Personas, talk (G), opinions, contacts, companions, personality reactions |
| `agents.js` | Ten named residents with needs and schedules (utility AI), off-duty protagonist, optional local AI chat (Ollama) |
| `missions.js`, `chapter2-4.js` | Mission defs and classes. A mission class has `update(dt)`, `blips()`, `cleanup()` and calls `M.pass()` / `M.fail()` |
| `empire.js` | Businesses, staff, stock, hourly income, upgrades, supply runs, raids |
| `progress.js` | XP and levels, mission medals, achievements |
| `story.js` | Cast, Director (cutscenes), tutorial |
| `save.js` | Whitelisted, clamped, markup-stripped saves in localStorage (200 KB cap) |
| `perf.js` | Instance chunk culling, character and vehicle LOD, alternating-frame shadows |
| `voices.js`, `soundscape.js`, `audio.js` | Speech synthesis per character, ambience, music, effects |

## Data that persists

Everything goes through `save.js` `sanitize()`: cash, bank, story progress, contacts, pets, empire, progress, settings. Unknown fields are dropped. Strings lose `< > & " ' \``.

## Local AI

`agents.js` probes `http://127.0.0.1:11434` (Ollama) only when the game is served from this computer. If a model answers, typed conversation (key 7 while talking) is sent with a short in-character system prompt; otherwise replies are scripted from the resident's current activity.
