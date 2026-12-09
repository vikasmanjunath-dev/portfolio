# plan
```mermaid
flowchart LR
  M1[M1 Hardening ✅] --> M2[M2 Content ✅/open] --> M3[M3 Measure] --> M4[M4 Domain]
```
| M | Goal | Tasks | Exit (testable) | P50/P90 | Risk |
|---|---|---|---|---|---|
| M1 | safe, green, live | T-001..T-010 | CI green, 5 headers live | closed 2026-12-01 | - |
| M2 | current work on site | T-011..T-013, T-017, T-018 | 11 case files live; numbers dated | 2h/3h | R-006 |
| M3 | learn if it works | T-014..T-016 | 30 days of analytics; 5 reactions; uptime alert | 30d/45d | A-001 |
| M4 | own domain, proof by others | T-004, T-005 | HTTPS on domain; >=1 permitted quote | 1h/2d | B-01 |
**Critical path:** T-014 (distribution) -> 30-day data -> kill/pivot check 2027-02-28. Parallel: T-015, T-016, T-017.
**T-014 draft:** "I am looking for internships. Could you spend 30 seconds on vikas-manjunath.vercel.app/brief/ and tell me the one thing that is unclear or unconvincing?"
**Release:** branch -> CI -> merge -> deploy -> curl + live tests. Comms: LinkedIn post at M2 close (owner).
**Budget:** 0 money; owner ~2 h/week; +20% buffer on P90.
**Ready:** acceptance and trace written. **Done:** CI green, seen live, recorded.
**Change control:** milestone slip >20% -> ADR + replan.
