# INDEX Documentation index
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: everyone   Answers: What documents exist, who reads what, and how do I run the checks?
Classification: public
Source of truth: this suite; repo root planning files
Current as of: a282a3a (branch hardening), 2026-12-20

Brief: type static web app with in-browser labs | stage production (live) | packs A (web), O (open source) | depth Pilot (A-004) | locale en, ISO dates | autonomy decide-and-flag. Master prompt: [DOC_ENGINEER](DOC_ENGINEER.md). Run the checks: `python3 tools/docs_check.py`.

## Suite
| ID | Document | Answers | Reader | Status |
| --- | --- | --- | --- | --- |
| STATE | [STATE](STATE.md) | What is true today | all | DRAFT |
| GLOSSARY | [GLOSSARY](GLOSSARY.md) | Terms, IDs, status words | all | DRAFT |
| DEC | [DECISIONS](DECISIONS.md) | Choices, assumptions, open questions | owner | DRAFT |
| FRD | [FRD](specs/FRD.md) | What the site does | builder, tester | DRAFT |
| NFR | [NFR](specs/NFR.md) | Quality targets | builder, reviewer | DRAFT |
| ARCH | [ARCHITECTURE](specs/ARCHITECTURE.md) | How it is built | builder | DRAFT |
| DPS | [DATA_PRIVACY_SECURITY](specs/DATA_PRIVACY_SECURITY.md) | Data and threats | reviewer | DRAFT |
| TEST | [TEST_STRATEGY](specs/TEST_STRATEGY.md) | What is tested | tester | DRAFT |
| TRACE | [TRACEABILITY](specs/TRACEABILITY.md) | Goal to test; findings | reviewer | DRAFT |
| CLAIMS | [NOT_MEASURED](NOT_MEASURED.md) | What may be said | owner | DRAFT |
| LIC | [LICENCES](LICENCES.md) | Dependencies | reviewer | DRAFT |
| RUN | [RUNBOOK](operations/RUNBOOK.md) | Build, deploy, roll back | owner | DRAFT |
| SHIP | [SHIP_READINESS](SHIP_READINESS.md) | What blocks "finished" | owner | DRAFT |
| RPT | [RUN_2026-12-20](reports/RUN_2026-12-20.md) | What this run did | owner | DRAFT |

## Existing project files (kept, IDs unchanged)
[goals](../goals.md) (KR) · [blueprint](../blueprint.md) (design, risks) · [plan](../plan.md) (milestones) · [tracker](../tracker.md) (T, B) · [BUGS](../BUGS.md) · [LOG](../LOG.md) (append-only) · [README](../README.md) (public face)

## Read this first, by role
| If you are | Read first | Then |
| --- | --- | --- |
| Owner | SHIP_READINESS | DECISIONS, NOT_MEASURED |
| Builder | ARCHITECTURE | FRD, RUNBOOK |
| Reviewer | TRACEABILITY | DATA_PRIVACY_SECURITY, TEST_STRATEGY |

## Conventions
IDs, status words, evidence rules: [GLOSSARY](GLOSSARY.md). Facts and counts live in [STATE](STATE.md); other documents link to it.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
