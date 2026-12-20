# RUN Runbook and environment switches
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: owner   Answers: How do I build, test, deploy, roll back and check the live site?
Classification: public
Source of truth: package.json, scripts/, vercel.json
Current as of: a282a3a (branch hardening), 2026-12-20

Run all commands from the repo root. Build and test in the mirror, not in the iCloud folder (R-004).

| Task | Command | Expected | Last run |
| --- | --- | --- | --- |
| Full check | `bash scripts/verify.sh` | ends with `47 passed` | 2026-12-20, passed |
| Dev server | `npm run dev` | http://localhost:4300 | not run today |
| Deploy to production | `bash scripts/verify.sh --deploy` (needs `vercel` login) | deploy URL printed | not run today |
| Live check | `bash scripts/uptime.sh` | `ok https://vikas-manjunath.vercel.app` | not run today (workflow runs every 6 h) |
| Repo re-run | `bash scripts/check-repos.sh` | `ok` per repo (runs third-party install scripts: run by hand) | last recorded 2026-12-09 |
| Dependency audit | `npm audit --omit=dev` | `found 0 vulnerabilities` | 2026-12-20 |
| Secret scan (basic) | `grep -rEIn "(sk_live\|AKIA[0-9A-Z]{12}\|ghp_[A-Za-z0-9]{20}\|BEGIN (RSA\|PRIVATE))" src scripts tests public` | no output | 2026-12-20, no hits |
| Docs check | `python3 tools/docs_check.py` | `docs_check: 0 errors` | 2026-12-20 |
| Diagram check | `npx @mermaid-js/mermaid-cli -i file.mmd -o out.svg` per block (install outside the repo) | file renders | 2026-12-20, 9 of 9 ok |
| Rollback | Vercel dashboard, previous deployment, "Instant rollback" | previous build live | NOT drilled (NFR-11) |
| Change the form relay | edit `FORM_URL` in `src/content/site.ts:6`; empty string falls back to `mailto:` | | |

## Environment switches
| Name | Default | Effect | Who may change |
| --- | --- | --- | --- |
| `VERIFY_DIR` | `~/.cache/portfolio-verify` | Mirror folder for verify.sh | Owner |
| `FORM_URL` (code constant) | FormSubmit endpoint | Empty means mailto fallback | Owner |
| `SITE_URL` (code constant) | `https://vikas-manjunath.vercel.app` | Canonical URLs; also edit `public/robots.txt`, `public/sitemap.xml` | Owner |
No runtime environment variables are read by the app (grep of `process.env` in `src/` returned nothing on 2026-12-20: re-run to confirm after changes).

## Incidents
Site down: run `uptime.sh`; roll back in Vercel; check Vercel status. Form broken: the page already shows an email fallback; switch `FORM_URL` to empty and redeploy.

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
