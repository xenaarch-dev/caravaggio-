# CARAVAGGIO: Solana City

An original open-world crime game that runs in the browser. It's set in **Solana City**, in the fictional sun-belt state of **Palmira**, and built with three.js. It aims for the look and systems of a modern GTA-style game in a size one developer can build. It is not affiliated with or endorsed by Rockstar Games or Take-Two. All names, characters, brands and art are original.

- **Play:** open `public/index.html` through any static server (see below).
- **Story:** [`docs/STORY.md`](docs/STORY.md)
- **Handbook (controls and every system):** [`docs/HANDBOOK.md`](docs/HANDBOOK.md), also available in game from Esc → Handbook.

## What's new in v12: easier cops, hands, shops, controller, coastline

Pause menu Quit at the top; faster walk and sprint; quieter rain and footsteps; no time limit on Golden Hour; police presence setting (Few default / Normal / Off) with slower, fewer cops and slow star climb; clear lose-the-cops guidance (pulsing red zone, H hide spots, duck down in a parked car, dive underwater); better swimming with diving; a 1 to 10 hand hotbar with pickups you can throw, eat, drink, drop and gift (slots 9/10 show cash and bank); Solana Arms gun shop; a closet for bought outfits; two new side-quest lines; storefront life within 30 m; less repetitive dialogue; Xbox controller support; an organic coastline and peninsula shores. New modules: `src/hands.js`, `src/storefront.js`, `src/gamepad.js`. QA: 28 scenarios.

## What's new in v11: everyone talks

- Spoken conversations: turn-taking dialogue engine (`src/dialogue.js`) that waits for each voice line, with film-style subtitles and talking head/hand animation. No more floating text over heads.
- Conversation writer (`src/convo.js`): length and depth scale with the relationship (Stranger to Close friend); topics follow what the person is doing right now, their job, the latest story events, your own day, and things you told them before (saved).
- Daily life (`src/daily.js`): a morning phone call from your partner about the day, friends who call to invite you out, hangouts (coffee, beach, drinks) with a long talk at the end, and a line from whoever you switch to.
- Residents chat with each other out loud, and friends greet you by name in the street. With Ollama running, chats and hangouts are written live by the local model.
- Voice casting: fixed natural voices for Frida, Rafa and the story cast, stable per-person voices for everyone else; the desktop launcher prefers Edge for its neural voices.

## What's new in v10: Word of Mouth and Act 5 begins

- **Word of Mouth** closes Act 4: staff all three businesses, lift every team's happiness to 75%, keep them all stocked for 12 in-game hours.
- **Staff happiness**: a new stat per business. Stocked shelves raise it, empty shelves crush it, thanking staff at the door (E) or paying a bonus lifts it, and it scales income.
- **Club Velvet** opens Act 5: opening night on Ocean Drive, three Tiburon saboteurs with live progress bars, foot chases, your partner takes one, and the club becomes yours with its own neon sign and a lit dance floor inside.
- QA: new `chapter-5` scenario plays both missions end to end, plus the fail path.

## What's new in v9: residents with their own lives, levels, more Act 4

- **AI residents**: ten named people with homes, jobs, needs and friendships run their days with utility AI. Press 7 while talking to type anything; with Ollama running locally they answer in character through your own GPU.
- **Off-duty protagonist**: the character you aren't playing lives their own day.
- **Levels, medals, achievements**: XP from everything, GOLD/SILVER/BRONZE mission ratings, 16 achievements in the Profile app.
- **Act 4**: Quintero Motors and Charter Season join Grand Reopening and Uninvited.
- **Fuel** lasts five times longer and an empty tank limps instead of stranding you.
- **Docs**: ARCHITECTURE, TESTING, DEPLOY and an incident postmortem in `docs/`.

## What's new in v7: people, friends and the finale

