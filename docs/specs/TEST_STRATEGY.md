# TEST Test strategy
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: builder, tester   Answers: What is tested, with what, and what is not?
Classification: public
Source of truth: package.json scripts, tests/, scripts/parity, scripts/lh-budget.mjs
Current as of: a282a3a (branch hardening), 2026-12-20

| Level | Tool | Command | Covers | Not covered |
| --- | --- | --- | --- | --- |
| Types | tsc | `npm run typecheck` | All TS | Runtime behaviour |
| Parity | Node, saved JSON cases | `npm run test:parity` | DueClock 400, AkaarAI 500, FIN-OS 500 cases vs real Python | VYBES lab; rule correctness for real users |
| Links | `scripts/check-links.mjs` | `npm run test:links` | href, src, anchor in `out/` | External URLs |
| End to end | Playwright (Chromium) | `npm run test:e2e` | Modes, forms, routes at phone width, CSP, essays, matcher, certificates | Other browsers; real relay; low-fps path |
| Performance and a11y | Lighthouse | `npm run test:lh` | Budgeted routes (mobile) | Real devices; local runs are noisy |
| Live | bash curl | `scripts/uptime.sh` | 6 URLs and 5 headers on production | Content correctness |
| Repo re-run | bash | `scripts/check-repos.sh` | Public repos' test counts vs `src/content/run.ts` | Private repos |

Entry: `npm ci` done. Exit: all commands green. One command for all of it outside iCloud: `scripts/verify.sh`. Last recorded results: [STATE](../STATE.md). Env switch: `VERIFY_DIR` sets the mirror path (default `~/.cache/portfolio-verify`).

## Known limits
- Playwright and Lighthouse run Chromium only.
- Parity proves the port equals the code it copies, not that the rules are right (README).
- Coverage is not measured: NOT MEASURED.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
