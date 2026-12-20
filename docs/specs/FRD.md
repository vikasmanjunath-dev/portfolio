# FRD Functional requirements
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: builder, tester, reviewer   Answers: What does the site do, and what proves each behaviour?
Classification: public
Source of truth: src/app, src/components, tests/*.spec.ts
Current as of: a282a3a (branch hardening), 2026-12-20

Rank: MoSCoW. Status words follow [GLOSSARY](../GLOSSARY.md). "Seen working" needs a dated run; none is claimed here beyond the e2e run in [STATE](../STATE.md).

| ID, rank | The site shall | Fit criterion | Status | Evidence | Gap |
| --- | --- | --- | --- | --- | --- |
| FR-01, Must | Give each of the 11 projects a case file at `/work/<slug>/` | 11 slugs resolve; 4 core listed first | Built, Unit-tested | `src/content/index.ts:6-12`; `tests/routes.spec.ts` (22-route phone sanity) | Content accuracy is self-reported (see NOT_MEASURED CL-03) |
| FR-02, Must | Tag every claim `ok`, `doc` or `self` with a source | 0 claims without a source | Built | `src/content/ledger.ts:17`; `/evidence.json` | Count must be re-read from the build (STATE) |
| FR-03, Must | Publish the claim ledger as `/evidence/` and `/evidence.json` | Filter by class works; JSON returns 200 | Unit-tested | `tests/smoke.spec.ts` "evidence ledger filters"; `tests/routes.spec.ts` table roles | None |
| FR-04, Must | Run four ported rule engines in the browser (DueClock, AkaarAI, FIN-OS, VYBES privacy) | Ports match the Python originals on all saved cases | Unit-tested for 3 of 4 | `scripts/parity/*.parity.mts`: 400, 500, 500 cases, 0 mismatches | VYBES privacy lab has no parity test; generators need private repo (AkaarAI) |
| FR-05, Must | Offer Verify (V), Zen (Z), palette (Cmd/Ctrl+K) and theme (T) modes | Key presses toggle each mode | Unit-tested | `tests/smoke.spec.ts` "keyboard modes" | T key not asserted by name in test |
| FR-06, Must | Send contact messages through the relay and fall back to a visible email on failure | Success shows "Sent"; relay error shows email | Unit-tested (relay mocked) | `tests/smoke.spec.ts` contact tests; `src/components/Client.tsx:89` | Real relay delivery is not in CI (CL-06) |
| FR-07, Must | Drop bot submissions silently | Filled hidden field sends no request | Unit-tested | `tests/smoke.spec.ts` "honeypot" | Only the one trap field; no rate limit |
| FR-08, Should | Reorder the home page by visitor type via `?for=` | `?for=judge` sets the switch | Unit-tested | `tests/smoke.spec.ts` | recruiter and founder presets not tested |
| FR-09, Should | Match a pasted job description to projects and name gaps | Ranks projects, lists unmatched terms | Unit-tested | `tests/smoke.spec.ts` "JD matcher" | Vocabulary is hand-written (`src/content/match.ts`) |
| FR-10, Should | Serve print routes and PDFs from the same content | PDFs exist and return 200 | Partly | `public/*.pdf`; uptime check of the résumé PDF | PDFs are built by hand (`npm run pdfs`); not checked against the site text |
| FR-11, Should | Publish essays at `/writing/<slug>/` with `/feed.xml` | Permalink and feed return 200 | Unit-tested | `tests/smoke.spec.ts` "essay permalink" | None |
| FR-12, Should | List certificates with filter, search and image view | Filter and open work | Unit-tested | `tests/smoke.spec.ts` "certificates page" | Certificates are self-supplied images |
| FR-13, Must | Fall back to a static page when WebGL is absent or under ~24 fps | Zen page shown | Partly | `src/components/Dive.tsx:45`; `DiveScene.tsx:177` | No test forces the low-fps path |
| FR-14, Must | Serve `/brief/` with the captioned tour video | Video and captions load | Unit-tested | `tests/smoke.spec.ts` "brief page" | Narration is synthetic and labelled |
| FR-15, Must | Return an honest 404 | Unknown route shows 404 page | Unit-tested | `tests/smoke.spec.ts` | None |

Next free ID: FR-16. Withdrawn: none.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue from code, tests and README |
