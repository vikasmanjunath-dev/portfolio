# NFR Non-functional requirements
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: builder, reviewer, recruiter-facing owner   Answers: What quality targets exist, how are they checked, and which are unmeasured?
Classification: public
Source of truth: scripts/lh-budget.mjs, vercel.json, goals.md KR1.2, blueprint.md §7
Current as of: a282a3a (branch hardening), 2026-12-20

| ID | Category | Requirement | Target | How verified | Status |
| --- | --- | --- | --- | --- | --- |
| NFR-01 | Performance | Lighthouse mobile performance, home | >= 0.4 on CI runner (slow) | `npm run test:lh` in CI | Unit-tested on CI; live mobile 0.75 on 2026-12-18 (3D hero, TBT ~520 ms, deliberate), see tracker changelog |
| NFR-02 | Performance | Lighthouse performance, case pages | >= 0.85 (goal KR1.2); 0.80 enforced | `scripts/lh-budget.mjs` | Partly: 0.82 recorded 2026-12-09 meets 0.80, not 0.85 |
| NFR-03 | Performance | Cumulative layout shift | 0 on `/`, `/brief/`, `/certificates/` | Lighthouse, 2026-12-20 live audit (LOG) | Seen working; essay page 0.016 accepted |
| NFR-04 | Accessibility | Lighthouse accessibility | >= 0.98 every budgeted route; WCAG AA | `scripts/lh-budget.mjs` | Unit-tested; 1.0 on 6 pages live 2026-12-18 |
| NFR-05 | Accessibility | Moving content can be paused | Marquee pause control (WCAG 2.2.2) | `tests/routes.spec.ts` marquee test | Unit-tested |
| NFR-06 | Security | Five response headers on every route | CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy | `tests/security.spec.ts` (6 routes); `scripts/uptime.sh` every 6 h | Unit-tested; live check via uptime workflow |
| NFR-07 | Security | No CSP violation in production build | 0 console CSP errors on 6 routes | `tests/security.spec.ts` | Unit-tested |
| NFR-08 | Reliability | Internal links resolve | 0 broken href, src, anchor in `out/` | `npm run test:links` | Unit-tested |
| NFR-09 | Cost | Recurring cost | 0 per month | Hosting plans (Vercel hobby, GitHub free) | NOT VERIFIED: plan tier read from memory, no billing page checked |
| NFR-10 | Availability | Uptime | NOT MEASURED; vendor SLA only | `.github/workflows/uptime.yml` detects, does not measure | NOT MEASURED |
| NFR-11 | Recoverability | Rollback | RTO <= 10 min, RPO 0 (git) | Vercel instant rollback | NOT VERIFIED: never drilled |
| NFR-12 | Privacy | No cookies set by site code | 0 cookies | Review of code; Vercel Analytics may set none | NOT VERIFIED in a browser run |

Next free ID: NFR-13.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
