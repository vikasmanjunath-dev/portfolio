# ARCH Architecture
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: builder, reviewer   Answers: How is the site built, what runs where, and what must not be undone?
Classification: public
Source of truth: src/, next.config.mjs, vercel.json, .github/workflows/
Current as of: a282a3a (branch hardening), 2026-12-20

## 1 Scope
A static Next.js export. No server code, database or login. Contact goes to a third-party relay. Detail on stack choices: [DECISIONS](../DECISIONS.md) and `blueprint.md` §3.

## 2 Context
```mermaid
flowchart LR
  V[Visitor browser] --> CDN[Vercel static hosting + headers]
  CDN --> APP[Static pages, labs, 3D scene]
  APP -->|contact POST| FS[FormSubmit relay]
  APP -->|page views| VA[Vercel Analytics]
  OWN[Owner machine] --> GH[GitHub repo + Actions]
  OWN -->|manual vercel deploy| CDN
  GH -->|scheduled curl| CDN
```
The visitor only ever talks to Vercel, FormSubmit and Vercel Analytics. Deploys are manual from the owner's machine (D-003, open).

## 3 Components
| Component | Responsibility | Technology | Status |
| --- | --- | --- | --- |
| `src/content/` | All copy, claims, project data (`flagship.ts`, `systems.ts`, `builds.ts`, `site.ts`, `ledger.ts`) | TypeScript, `essays.json` | Built |
| `src/app/` | Routes, print pages, `evidence.json`, `feed.xml` | Next 16 app router, static export | Built |
| `src/labs/` | Pure rule engines: `clock.ts`, `akaar.ts`, `finos.ts`, `misc.ts` | TypeScript | Built, parity-tested (3 of 4) |
| `src/components/` | UI, diagrams, 3D (`DiveScene.tsx`), command palette, constellation | React 19, Three.js 0.187, Lenis | Built |
| `scripts/` | Parity, link check, Lighthouse budget, PDFs, OG cards, uptime, repo re-run, verify | Node, Python, bash | Built |
| `tests/` | Playwright specs: smoke, routes, security | Playwright 1.65 | Built |
| `vercel.json`, `public/.htaccess` | Response headers (two hosts; keep in step) | Vercel, Apache | Built |

## 4 One run end to end: contact form
```mermaid
sequenceDiagram
  participant V as Visitor
  participant S as Site (Client.tsx)
  participant F as FormSubmit
  V->>S: submit form
  alt hidden field _honey filled
    S-->>V: shows Sent (no request)
  else relay answers ok
    S->>F: POST JSON
    F-->>S: success
    S-->>V: Sent
  else relay down or error
    S->>F: POST JSON
    F--xS: error or network failure
    S-->>V: shows email address to write to
  end
```
Reading: a bot gets a fake "Sent"; a real failure shows a visible email fallback. Source `src/components/Client.tsx:89`.

## 5 One run end to end: home page 3D
```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Zen: no WebGL, reduced motion, or Zen key
  Loading --> Dive: WebGL ok
  Dive --> Zen: under ~24 fps in first ~2 s
  Dive --> Zen: Z pressed (styles reset, BUG-004)
  Zen --> Dive: Z pressed again [UNKNOWN: confirm re-entry works; no test]
```
Reading: the 3D dive is optional; the page must work in Zen. Sources `Dive.tsx:45`, `DiveScene.tsx:177`.

## 6 Build and release
```mermaid
flowchart LR
  A[push to main or hardening] --> B[typecheck] --> C[parity] --> D[next build] --> E[link check] --> F[Playwright e2e] --> G[Lighthouse budget]
  G --> H{green}
  H -->|manual| I[vercel deploy --prod from mirror]
```
Reading: CI stops at G; production deploy is a human step. Source `.github/workflows/ci.yml`.

## 7 Decisions that must not be undone
1. Static export, no backend (D-001, goals "Won't"). Adding a backend widens the threat surface in [DATA_PRIVACY_SECURITY](DATA_PRIVACY_SECURITY.md).
2. Build in a mirror outside the iCloud-synced Desktop (R-004): deleting `.next` or `out` there hangs builds. Use `scripts/verify.sh`.
3. Keep `vercel.json` and `public/.htaccess` headers identical.

## Known limits
- `'unsafe-inline'` in script and style CSP (R-002): needed by Next inline bootstrap.
- Deploy is manual; live can drift from main (R-007).
- Zen re-entry path untested (marked above).

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue from code and blueprint.md |
