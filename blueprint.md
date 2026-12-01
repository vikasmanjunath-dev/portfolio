# blueprint
Next 16 static export -> Vercel. src/content (data) -> src/app routes; src/labs pure engines; Three.js scenes in src/components. External: FormSubmit (contact), Vercel Analytics.
Trust boundary: browser -> formsubmit.co only (connect-src).
NFR: see goals O1.KR2, O2.KR1.
## Security
| Threat | Control |
|---|---|
| Injection/XSS | static content; CSP (script 'unsafe-inline' needed by Next inline scripts, R-002) |
| Clickjacking | frame-ancestors 'none', X-Frame-Options |
| Form spam | honeypot (tested) |
| Header drift | vercel.json (live host) and public/.htaccess (Hostinger); tests/security.spec.ts reads vercel.json |
## ADR
D-001 Contact backend. Options (score /5: cost 40%, upkeep 30%, control 30%): FormSubmit 5/5/2=4.1; Vercel function + mail API 3/3/4=3.3; own server 1/1/5=2.2. Keep FormSubmit. Revisit: spam or lost messages. Reversible: FORM_URL.
## Risks
R-001 FormSubmit outage loses messages; mailto fallback only when FORM_URL empty. R-002 inline-script CSP. R-003 Lighthouse runner variance. R-004 iCloud folder stalls builds; build in a mirror.
## Assumptions
A-001 "Production launch" = hardened site + custom domain; no new server (falsify: owner asks for one). A-002 phone on public resume is intended (see B-03).
