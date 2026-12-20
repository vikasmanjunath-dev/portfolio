# CLAIMS Claims register (not measured)
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: owner, recruiter-facing   Answers: What may the owner say about this site today, and what must wait for evidence?
Classification: public
Source of truth: STATE.md, tracker.md changelog, scripts/parity
Current as of: a282a3a (branch hardening), 2026-12-20

Claim rule: number, test set, limits, date in one place. States: may say, must not say yet, retired.

| ID | Claim | State | Number, set, limits, date | Unlock for "must not say yet" |
| --- | --- | --- | --- | --- |
| CL-01 | "The lab ports match the real Python rule engines" | may say | 1,400 saved random cases (400 DueClock, 500 AkaarAI, 500 FIN-OS), 0 mismatches, 2026-12-20; VYBES lab not covered; proves copy fidelity, not rule correctness | n/a |
| CL-02 | "Every claim on the site shows its evidence class" | may say | 169 claims: 14 checkable, 153 documented, 2 self-reported, 2026-12-20 build; classes are self-assigned | n/a |
| CL-03 | "The case-file content is accurate" | must not say yet | 153 of 169 claims rest on private owner documents | Third-party review or public repos for more claims |
| CL-04 | "Site is fast" | must not say yet | Live mobile perf 0.98-1.0 on 5 pages, home 0.75, 2026-12-18; Lighthouse, one lab setup | A rerun with spread over several runs |
| CL-05 | "Accessible (WCAG AA)" | must not say yet | Lighthouse a11y 1.0 on 6 pages 2026-12-18; automated checks cover a fraction of WCAG | Manual screen-reader and keyboard audit |
| CL-06 | "Contact form delivers messages" | must not say yet | Relay mocked in CI; one live test recorded 2026-11-22 (memory), no dated log in repo | Dated live send and receipt |
| CL-07 | "Secure" | must not say yet | 5 headers tested; CSP has `unsafe-inline`; no pen test | Narrow: "has CSP and 4 other headers, tested 2026-12-20" |
| CL-08 | "High availability" | must not say yet | No uptime measurement (NFR-10) | 30+ days of uptime logs |
| CL-09 | "Private and cookie-free" | must not say yet | NFR-12 not checked in a browser | Cookie inspection run |

Next free: CL-10.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