- **Everyone is somebody.** Every pedestrian, waiter and clerk has a name, one of eight personalities (friendly, kind, gossip, tough, grumpy, nervous, flirty, hustler), a mood and an opinion of you.
- **Talk to anyone (G).** Chat, compliment, ask a favour, ask for their number, or be rude, with number keys. Opinions rise and fall; favours give discounts, healing, cash or tips.
- **Personalities under pressure.** Tough people square up and fight, gossips film you for Glimpse, kind people run to help the hurt, grumps shout, the nervous flee. Passers-by greet you.
- **Friends and backup.** Friends go in your phone's Contacts. Call them (or your partner) and they follow you, hide while you drive and shoot anyone who shoots at you.
- **Chapter 3: Low Tide** (a crew heist on Star Cay) and **Coral Way**, the ending, with credits that name the friends you made.
- **Main story tracker** at the top of the screen and a Story app on the phone.
- **Relaxed difficulty** (default): half damage, aim assist, police give up sooner. Switch in the pause menu.
- `tools/capture.mjs` renders trailer clips and screenshots on a GPU with a virtual clock.

## What's new in v6: a living city
- **Chapter 2: The Painted Ledger.** It picks up where Isla Dorado ends. Meet Detective Brandt in a booth at Hopper's Diner, read the receipt books behind three shop counters, then crash Artemisia Vela's private opening in the closed Galleria and bring her in alive.
- **People talk.** Every character has their own voice, pitch and pace, using your browser's speech engine (Edge and Chrome on Windows have natural-sounding voices). Story scenes are voiced per cast member. Staff greet you and take orders, waiters ask and serve, diners chat at their tables, pedestrians mutter on the street, and everyone screams when guns come out. Subtitles show over heads. Turn voices off in the pause menu.
- **Customers come from the street.** Shops recruit real pedestrians who can see their door. They walk over, go in, eat or shop, and walk back out to carry on down the sidewalk.
- **Interiors are part of the fight.** Shop staff, customers and homeowners can be shot or punched. Customers run, staff duck behind the counter, and witnesses scream.
- **Professional mix.** Mastering compressor and limiter, reverb that changes between street, rooms and the mall hall, interior beds (room tone, crowd murmur, cutlery, fridge hum, washers), café and bar music through ceiling speakers, door chimes, a cash register, footsteps by surface, birds by day, crickets by night, distant horns and sirens, and layered gunshots with shell casings.
- **Quality and security.** `npm test` plays the game headless through 14 scenarios and fails on any error, and CI runs it on every push. Saves now keep everything (stats, outfits, pets, quests and trust were being lost) and are validated on load. CodeQL, secret scanning and Dependabot are on, there are 0 known vulnerabilities, and SECURITY.md explains the setup.

## What's new in v5.3: interiors
Every shop and house on the map can be entered: 604 houses, 402 street shops, the 9 eateries, the 4 Kwik Stops, both Thread Haus stores, the Galleria mall, Solana General, Solana PD and both safehouses (1,026 in all).
- **No loading screens.** When you walk up to a door, that building's ground floor opens in place. Its outside walls are cut out of the building shader, and a real shell is built in their place. The shell's windows and storefront glass line up with the painted facade, the door swings inward, and there's a ceiling with its own lights. Police, pedestrians, weather and the clock keep running, and you can see the street through the windows.
- **Furnished from 30 layouts:** houses (living room, kitchen, bedroom, bathroom), convenience stores and markets, pharmacies, boutiques, cafés, diners, restaurants, taquerías and bakeries with real menu boards, bars, laundromats, salons, barbers, tattoo studios, yoga studios, record shops, bookshops, jewellers, pawn shops, bike shops, florists, pet shops, the mall (fountain, palms, escalators, 12 storefronts), the hospital lobby, the police front desk and the safehouse apartments.
- **People and things to do:** staff stand behind counters and customers browse or sit. Counter purchases heal you, refill Focus or raise Duo trust, and the hospital treats you. Robbing a Kwik Stop, shopping for clothes, ordering at eateries and sleeping at a safehouse now all happen inside.
- **Living rooms, not sets:** staff work their stations and turn to serve you. Customers walk in from the street, queue at the counter, order, then sit down to eat or take it away. In diners, restaurants and bars a waiter takes orders at the table and comes back with the plate. Shoppers browse the shelves and pay on the way out, laundromat customers load a machine and wait, salon clients sit in the chair, and patients queue at the hospital desk. Places are busier at mealtimes, everyone finds a path around the furniture, and they all run for the door if you pull a gun.
- **Homeowners:** about half of homes are occupied in the daytime. Residents tell you to leave and call the police if you stay or draw a weapon. You can search a bedroom dresser for a little cash.

