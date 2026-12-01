# bugs
BUG-001 CI: /work/finos/ perf 0.77-0.79 < 0.8. Cause: clip poster (91 KB) and video loaded below the fold, delaying LCP. Fix: load near viewport, reserve size. Local 3 runs: 0.85/4.1s -> 0.91-0.92/3.2s. Test: tests/security.spec.ts (clip). CI run 46604751068: 0.82, passed.
BUG-002 Production sent only HSTS: .htaccess is ignored by Vercel. Fix: vercel.json. Test: CSP tests on 5 routes. Live: 5 headers verified by curl.
BUG-003 /evidence/ a11y 0.95: role="row" children lacked cell roles. Fix: cell/columnheader roles. Test: tests/routes.spec.ts. Not yet live.
BUG-004 (open, unreproduced) one run saw home scrollX=1 at 360 px; 16 repeats and 2 full loaded runs clean. Watch the mobile sanity test.
BUG-005 CI: Lighthouse crashed on / (DevTools Network.getResponseBody timeout), run 46609324484. Fix: retry once on crash only; budgets unchanged.
