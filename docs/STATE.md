# STATE What is true today
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: everyone   Answers: What are the current versions, counts and test results?
Classification: public
Source of truth: commands in the table, run 2026-12-20
Current as of: a282a3a (branch hardening), 2026-12-20

Other documents link here for counts. Do not copy these numbers elsewhere.

## Build and tests
| Item | Value | Command that produced it | Date |
| --- | --- | --- | --- |
| Type check | clean | `npx tsc --noEmit` | 2026-12-20 |
| Parity | DueClock 400/400, AkaarAI 500/500, FIN-OS 500/500, 0 mismatches | `npm run test:parity` (inside `scripts/verify.sh`) | 2026-12-20 |
| Link check | 1646 internal links in 39 pages, 0 broken | `npm run test:links` (verify.sh) | 2026-12-20 |
| End to end | 47 passed, 0 failed (Chromium, 51.6 s) | `npx playwright test` (verify.sh) | 2026-12-20 |
| Production build | passed, 40 static pages | `npm run build` (verify.sh) | 2026-12-20 |
| GitHub CI (all steps incl. Lighthouse) | success on 66c71c3, 3-4 min | `gh run watch` | 2026-12-20 |
| Dependency audit | 0 vulnerabilities (production deps) | `npm audit --omit=dev` | 2026-12-20 |
| Secret regex scan | 0 hits (key, token, private-key patterns over src, scripts, tests, public) | grep, see RUNBOOK | 2026-12-20 |
| Lighthouse (local mobile, 1 run, mirror build) | 5 routes pass budgets: perf / 0.79, /brief/ 0.92, /certificates/ 0.88, /work/kadaisi-parcel/ 0.92, /work/finos/ 0.91; a11y 1 on all; best-practices 0.96; SEO 1 | `npm run test:lh` | 2026-12-20 |
| Lighthouse (live, earlier) | a11y/best/SEO 1.0 on 6 pages; perf 0.98-1.0 except home 0.75 | tracker changelog | 2026-12-18 |
| Coverage | NOT MEASURED | - | - |

## Versions and environments
| Component | Version | Where it runs |
| --- | --- | --- |
| Next.js | 16.4.6 | build only (static export) |
| React / React DOM | 19.3.1 | browser |
| Three.js | 0.187.0 | browser |
| Node | 24.15.0 local; 24 in CI | local, GitHub Actions |
| Site | 3.0.0 | https://vikas-manjunath.vercel.app (live: `scripts/uptime.sh` ok 2026-12-20; evidence.json equals local build) |

## Counts that other documents quote
Projects 11 (4 core, 7 secondary) | Claims in ledger 169: checkable 14, documented 153, self-reported 2 | Case files 11 | Sitemap URLs 22 | Certificate entries 74 (`src/content/certs.ts:6-81`) | Essays 6 (`ESSAY_ORDER`, `site.ts:156`) | Technology entries 36 (`site.ts:14-56`) | Playwright tests 47 (22 test definitions, some looped) | Parity cases 1,400

Drift note: `goals.md` KR2.1/KR2.2 say "169 claims; checkable 14/169 (8%)": matches. README says "49 technologies" but `TECH` holds 36 entries: finding F-01. Memory notes of 2026-12-07 said 11 certificates; the file now holds 74: README and notes are stale on this.

## Open blockers
See [SHIP_READINESS](SHIP_READINESS.md).

## Last sync
Commit a282a3a | 2026-12-20 | Run [RUN_2026-12-20](reports/RUN_2026-12-20.md)

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue; numbers from today's verify run |