## What's new in v5.1
The pass that fills in what v5 left out and adds street-level detail:
- **Solana Link light rail:** an elevated two-car tram on a viaduct along the beach between Ocean Drive and Palmira Key. Stairs at each station, $2 with E, ride on the deck and press E to get off at the far end.
- **Trunk storage:** the SMG lives in the trunk of your last car. Press B at the rear to stash or take it. Walk around with it out and people report a brandished weapon.
- **Duo trust:** Frida and Rafa's trust is a 0 to 100 meter shown in the pause menu. Missions and hangouts raise it, getting downed or killing near your partner lowers it. Hangouts (press 7 near a café, or on the beach at sunset) build it fastest. High trust pays a bonus after every job.
- **Street life:** coffee, empanada and coconut carts on Ocean Drive, buskers you can tip, locals who sit on benches, and crowds that turn to stare (and film) after a gunshot or a wreck.
- **Traffic detail:** turn signals before every turn, hazards after a crash, honks when you block a lane, and tire marks that stay on the asphalt after hard braking and drifts.
- **Software rendering check:** if the browser is drawing without the graphics card, the game drops to its lightest settings and shows how to turn acceleration on.
- **Faster on real GPUs:** palms, lamps, signs and other repeated props are split into map tiles, so the game only draws what the camera can see. Small props fade out past a draw distance. People get detail levels (off-screen or distant people stop animating or drop their shadows), shadows and reflections refresh on alternating frames, and AO moved to Ultra. Cars past a draw distance are hidden too. On an RTX 4050 laptop this took High from 19 FPS to a locked 60 outdoors and in most interiors (about 50 in the Kwik Stop and houses). Graphics now cycles Low, High and Ultra (Ultra adds ambient occlusion).
- **Tuning from play:** sprinting no longer uses stamina, health refills fully a few seconds after you stop taking damage, and a full day now lasts 48 real minutes instead of 12.

## What's new in v5
Built from what GTA 6 players praised at launch (see the v5 spec):
- **Fuel and engine health:** gauges while driving, six Solana Fuel stations (hold E at the pump), cars that run dry, crash damage that bends steering, cuts power and causes stalls, and smoke from wrecked engines.
- **Three lock tiers:** hotwire economy cars (hold F), slim jim mid-range cars, key cloner sequence for luxury cars. Two fails trip the alarm.
- **Body and stamina:** meals add weight, the gym adds muscle (and it fades without training), both visible on Frida and Rafa. (Stamina was removed in v5.1.)
- **Wound vs kill:** leg shots and fists incapacitate instead of killing. The Criminal Profile is now Professional, Hardened or Irredeemable, and Irredeemable never gets a soft police response.
- **Bus Line 1:** three buses loop downtown with marked stops. Board for $3 with E, get off at any stop.
- **Living city:** cafés, the mall, Thread Haus and the gym keep real opening hours. Crimes, wrecks and long chases show up on Glimpse and in radio bulletins.
- **Look and sound:** ambient occlusion, real headlight beams at night, a denser crowd on relaxed civilian animation, and chase music that builds with the wanted level.

## What's new in v4
- **Character pipeline:** 24 unique pedestrians generated in Blender with MPFB2 (MakeHuman). Each gets a random body, age, height and skin tone, a curated Miami wardrobe (tees, polos, dresses, suits, shorts, hats, glasses) and real hair. They're rigged, trimmed to about 21k triangles, compressed to about 0.7 MB each, and streamed in after startup. They're driven by the game's Mixamo animations through a retargeter that handles their A-pose rest. Re-run `tools/pipeline/gen_peds.py` for a fresh crowd.
- **Real vehicles:** 20 models: 8 everyday cars, police, taxi, ambulance, fire truck, garbage truck, post van, tow truck, two buses, a V12 supercar, a concept car and a hero supercar. Each is normalized by `tools/pipeline/prep_cars.py` (orientation, real-world scale, separate spinning and steering wheels, triangle cap). Buses and service trucks now drive in traffic.
- **Car rendering:** clear-coat paint, tinted reflective glass, and a live reflection probe that captures the actual street, so cars reflect the buildings, palms and neon around them. A high-speed radial blur kicks in above 80 km/h.
- See [`docs/CREDITS.md`](docs/CREDITS.md) for asset licenses.

