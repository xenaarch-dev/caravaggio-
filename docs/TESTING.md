# Testing strategy

## Layers

| Layer | Tool | When | What it proves |
| --- | --- | --- | --- |
| Headless playthrough | `npm test` (`test/qa.mjs`, puppeteer + SwiftShader) | Every push (CI) and before every release | 20 scenarios drive the real game: boot, controls, driving, combat, interiors, NPC life, voices, audio, every story chapter, empire, residents, pets, save tampering, render budget |
| GPU playtest | `tools/playtest.mjs` on the RTX laptop | Before releases that touch controls, camera or rendering | Real-time keyboard play with screenshots and camera/player numbers; local AI conversation |
| Trailer capture | `tools/capture.mjs` | Marketing | Deterministic 30 fps clips with a virtual clock |
| Static checks | CodeQL, gitleaks, `npm audit` | Every push | Injection and secret leaks, vulnerable dependencies |

## Rules for writing scenarios

- Wait on game state, never wall-clock time. Use the game-time `until()` helper with `G.noRender = true` so slow CI machines still pass.
- Skip cutscenes inside waits by pressing Space when `G.director.active`.
- Measure direction against the camera at the moment the key was pressed (the follow camera turns afterwards).
- A scenario that kills enemies must wait for them to be flagged dead, not just set `health = 0`.
- New player-facing systems get a scenario in the same commit.

## Coverage map

| System | Scenario |
| --- | --- |
| WASD direction, backpedal, camera in front of player | `controls-direction` |
| Talk, opinions, contacts, companions, personality reactions, fleeing peds actually run | `social` |
| Pet, roll over, adopt, follow | `pets` |
| Story chapters 1 to 3, credits | `chapter-2`, `chapter-3` |
| Act 4: hire, supply run, lunch rush, raid waves, Quintero Motors, Charter Season, XP and medals | `chapter-4` |
| Residents move, answer, off-duty protagonist moves | `agents` |
| Saves reject markup and junk | `save-tamper-safe` |

## Known gaps

- Audio is checked for graph health, not by ear.
- GPU frame rate is measured only in the manual playtest.
- Local AI replies are not checked in CI (Ollama is not available there); the scripted fallback is.
