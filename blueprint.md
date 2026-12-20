# blueprint
## 1 Scope
Static portfolio. In: pages, in-browser labs, PDFs, contact relay. Out: server code, database, auth.
## 2 Architecture
```mermaid
flowchart LR
  V[Visitor] --> CDN[Vercel static + headers]
  CDN --> APP[Next export: content -> routes, labs, 3D]
  APP -->|contact POST| FS[FormSubmit]
  APP -->|page views| VA[Vercel Analytics]
  DEV[owner repo] --> CI[GitHub Actions] 
  DEV -->|manual CLI| CDN
```
| Component | Owns |
|---|---|
| src/content | all claims and copy |
| src/app | routes, print pages, evidence.json, feed |
| src/labs | pure rule engines (parity-tested) |
| src/components | UI, 3D scenes |
Trust boundaries: browser -> formsubmit.co; deploy credentials on the owner's machine.
## 3 Stack
| Choice | Why | Rejected |
|---|---|---|
| Next 16 static export | no server to run | SSR; plain HTML |
| Three.js | custom scenes | video-only hero |
| Playwright + Lighthouse | checks the built output | unit tests only |
## 4 Data
No database. Project/Row/Claim types in src/content/types.ts, ledger.ts. Retention: contact messages live in the owner's inbox; no cookies set by site code; localStorage holds theme/mode only.
## 5 Interfaces
POST FormSubmit JSON {name,email,role,message}; failure -> visible email fallback. GET /evidence.json, /feed.xml. No versioning (static).
## 6 Flows
```mermaid
sequenceDiagram
  Visitor->>Site: submit form
  alt honeypot filled
    Site-->>Visitor: "Sent" (nothing leaves)
  else relay ok
    Site->>FormSubmit: POST
    Site-->>Visitor: Sent
  else relay down or error
    Site-->>Visitor: email address
  end
```
Second failure path: WebGL absent or < ~24 fps -> static Zen page.
## 7 NFRs
Perf/a11y: KR1.2, home perf >=0.4 on CI. Availability: Vercel SLA only [A]. Cost ceiling: 0/month. RPO 0 (git); RTO <=10 min (rollback). WCAG AA.
## 8 Security (STRIDE) and PII
| Threat | Control |
|---|---|
| Spoofing | HTTPS + HSTS |
| Tampering | CSP, static files; GitHub/Vercel account 2FA [A-003] |
| Repudiation | git history, LOG.md |
| Info disclosure | public repo: no secrets (scanned T-003); phone is public (B-03) |
| DoS | CDN |
| Elevation | no auth surface |
| Form spam | honeypot (tested) |
PII: visitor name/email/message -> FormSubmit -> inbox. Third-party names on certificates: owner's own only.
## 9 AI
None at runtime.
## 10 Delivery
Envs: local mirror, production. Gates: typecheck, parity, build, links, e2e, Lighthouse. Deploy: `vercel deploy --prod` from a mirror (D-003). Rollback: Vercel instant rollback.
## 11 Observability
Analytics page views. No uptime alert (R-005, T-016).
## 12 Tests
Parity 1,400 · e2e: smoke, security headers/CSP, 22 sitemap routes at 360 px · Lighthouse 3 routes · link check.
## 13 Layout
src/{app,components,content,labs} · tests · scripts · public.
## 14 ADRs
Moved to [docs/DECISIONS.md](docs/DECISIONS.md) on 2026-12-20 (single source). Original text below is SUPERSEDED.
**D-001 contact** (cost .4, upkeep .3, control .3): FormSubmit 4.1 / serverless+mail 3.3 / own server 2.2 -> FormSubmit. Revisit: lost mail or spam.
**D-002 hosting** (cost .4, upkeep .3, headers .3): Vercel 5,5,5=5.0 / Netlify 5,4,5=4.7 / Hostinger 2,3,5=3.2 -> Vercel. Reversible (.htaccess kept).
**D-003 deploy** (drift risk .5, effort .3, control .2): Vercel Git integration 5,5,3=4.6 / Actions deploy job 4,3,4=3.7 / manual CLI 2,2,5=2.6 -> recommend Git integration; needs owner (B-04). Until then manual.
## Risks (PxI /25; owner: project owner)
| ID | Risk | PxI | Mitigation / trigger |
|---|---|---|---|
| R-001 | FormSubmit down | 6 | email fallback, tested / alert shown |
| R-002 | CSP needs 'unsafe-inline' | 6 | static content only / any user input rendered |
| R-003 | Lighthouse near budget (0.82 vs 0.80) | 12 | T-015 / CI fail |
| R-004 | iCloud stalls builds | 9 | build in mirror |
| R-005 | outage unnoticed | 8 | T-016 |
| R-006 | dated repo numbers go stale | 12 | T-017 / repo push |
| R-007 | live differs from main | 8 | D-003 |
## Assumptions
| ID | Assumption | Falsify |
|---|---|---|
| A-001 | recruiters value verifiability | 5 recruiter/mentor reactions (T-014) |
| A-002 | KR3 targets are realistic | 30 days of data |
| A-003 | 2FA on GitHub and Vercel | owner checks |
