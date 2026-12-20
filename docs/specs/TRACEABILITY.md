# TRACE Traceability and findings
Version: 1.1   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: reviewer, owner   Answers: Does every goal trace to a requirement, code and a test, and what is orphaned?
Classification: public
Source of truth: goals.md, specs/FRD.md, specs/NFR.md, tracker.md
Current as of: a282a3a (branch hardening), 2026-12-20

```mermaid
flowchart LR
  O1[O1 Reliable] --> KR11[KR1.1 CI green] --> NFR06[NFR-06..08] --> TS[security, links, e2e specs]
  O1 --> KR12[KR1.2 Lighthouse] --> NFR01[NFR-01..05] --> LH[lh-budget.mjs]
  O2[O2 Trustworthy] --> KR21[KR2.1 0 unsourced claims] --> FR02[FR-02, FR-03] --> EV[evidence.json, smoke spec]
  O2 --> KR22[KR2.2 checkable claims] --> FR04[FR-04] --> PAR[parity scripts]
  O3[O3 Gets replies] --> KR3[KR3.1, KR3.2] --> FR06[FR-06, FR-07] --> CT[contact specs]
```
Reading: each objective reaches code and a check, but KR3.1/KR3.2 have no measurement yet.

| Objective / KR | Requirements | Code | Test or evidence | Unproven |
| --- | --- | --- | --- | --- |
| KR1.1 CI green | NFR-06, 07, 08 | `.github/workflows/ci.yml` | verify.sh 2026-12-20: 47 passed, 0 broken links | CI run on GitHub not re-read today |
| KR1.2 Lighthouse | NFR-01..05 | `scripts/lh-budget.mjs` | tracker changelog 2026-12-18 | Not run today; home 0.75 live vs 0.85 target on case pages |
| KR2.1 0 unsourced claims | FR-02, FR-03 | `src/content/ledger.ts` | 169 claims in `out/evidence.json`; no `src` field checked for emptiness [UNKNOWN: run `docs_check` extension] | Emptiness of `src` not tested |
| KR2.2 checkable claims 14 -> 30 | FR-02 | same | 14 `ok` of 169 (8.3%) | Target date 2027-02-28 |
| KR3.1, KR3.2 visits, messages | FR-06 | analytics, inbox | none | NOT MEASURED |
| Guardrail parity 1,400 | FR-04 | `src/labs/` | 0 mismatches 2026-12-20 | VYBES lab uncovered |

## Findings
| ID | Sev | Finding | Owner | Next step |
| --- | --- | --- | --- | --- |
| F-01 | S3 | FIXED 2026-12-20:  README says "49 technologies"; `TECH` has 36 entries (`src/content/site.ts:14-56`) | Owner | Recount the Constellation, fix README or data |
| F-02 | S3 | FIXED 2026-12-20:  README describes the labs and run steps with "Hostinger" deploy text while D-002 chose Vercel | Owner | Rewrite the deploy section |
| F-03 | S3 | FIXED 2026-12-20:  README mentions `src/components/Scene.tsx`; the file does not exist (3D is `Dive.tsx`, `DiveScene.tsx`) | Owner | Fix path |
| F-04 | S2 | FIXED 2026-12-20:  README line 6 says "six labs"; the home page runs four and two more sit on case pages, while parity covers only three (FR-04) | Owner | Align wording; state the VYBES lab is untested |
| F-05 | - | Withdrawn: tracker progress line (M3 8/10) was re-checked against the task table and is correct; only the "Next 5" heading lists four items | - | - |
| F-06 | S2 | No coverage and no live uptime measure (NFR-10) | Owner | Decide if needed |

Severity: S1 blocks release, S2 misleads a reader, S3 cosmetic. Next free: F-07. Verify F-03: `ls src/components/Scene.tsx` returns no file (checked 2026-12-20 listing of `src/components`).

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
| 1.1 | 2026-12-20 | Documentation engineer | F-01..F-04 fixed in README |
