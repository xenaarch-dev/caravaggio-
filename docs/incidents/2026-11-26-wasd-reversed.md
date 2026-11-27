# Postmortem: "WASD is reversed" (2026-11-26)

**Severity:** high (core controls felt broken). **Status:** resolved in v0.8.

## Summary

Players reported that W moved Frida backwards, S forwards, A right and D left. The first fix (movement relative to the rendered camera) did not help, because the controls were not wrong in the way first assumed.

## Timeline

- Report 1 with a screenshot: the camera was pressed against a wall and Frida was not visible.
- Fix 1: movement basis taken from the rendered camera. Automated test passed. Player still reported the problem.
- GPU playtest with screenshots after every key: pressing S made Frida turn and walk toward the camera, which did not turn. From then on she faced the player, so every key felt reversed relative to her. Walking back also pushed the camera into the wall behind, where it stuck at 0.6 m inside her head.
- Fix 2: S steps backwards while facing forward; the camera follows behind while walking and lifts over the shoulder instead of jamming. Tests for direction, backpedal and a camera placed in front of the player.

## Root cause

Camera-relative controls (correct for GTA) combined with a turn-to-face S key and a camera that never swung back behind the character. Players think in the character's frame; once she faced the camera, the mapping inverted.

## What went well

The real-time GPU playtest with screenshots found it in one run.

## What went badly

The first fix was verified only by a test that encoded the same assumption as the fix.

## Actions

- [x] Backpedal on S, follow camera, collision lift (v0.8).
- [x] `controls-direction` scenario checks backpedal and a front-facing camera.
- [x] GPU playtest is part of the release checklist for control or camera changes.
- [x] Code review found and fixed a related regression: a comment had swallowed the flee movement line in `npc.js`.
