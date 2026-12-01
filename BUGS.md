# bugs
BUG-001 CI: /work/finos/ perf 0.77-0.79 < 0.8. Cause: clip poster (91 KB) and video loaded below the fold, delaying LCP. Fix: load near viewport, reserve size. Local 3 runs: 0.85/4.1s -> 0.91-0.92/3.2s. Test: tests/security.spec.ts (clip). CI run 46604751068: 0.82, passed.
BUG-002 Production sent only HSTS: .htaccess is ignored by Vercel. Fix: vercel.json. Test: CSP tests on 5 routes. Live: 5 headers verified by curl.
BUG-003 /evidence/ a11y 0.95: role="row" children lacked cell roles. Fix: cell/columnheader roles. Test: tests/routes.spec.ts. Live 2026-12-01 (live regression run passed).
BUG-004 Home hero kept the dive scroll styles after Zen switched on: phones could scroll sideways (90 px on CI) and pressing Z mid-dive left the hero scaled or faded. Cause: Dive animation effect never cleared inline styles. Fix: reset in cleanup. Test: tests/routes.spec.ts (failed before, passes after). Live 2026-12-01 (live regression run passed).
BUG-005 CI: Lighthouse crashed on / (DevTools Network.getResponseBody timeout), run 46609324484. Fix: retry once on crash only; budgets unchanged.
