# SHIP Ship readiness
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: owner   Answers: What blocks calling the site finished, and who owes the next step?
Classification: public
Source of truth: tracker.md blockers, DECISIONS.md, NOT_MEASURED.md
Current as of: a282a3a (branch hardening), 2026-12-20

Verdict: the site is releasable as it is live now. No P0 is open. Five P1 and P2 items need the owner.

| ID | Pri | Blocker | Owner | Evidence | Next step |
| --- | --- | --- | --- | --- | --- |
| SR-01 | P1 | Nobody outside has reacted yet; A-001 untested | Owner | tracker | Send /brief/ to 5 people (B-05, T-014) |
| SR-02 | P1 | 2FA on GitHub and Vercel unconfirmed (TH-05, OQ-02) | Owner | none | Confirm |
| SR-03 | P2 | Deploys are manual; live may differ from main (R-007) | Owner | `blueprint.md` R-007 | Connect Git integration (B-04) |
| SR-04 | P2 | Live matches local claims data and passes uptime.sh (2026-12-20); no build hash compared (OQ-03); main is behind hardening | Owner | none | Run uptime.sh, compare |
| SR-05 | P2 | README drift (see [TRACEABILITY](specs/TRACEABILITY.md)) | Owner | findings | Edit README (F-01..F-04) |
| SR-06 | P3 | No custom domain | Owner | tracker | Decide (B-01, T-004) |
| SR-07 | P3 | Testimonials missing | Owner | tracker | Gather permissions (T-005) |

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