## Features
- **A city with seven regions and five islands:** the art deco hotels of Ocean Drive with neon, fins, awnings and café terraces; Solana Beach with lifeguard towers and umbrellas; the Downtown glass towers; Midtown; Coral Gardens; Little Port's container yards; and the Grassmarsh swamp. A causeway leads to **Palmira Key** (villas and a marina) and on to **Isla Dorado** (a walled mansion). Pelican Isle (lighthouse), Coconut Key (beach bar) and Star Cay sit farther out, reachable by boat or jet ski.
- **Street detail:** storefront signs and awnings on every block, rooftop parapets, bus shelters, ten named cafés and restaurants with terraces, and the Galleria Solana mall.
- **Unique people:** pedestrians with randomized outfits, hats, glasses and bags who jog, take selfies, walk dogs, chat in pairs, sunbathe and dance.
- **Pets and wildlife:** adopt any of 8 dog and 5 cat breeds by building bond through petting and fetch. They follow you and ride along in cars. Flamingos, parrots, seabirds and Grassmarsh alligators fill the map.
- **Things to do:** cafés and sit-down meals, Glimpse Eats delivery shifts, a wardrobe with tops, hats, glasses and bags, a gym that builds strength, fishing, photo mode with Glimpse followers, and 24 hidden canvases.
- **Living streets:** traffic AI on a lane graph that obeys working traffic lights, sidewalk pedestrians, street furniture, rooftop billboards with original parody ads, and a cruise ship offshore.
- **Day/night and weather:** a 12-minute day with a golden hour, plus clear, overcast, rain and tropical-storm weather with lightning, wet reflective roads and procedural clouds.
- **Water:** a depth-shaded ocean with shoreline foam. You can swim anywhere, cars sink in deep water, and Tarpon speedboats can be driven.
- **Wanted system:** six stars with reported, seen, lost and search states. Witnesses and CCTV build a description of your face, clothes, vehicle and weapon. Search zones, masks, outfit changes and resprays all reduce heat, and a helicopter joins at four stars.
- **Crime:** a lockpick minigame or window smash for car theft, trackers, carjacking, store robberies where aiming keeps the clerk off the panic button, and a criminal profile.
- **Two protagonists:** Frida and Rafa, with a sky-cam switch between them.
- **Story:** three side questlines (The Gallery, Teo's Boat Runs, Static's Signals) with nine missions, plus a 7-chapter campaign with in-engine cutscenes and subtitles, a guided tutorial prologue and a finale on the islands.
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
| `src/cityplus.js` | Storefronts, signs, parapets, bus shelters, lighthouse, beach bar |
| `src/animals.js` | Dogs, cats, adoption, fetch, birds, alligators |
| `src/activities.js` | Cafés, deliveries, wardrobe, gym, fishing, photo mode, collectibles |
| `src/quests.js` | Data-driven side questlines |
| `tools/pipeline/` | Blender scripts: pedestrian generator (MPFB2), vehicle prep, render checks, meshopt packer |
| `tools/pack_peds.sh`, `tools/pack_cars.sh` | Compress GLBs (WebP, meshopt) and wrap them for the web build |
| `src/hud.js` | HUD, minimap, map, stars |
| `src/audio.js` | Procedural audio and radio |
| `src/game.js` | Main loop, input, player, driving, combat, interactions, phone, camera, post-processing |

## Credits
- Character rigs (Soldier, Michelle and Xbot, Mixamo), the Flamingo and Parrot models (by mirada) and the water normal map come from the [three.js examples](https://github.com/mrdoob/three.js). The models ship as base64 in `public/assets/model-*.js`.
- Everything else (city, cars, boats, props, textures, ads, music) is procedural and written for this project.
