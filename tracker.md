# tracker
| ID | M | Task | Pri | Est(h) | Status | Deps | Acceptance | KR |
|---|---|---|---|---|---|---|---|---|
| T-001 | M1 | Fix Lighthouse CI failure (BUG-001) | P0 | 1 | done | - | local perf >= 0.8 | O1.KR2 |
| T-002 | M1 | Security headers on Vercel (BUG-002) | P0 | 1 | done | - | tests/security.spec.ts | O2.KR1 |
| T-003 | M1 | Secret scan, npm audit | P1 | .5 | done | - | 0 vulns, no keys | O2.KR1 |
| T-004 | M2 | Point custom domain; update SITE_URL, robots, sitemap | P1 | 1 | blocked | B-01 | HTTPS 200 | O2.KR2 |
| T-005 | M3 | Testimonials, secondary screenshots | P2 | 2 | blocked | owner content | rendered with permission | O3.KR1 |
| T-006 | M1 | Merge hardening, CI green, deploy, curl -I | P0 | .5 | done | - | CI green + headers live | O1.KR1 |
| T-007 | M1 | Phone-width audit of all sitemap routes (tests/routes.spec.ts) | P1 | .5 | done | - | 20/20 pass | O1.KR1 |
| T-008 | M1 | Evidence table a11y (BUG-003); CI on hardening pushes | P1 | .5 | done | - | Lighthouse a11y 1.0 on /evidence/ | O1.KR2 |
| T-009 | M1 | Merge T-007, T-008, T-010 to main and deploy | P1 | .25 | done | - | live a11y 1.0 | O1.KR2 |

| T-010 | M1 | Fix BUG-004 (hero styles survive Zen) | P0 | .5 | done | - | regression test | O1.KR2 |

## Blockers
B-01 Which domain, and may money be spent? Default: stay on vikas-manjunath.vercel.app.
B-02 Enable Vercel Analytics in dashboard? Default: yes.
B-03 Phone number is in this public repo and on /print/resume/. Keep? Default: keep (unchanged).
## Progress
M1 8/8, M2 0/1, M3 0/1.
## Changelog
2026-12-01: files created; T-001..T-003 done.
2026-12-01: T-007, T-008 done; all 20 routes audited (a11y, SEO).
2026-12-01: T-010 done (real user bug found by the audit).
## Next
T-004, T-005.

| T-011 | M3 | Add Kadaisi Parcel, Campus Innovation OS, 11 certificates, VYBES source link | P1 | 2 | done | - | 42 e2e, 0 broken links | O3.KR1 |
| T-012 | M3 | Push missing files in VYBES-LYNK and Campus-Innovation-OS (fresh clone fails type check) | P1 | 1 | blocked | owner | clone + npm ci + typecheck pass | O3.KR1 |
| T-013 | M3 | Merge and deploy T-011 | P1 | .25 | blocked | owner OK | live pages 200 | O3.KR1 |
