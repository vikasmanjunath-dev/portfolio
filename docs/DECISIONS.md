# DEC Decisions, assumptions and open questions
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: owner, reviewer   Answers: Which choices were made, why, and what waits on the owner?
Classification: public
Source of truth: blueprint.md (original text), tracker.md blockers
Current as of: a282a3a (branch hardening), 2026-12-20

These ADRs were moved here from `blueprint.md` §14 (single source). Scores are the owner's earlier weighted matrices.

## Decisions
| ID | Decision | Alternatives (score) | Why | Reversible | Revisit when |
| --- | --- | --- | --- | --- | --- |
| D-001 | Contact via FormSubmit | FormSubmit 4.1; serverless + mail 3.3; own server 2.2 | Cost .4, upkeep .3, control .3 | Yes | Lost mail or spam |
| D-002 | Host on Vercel | Vercel 5.0; Netlify 4.7; Hostinger 3.2 | Cost, upkeep, header control | Yes (`.htaccess` kept) | A better free host or a custom domain need |
| D-003 | Deploy: Vercel Git integration recommended | Git integration 4.6; Actions deploy job 3.7; manual CLI 2.6 | Removes live-vs-main drift (R-007) | Yes | Until owner answers B-04, manual CLI stays |
| D-004 | Keep phone number public (B-03) | n/a | Owner decision 2026-12-18 | Yes | Owner changes mind |
| D-005 | Docs live in `docs/`; planning files stay in repo root | Move all into docs/ | Keeps existing IDs and links working | Yes | A merge of both trees |

Next free: D-006.

## Assumptions
| ID | Assumption | Falsify by |
| --- | --- | --- |
| A-001..A-003 | See `blueprint.md` (recruiters value verifiability; KR3 realistic; 2FA on GitHub and Vercel) | T-014, 30 days of data, owner check |
| A-004 | Depth = Pilot: a live public site that takes personal data via a form, with no regulated users | Owner states a different bar |
| A-005 | Locale: English, ISO dates, INR and IST where money or time appear | Owner |
| A-006 | Autonomy = decide-and-flag; docs only, no product code changed | Owner |

## Pending (owner)
| ID | Decision | Recommendation | Cost of waiting |
| --- | --- | --- | --- |
| B-01 | Custom domain, and spend money? | Keep vercel.app until traffic exists | Low |
| B-04 | Connect GitHub to Vercel for auto-deploy | Yes (D-003) | Live can lag main |
| B-05 | Who receives /brief/ (T-014)? | 5 recruiters or mentors this week | KR3 has no data; kill/pivot check 2027-02-28 |
| OQ-01 | FormSubmit and Vercel Analytics retention terms | Read both, record in DPS | Privacy statement incomplete |
| OQ-02 | Is 2FA on GitHub and Vercel? | Confirm and tick A-003 | TH-05 unproven |
| OQ-03 | Is production the same build as main? | Partly answered 2026-12-20: `uptime.sh` ok (6 URLs, 5 headers); live `/evidence.json` has the same 169 claims and 14/153/2 split as the local build. No build hash compared. `origin/main` is 570a9e6, `origin/hardening` a282a3a (ahead by log-only commits); local HEAD 60039b8 is unpushed | R-007 |

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | Moved ADRs from blueprint.md; added D-004, D-005, assumptions A-004..A-006, OQ-01..03 |
