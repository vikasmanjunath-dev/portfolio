# GLOSSARY Terms, IDs and status words
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: everyone   Answers: What does each term, ID prefix and status word mean?
Classification: public
Source of truth: docs conventions (master prompt section 6)
Current as of: a282a3a (branch hardening), 2026-12-20

## Status words
| Word | Means |
| --- | --- |
| Built | Code exists and compiles |
| Partly | Some of the fit criterion works |
| Not done | No code |
| Unit-tested | An automated test passes (here: any automated check in CI or verify.sh) |
| Seen working | A person ran it on the target environment and saw it |
| Verified | Tested, reviewed in fresh context and seen working, with evidence path |
| NOT VERIFIED | Written, nobody checked |
| NOT MEASURED | A number is needed and does not exist |
| PROPOSED, PROVISIONAL, Withdrawn | Waiting approval; placeholder; dropped on purpose (ID stays reserved) |

## ID prefixes
Existing project IDs are kept: BUG-nn (`BUGS.md`), T-nnn and B-nn (`tracker.md`), KR (`goals.md`), M (`plan.md`), D, R, A (`blueprint.md`, now `DECISIONS.md` for D). New: FR, NFR (specs), TH (threats), CL (claims), F (findings), OQ (open questions), E (test run).

## Terms
| Term | Meaning |
| --- | --- |
| Evidence tag | `ok` checkable by a visitor, `doc` recorded in the owner's non-public project docs, `self` the owner's word |
| Case file | A page `/work/<slug>/` for one project |
| Core / secondary | Core: FIN-OS, VYBES LYNK, AkaarAI, DueClock. Others are secondary (`src/content/index.ts`) |
| Lab | A browser port of a project's rule engine |
| Parity test | Re-runs saved Python outputs against the TypeScript port |
| Verify mode / Zen mode | V key shows evidence tags; Z key removes 3D, grain, smooth scroll |
| Mirror | Copy of the repo outside iCloud where builds run (`scripts/verify.sh`) |
| CSP | Content Security Policy header |
| CLS, TBT | Layout shift, total blocking time (Lighthouse) |
| RPO, RTO | Data-loss and recovery-time targets |
| ADR | Architecture decision record (D-nnn) |

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
