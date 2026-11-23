# Security

## Reporting
Please report vulnerabilities privately through GitHub: **Security → Report a vulnerability** on this repository. Don't open a public issue. You'll get a reply within a week.

## What ships to players
CARAVAGGIO is a static browser game: `public/index.html`, `public/game.js` (three.js bundled) and asset files. There is no server, account system or network API. Saves live only in the player's own browser storage.

## Protections in place
- **Validated saves.** `src/save.js` accepts only known fields with checked types and ranges, strips markup characters from strings, and caps the save size. A corrupted or hand-edited save can't inject script, NaN values or huge numbers.
- **No dynamic code.** No `eval`, no `new Function`, and no remote scripts. Fonts are the only third-party request.
- **Hosting headers.** `public/_headers` sets a strict Content-Security-Policy, `nosniff`, a no-referrer policy and a locked-down Permissions-Policy for Netlify or Cloudflare Pages style hosts.
- **Dependencies.** Only `three` ships. Build and test tools are dev-only. `npm audit` runs in CI, Dependabot opens weekly update PRs, CodeQL scans the code and gitleaks scans every push for leaked secrets.
- **Test server.** `test/qa.mjs` serves files with path-traversal protection and binds to 127.0.0.1 only.
