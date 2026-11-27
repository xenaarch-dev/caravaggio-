# Release checklist

## Before

- [ ] `npm run build` succeeds (also rebuilds the in-game handbook).
- [ ] `npm test` passes locally: all scenarios.
- [ ] GPU playtest on the laptop: `node tools/playtest.mjs`; look at every screenshot; controls and camera feel right; FPS logged.
- [ ] Handbook (`docs/HANDBOOK.md`) and README describe any new keys or systems.
- [ ] No new network calls except the optional local AI probe.

## Ship

- [ ] Commit and push to `main`; CI, CodeQL and secret scan are green.
- [ ] Publish `public/game.js` and `public/index.html` to the claude.ai artifact.
- [ ] Copy them to the laptop `web/` folder and `CARAVAGGIO/game/`.
- [ ] Rebuild `CARAVAGGIO_desktop.zip` (game + `desktop/` launcher).

## After

- [ ] Open the published game; start a new save and load an old one.
- [ ] Watch for console errors in the first minute.

## Rollback

The artifact keeps every version: republish the previous version id. On GitHub, `git revert` the release commit and push. On the laptop, restore `web/` from the previous zip.
