# tracker
| ID | M | Task | Pri | Est(h) | Status | Deps | Acceptance | KR |
|---|---|---|---|---|---|---|---|---|
| T-001 | M1 | Fix Lighthouse CI failure (BUG-001) | P0 | 1 | done | - | local perf >= 0.8 | O1.KR2 |
| T-002 | M1 | Security headers on Vercel (BUG-002) | P0 | 1 | done | - | tests/security.spec.ts | O2.KR1 |
| T-003 | M1 | Secret scan, npm audit | P1 | .5 | done | - | 0 vulns, no keys | O2.KR1 |
| T-004 | M2 | Point custom domain; update SITE_URL, robots, sitemap | P1 | 1 | blocked | B-01 | HTTPS 200 | O2.KR2 |
| T-005 | M3 | Testimonials, secondary screenshots | P2 | 2 | blocked | owner content | rendered with permission | O3.KR1 |
| T-006 | M1 | Merge hardening, CI green, deploy, curl -I | P0 | .5 | blocked | owner OK | CI green + headers live | O1.KR1 |
## Blockers
B-01 Which domain, and may money be spent? Default: stay on vikas-manjunath.vercel.app.
B-02 Enable Vercel Analytics in dashboard? Default: yes.
B-03 Phone number is in this public repo and on /print/resume/. Keep? Default: keep (unchanged).
## Progress
M1 3/4, M2 0/1, M3 0/1.
## Changelog
2026-12-01: files created; T-001..T-003 done.
## Next
T-006, T-004, T-005.
