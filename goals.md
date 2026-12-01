# goals
Vision: a recruiter can verify the work without trusting the author. Users: internship recruiters (primary), judges, founders.
North Star: verified-claim visits that end in contact. Inputs: contact submissions, case-file opens (needs Vercel Analytics enabled, B-02).
| KR | Target | Measure |
|---|---|---|
| O1.KR1 | CI green on main, every push | GitHub Actions |
| O1.KR2 | Lighthouse mobile: a11y >= 0.98 case pages; perf >= 0.8 case, >= 0.9 /brief/ | scripts/lh-budget.mjs |
| O2.KR1 | 5 security headers + CSP on production | curl -I |
| O2.KR2 | custom domain with HTTPS | B-01 |
| O3.KR1 | 0 claims without evidence tag/source | /evidence.json |
Guardrails: parity 1,400/1,400; no invented claims; internal links 0 broken.
Non-goals: CMS, accounts, own server/database (D-001).
Kill/pivot: a domain or backend that adds recurring cost without owner approval is dropped.
