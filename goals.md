# goals
**Vision:** a reader can check the work without trusting the author.
**Problem:** student portfolios assert; recruiters cannot verify in the seconds they have [A-001].
**Personas:** P1 internship recruiter (primary) · P2 hackathon judge · P3 founder.
**North Star:** contact messages per week from visitors. Inputs: visits, case-file opens, /evidence/ visits (Vercel Analytics).

| KR | Baseline -> target | By | Source |
|---|---|---|---|
| **O1 Reliable** | | | |
| KR1.1 | CI green on main: 5/5 last runs -> every push | ongoing | GitHub Actions |
| KR1.2 | case page perf 0.82, brief 0.92, a11y 1.0 -> >=0.85, >=0.90, >=0.98 | 2027-01-31 | scripts/lh-budget.mjs |
| **O2 Trustworthy** | | | |
| KR2.1 | 169 claims, 0 without source -> keep 0 | ongoing | /evidence.json |
| KR2.2 | checkable claims 14/169 (8%) -> 30 | 2027-02-28 | /evidence.json |
| **O3 Gets replies** | | | |
| KR3.1 | not measured -> 100 visits in 30 days | 2027-01-31 [A-002] | Analytics |
| KR3.2 | not measured -> 3 genuine messages in 30 days | 2027-01-31 [A-002] | inbox |

**Guardrails:** parity 1,400/1,400 · 0 broken internal links · 0 invented claims · recurring cost 0.
**Must:** case files, evidence ledger, contact, résumé PDFs. **Should:** custom domain, testimonials. **Could:** more public repos with run commands. **Won't:** CMS, accounts, own backend (D-001).
**Success:** KR3.2 met. **Kill/pivot:** by 2027-02-28, >=100 visits and 0 messages -> redesign the first screen around /brief/; <30 visits -> the problem is distribution, stop building features.
