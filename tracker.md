# tracker
Status: ⬜ todo · 🟦 doing · ✅ done · 🟥 blocked · ⏸ parked
| ID | M | Task | Type | Pri | Est(h) | Status | Deps | Acceptance | Traces |
|---|---|---|---|---|---|---|---|---|---|
| T-001 | M1 | Lighthouse CI fix (BUG-001) | bug | P0 | 1 | ✅ | | budget passes | KR1.2 |
| T-002 | M1 | Vercel security headers (BUG-002) | sec | P0 | 1 | ✅ | | tests/security.spec.ts | KR1.1 |
| T-003 | M1 | Secret scan, npm audit | sec | P1 | .5 | ✅ | | 0 vulns, no keys | KR1.1 |
| T-004 | M4 | Custom domain; SITE_URL, robots, sitemap | ops | P2 | 1 | 🟥 | B-01 | HTTPS 200 | KR3.1 |
| T-005 | M4 | Testimonials, secondary screenshots | content | P2 | 2 | 🟥 | owner | permission:true renders | KR2.2 |
| T-006 | M1 | Merge, CI, deploy hardening | ops | P0 | .5 | ✅ | | headers live | KR1.1 |
| T-007 | M1 | Phone-width route audit | test | P1 | .5 | ✅ | | tests/routes.spec.ts | KR1.1 |
| T-008 | M1 | Evidence table a11y (BUG-003) | bug | P1 | .5 | ✅ | | a11y 1.0 | KR1.2 |
| T-009 | M1 | Deploy T-007/8/10 | ops | P1 | .25 | ✅ | | live tests | KR1.1 |
| T-010 | M1 | Zen leftover styles (BUG-004) | bug | P0 | .5 | ✅ | | regression test | KR1.2 |
| T-011 | M2 | 2 projects, 11 certificates | content | P1 | 2 | ✅ | | 0 broken links | KR2.1 |
| T-012 | M2 | VYBES/Campus clone builds | quality | P1 | 1 | ✅ | | 597 and 183 pass | KR2.2 |
| T-013 | M2 | Deploy T-011/12 | ops | P1 | .25 | ✅ | | live 200 | KR2.1 |
| T-014 | M3 | Share /brief/ with 5 recruiters/mentors; record reactions | research | P0 | 2 | 🟥 | owner sends | 5 notes in LOG | KR3.2, A-001 |
| T-015 | M3 | Case page perf margin: profile LCP, `npm run test:lh` | perf | P2 | 3 | ⏸ | | >=0.85 on CI | KR1.2, R-003 |
| T-016 | M3 | Uptime alert (free scheduled Actions curl) | ops | P2 | 1 | ✅ | | failing URL fails a run | R-005 |
| T-017 | M2 | Script: re-run public repo tests, compare to ledger | quality | P2 | 4 | ✅ | | scripts/check-repos.sh exits 0 | KR2.2, R-006 |
| T-018 | M2 | Contact-failure regression test | test | P1 | .5 | ✅ | | smoke.spec R-001 | R-001 |
| T-019 | M3 | scripts/verify.sh: persistent mirror build + all checks | ops | P2 | 1 | ✅ | | 43 passed via script | R-004 |
| T-020 | M3 | Lighthouse budget for /certificates/ and a new case page | perf | P2 | .5 | ✅ | | local 0.94 and 0.95-1.0, CI run | KR1.2 |
| T-021 | M3 | UI polish from animated-kit patterns: copy button, card spotlight, button sheen (CSS only, no new deps) | ux | P2 | 2 | ✅ | | 44 e2e pass | KR1.2 |
| T-022 | M3 | Bento certificate summary + featured card per group; tech marquee before the stack map | ux | P2 | 2 | ✅ | T-021 | 44 e2e pass, previewed | KR1.2 |
| T-023 | M3 | Production audit of T-021/T-022: sharp-only featured certs, copy-button fallback + 44px touch + status role, hover effects gated to hover devices, marquee label contrast (home a11y 0.97→1), bento reserve | qa | P1 | 3 | ✅ | T-022 | 46 e2e pass; LH light+dark on 4 pages | KR1.2 |
| T-024 | M3 | Visible pause control on both marquees (WCAG 2.2.2) | a11y | P1 | 1 | ✅ | T-023 | 47 e2e pass; home a11y 1.0 | KR1.2 |
| T-025 | M3 | CLS to 0: metric-matched serif fallback font | perf | P1 | 1 | ✅ | T-023 | local LH CLS 0 on /, /brief/, /certificates/ (was 0.033); 47 e2e | KR1.2 |
**Progress:** M1 8/8 (100%) · M2 5/5 (100%) · M3 8/10 (80%; T-014 blocked B-05, T-015 parked) · M4 0/2 (blocked B-01, owner)
## Blockers
| ID | Question | Default |
|---|---|---|
| B-01 | Which domain; spend money? | keep vercel.app |
| B-05 | T-014: who will you send /brief/ to? Draft in plan.md | 5 people this week |
| B-04 | Connect the GitHub repo to Vercel so main auto-deploys? | yes |
B-02 closed 2026-12-09: analytics script served (200) [A: owner confirm data shows].
## Decisions
D-001, D-002, D-003 (blueprint §14).
## Risk log
2026-12-09: R-005..R-007 opened.
## Red team 2026-12-09
No success measure for visitors -> KR3.x · traffic assumed -> T-014 · outage silent -> T-016 · numbers rot -> T-017 · failure path untested -> T-018.
## Changelog
- 2026-12-20: check-repos found drift again (VYBES 608->673, Campus 184->474); site text and dates updated, check now passes. Recurs whenever those repos change: re-run scripts/check-repos.sh before sharing the site.
- 2026-12-18: live LH (mobile): a11y/best/SEO 1.0 on 6 pages; perf 0.98-1.0 except / at 0.75 (3D hero, TBT ~520 ms, deliberate trade-off, already idle-loaded with fps guard). Fixed CLS 0.033→0 with fallback font metrics (T-025).
- 2026-12-18: B-03 decided by owner: keep the phone number on the site and in the public repo. Closed; no change.
- 2026-12-18: update pass. Reconciled with repo: main = hardening = live = d63cbd3, CI + Uptime green, 47 e2e. Progress line recomputed (was stale). All remaining items need the owner (B-01/03/04/05); backlog of agent work is empty.
- 2026-12-16: audit found 5 defects in new UI (blurry featured cert, silent copy failure, 26px touch target, sticky hover on touch, 3.88:1 marquee labels). Fixed. Known, accepted: certificates CLS 0.033 (<0.1) from font swap above the tiles; home perf 0.5-0.8 is the 3D hero (budget 0.4).
- 2026-12-09: reviewed Vengeance UI, Animate UI, Forge UI, Uiverse (UI Lora not findable). All are React+Tailwind+Motion kits; site has neither, so patterns were ported as CSS to protect Lighthouse budgets. T-021.
- 2026-12-09: audit of 5 new/heavy pages: a11y 1.0, SEO 1.0, perf 0.90-1.0 local; only console error is the local-only analytics 404. T-019, T-020 added.
- 2026-12-09: T-017 done, found drift (VYBES 597->608, Campus 183->184); T-015 parked: font preload gained 0.01 (noise); T-016 built, schedule starts once on main.
- 2026-12-01: files created; M1 work.
- 2026-12-08: M2 content deployed.
- 2026-12-09: re-baselined to spec: OKRs, ADRs, risks, milestones; old M3 split into M3 measure / M4 domain, domain no longer next.
## Next 5
1 T-014 send /brief/ (owner, B-05) · 2 B-04 Vercel Git auto-deploy · 3 B-01 domain · 4 T-005 testimonials (owner). No agent-executable P0/P1 left; extra work is new scope.
