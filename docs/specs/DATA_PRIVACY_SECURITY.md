# DPS Data, privacy, security and threat model
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: security reviewer, owner   Answers: What data touches the site, what threats exist, and what controls are proven?
Classification: public
Source of truth: src/components/Client.tsx, vercel.json, tests/security.spec.ts, blueprint.md §8
Current as of: a282a3a (branch hardening), 2026-12-20

## 1 Data inventory
| Data | Where it goes | Retention | Control |
| --- | --- | --- | --- |
| Contact form: name, email, role, message | Browser to FormSubmit to owner's inbox | In the owner's inbox; FormSubmit retention [UNKNOWN: read FormSubmit terms -> owner] | Honeypot, HTTPS, CSP `connect-src` allows only `self` and `formsubmit.co` |
| Page views | Vercel Analytics | [UNKNOWN: Vercel Analytics retention -> owner] | Script served 200 (tracker B-02); data display not confirmed |
| Theme and mode | Browser localStorage | Until cleared | No personal data |
| Owner's phone and email | Public on site and repo | Permanent | Owner decision B-03 (2026-12-18): keep public |
| Certificates, screenshots | Static files in `public/` | Permanent | Names, QR codes and a child photo redacted or left out per memory note of 2026-11-22; not re-checked in this run |

No cookies are set by site code (not verified in a browser; NFR-12).

## 2 Trust boundaries
```mermaid
flowchart LR
  subgraph Browser
    P[Page + labs]
  end
  subgraph ThirdParty
    FS[formsubmit.co]
    VA[Vercel Analytics]
  end
  subgraph Owner
    M[Deploy credentials on owner machine]
  end
  P -->|JSON| FS
  P -->|beacon| VA
  M -->|vercel CLI| CDN[Vercel]
```
Reading: two outbound calls leave the visitor's browser; the only secret is the owner's deploy login.

## 3 Threats
| ID | Threat | Control | Test | State |
| --- | --- | --- | --- | --- |
| TH-01 | Script injection | CSP default-src self; no user content rendered | `tests/security.spec.ts` (6 routes) | Unit-tested; `unsafe-inline` remains (R-002) |
| TH-02 | Clickjacking | `X-Frame-Options: DENY`, `frame-ancestors 'none'` | header check in uptime | Seen working via uptime workflow [UNKNOWN: last green run date -> owner] |
| TH-03 | Form spam | Honeypot | `tests/smoke.spec.ts` | Partly: no rate limit, no CAPTCHA |
| TH-04 | Relay outage or mail loss | Email fallback | contact failure test | Unit-tested with mock; real delivery NOT VERIFIED |
| TH-05 | Account takeover (GitHub, Vercel) | 2FA assumed (A-003) | none | NOT VERIFIED: owner must confirm |
| TH-06 | Secrets in public repo | Scan done 2026-12-01 (T-003) | none in CI | Stale: no scan since; see `check` in RUNBOOK |
| TH-07 | Dependency vulnerability | `npm audit` | run 2026-12-20: 0 vulnerabilities (prod deps) | Seen working today; not in CI |
| TH-08 | Misleading claims about work | Evidence tags, "not proven" sections | `docs/NOT_MEASURED.md` | Partly: tags are self-assigned |

## Known limits
Controls TH-05 and TH-06 depend on owner action. The relay address appears in `src/content/site.ts:6` in a public repo; spam to it is possible.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
