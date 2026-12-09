// Lighthouse (mobile) score budget. Needs `npm run build` + a server on :4300 (npx serve out -l 4300).
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const BUDGET = [
  ['/', { performance: 0.4, accessibility: 0.95, 'best-practices': 0.95, seo: 0.95 }],
  ['/brief/', { performance: 0.9, accessibility: 0.98, 'best-practices': 0.95, seo: 0.95 }],
  ['/certificates/', { performance: 0.75, accessibility: 0.98, 'best-practices': 0.95, seo: 0.95 }],
  ['/work/kadaisi-parcel/', { performance: 0.75, accessibility: 0.98, 'best-practices': 0.95, seo: 0.95 }],
  ['/work/finos/', { performance: 0.8, accessibility: 0.98, 'best-practices': 0.95, seo: 0.95 }],
];
let fail = 0;
for (const [path, min] of BUDGET) {
  const o = `lh-${path.replace(/\W/g, '_')}.json`;
  const run = () => execFileSync('npx', ['--yes', 'lighthouse@12', `http://localhost:4300${path}`, '--output=json', `--output-path=${o}`, '--quiet', '--chrome-flags=--headless=new --no-sandbox', '--only-categories=performance,accessibility,best-practices,seo'], { stdio: 'inherit' });
  try { run(); } catch { console.log(`retry ${path}: Lighthouse crashed (not a budget result)`); run(); }
  const rep = JSON.parse(readFileSync(o, 'utf8')); const c = rep.categories;
  for (const [k, m] of Object.entries(min)) { const s = c[k].score; const ok = s >= m; if (!ok) fail++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${path} ${k} ${s} (min ${m})`); if (!ok) for (const r of c[k].auditRefs) { const a = rep.audits[r.id]; if (r.weight && a.score !== null && a.score < 1 && k !== 'performance') console.log(`     why: ${r.id} ${(a.details?.items ?? []).slice(0, 3).map((i) => (i.node?.snippet ?? '').slice(0, 110)).join(' | ')}`); } }
}
process.exit(fail ? 1 : 0);
