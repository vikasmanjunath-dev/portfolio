# bugs
BUG-001 CI: /work/finos/ perf 0.77-0.79 < 0.8. Cause: clip poster (91 KB) and video loaded below the fold, delaying LCP. Fix: load near viewport, reserve size. Local 3 runs: 0.85/4.1s -> 0.91-0.92/3.2s. Test: tests/security.spec.ts (clip). Not yet confirmed on CI.
BUG-002 Production sent only HSTS: .htaccess is ignored by Vercel. Fix: vercel.json. Test: CSP tests on 5 routes. Not yet live.
