import type { Project } from './types';

export const BUNK: Project = {
  slug: 'bunkbudget', idx: 'S5', name: 'BunkBudget', kind: 'Coursework', hue: '#34d399', status: 'Released 2.1.1', tone: 'done',
  tagline: 'A dark-mode attendance planner with NA-aware maths, a bunk budget, recovery mode and a PDF parser that runs in the browser.',
  period: 'Nov 2026',
  role: 'Author: product, frontend, API and deployment configuration.',
  problem: {
    headline: 'Students track attendance in their heads and discover a shortage too late.',
    context: ['College rules need 75% attendance. Slots marked "No Attendance" must not count, subjects vary, and the question that matters is "how many can I skip, and what must I attend to recover?"'],
    stakes: [['Core rule', 'Percentage = Present ÷ (Total − NA) = Present ÷ (Present + Absent)', 'doc', 'README']],
  },
  constraints: ['No framework or build step on the frontend (vanilla JavaScript).', 'Reports are parsed locally; scanned image-only PDFs are not supported and the app says so.', 'Secrets stay in the environment, never in source.'],
  solution: {
    headline: 'Exact formulas, a weekly planner and a private report archive.',
    body: ['The calculator separates attended, conducted and NA slots; a ring shows status against a 75% or 76% target. Above target it computes how many classes can be skipped; below it, how many consecutive classes must be attended. A weekly planner evaluates combinations of days and refuses to call a plan safe until attendance and timetable data are complete.', 'Reports (PDF, CSV, Excel, JSON) are versioned in the browser’s IndexedDB; shortage and timetable PDFs are parsed locally with PDF.js. An optional account syncs subjects through a FastAPI and PostgreSQL backend.'],
    features: [
      ['Bunk budget', 'bunks = ⌊(present − target × total) ÷ target⌋'],
      ['Recovery mode', 'needed = ⌈(target × total − present) ÷ (1 − target)⌉'],
      ['Day-bunking simulation', 'Subtracts one attended class per scheduled occurrence and lists subjects dropping below target'],
      ['Local PDF parsing', 'PDF.js reads text and positions in the browser; no upload'],
      ['Cloud sync', 'JWT sessions, bcrypt hashes, per-user filtering from the token'],
    ],
  },
  stack: [
    { layer: 'Frontend', items: [
      { name: 'HTML5, CSS3, vanilla JavaScript', why: 'No framework, no build step for the app itself.' },
      { name: 'PDF.js (pdfjs-dist ^6.5)', why: 'In-browser PDF text and position extraction; no OCR.' },
      { name: 'localStorage + IndexedDB', why: 'Tracker data and versioned report files stay on the device.' },
    ]},
    { layer: 'Backend', items: [
      { name: 'FastAPI + Uvicorn + Pydantic', ver: 'Python 3.12', why: 'Validates bodies; the role field is not accepted at registration.' },
      { name: 'SQLAlchemy asyncio + asyncpg', why: 'Async PostgreSQL access on Neon.' },
      { name: 'PyJWT + Passlib/bcrypt', why: '60-minute JWTs signed with SECRET_KEY; bcrypt password hashes.' },
    ]},
    { layer: 'Hosting', items: [{ name: 'Netlify, Render, Neon', why: 'Static frontend with an /api proxy rule; FastAPI service described in render.yaml; hosted PostgreSQL.' }] },
  ],
  languages: ['JavaScript', 'Python', 'SQL'],
  spec: [
    ['Single-owner admin', 'Registration always assigns role "student"; /api/admin/stats needs role admin and the ADMIN_EMAIL from the environment; other admin rows are demoted at startup', 'doc', 'README'],
    ['Versions', 'Project release 2.1.1; Node 22.13 for the build; Python 3.12', 'doc', 'TECH_STACK.md (11 Nov 2026)'],
    ['Deployment status', 'Configured, not verified live: on 11 Nov 2026 the configured Render hostname responded "no-server", so the backend had to be deployed and /api/health checked before login or cloud sync could be relied on', 'doc', 'TECH_STACK.md'],
  ],
  arch: {
    title: 'BunkBudget data paths',
    nodes: [
      { id: 'ui', label: 'Browser app', sub: 'vanilla JS', detail: 'Calculator, planner and archive; all maths runs locally.', col: 0, row: 1 },
      { id: 'idb', label: 'IndexedDB', sub: 'report versions', detail: 'Uploaded reports with version history, per browser.', col: 1, row: 0 },
      { id: 'pdf', label: 'PDF.js', sub: 'local parse', detail: 'Reads shortage and timetable PDFs in the browser.', col: 1, row: 1 },
      { id: 'api', label: 'FastAPI', sub: 'JWT · bcrypt', detail: 'Optional cloud sync; protected routes filter by the user id from the token.', col: 1, row: 2 },
      { id: 'pg', label: 'PostgreSQL (Neon)', sub: 'users · subjects', detail: 'Accounts and subject attendance.', col: 2, row: 2 },
    ],
    edges: [['ui', 'idb'], ['ui', 'pdf'], ['ui', 'api'], ['api', 'pg']],
  },
  decisions: [
    { q: 'Frontend framework?', chose: 'None.', rejected: 'React or Vue', why: 'A static site with a tiny surface area; fewer dependencies to audit.' },
    { q: 'Where do reports live?', chose: 'In the browser (IndexedDB), parsed locally.', rejected: 'Uploading reports to a server', why: 'Attendance reports are personal; no upload is needed.' },
  ],
  hard: [{ problem: 'A bunk planner must not mislead.', approach: 'The planner flags missing attendance or timetable data and refuses to call a plan safe until the data is complete.', result: 'It cannot claim safety it has not computed.' }],
  proof: [
    { n: '2.1.1', label: 'released version', ev: 'doc', src: 'TECH_STACK.md' },
    { n: '60 min', label: 'JWT lifetime', ev: 'doc', src: 'README' },
  ],
  limits: ['The Render backend was not live when checked on 11 Nov 2026. Scanned image-only PDFs need manual entry.'],
  skills: ['Vanilla JavaScript application design', 'Client-side PDF parsing', 'IndexedDB versioning', 'FastAPI, JWT and bcrypt auth', 'Async SQLAlchemy', 'Deployment configuration'],
  lab: 'bunk',
};

export const KADAISI: Project = {
  slug: 'kadaisi-parcel', idx: 'S6', name: 'Kadaisi Parcel', kind: 'Systems', hue: '#f2b84b', status: 'Deployed · pre-launch', tone: 'build',
  tagline: 'Same-day parcel delivery for Chennai: fixed price, a 4-digit code at the door and private phone numbers, told through a scroll-driven 3D night road.',
  period: 'Nov – Dec 2026',
  role: 'Builder: product, frontend, database rules and deployment, built with Claude Code and verified by tests. The commits are under my account.',
  link: { href: 'https://kadaisi-parcel.vercel.app', text: 'kadaisi-parcel.vercel.app' },
  problem: { headline: 'Sending one parcel across a city means calls, haggling and handing your number to a stranger.', context: ['Senders (people and small shops) need a price before they commit, a rider they can find, and proof the right person received the parcel.'], stakes: [['Personas', 'Sender, rider with own vehicle, receiver without an account', 'doc', 'goals.md']] },
  constraints: ['The browser is untrusted: Postgres enforces every rule.', 'Contact details are not shown before a rider accepts.', 'Initial JavaScript at most 250 KB gzipped.'],
  solution: { headline: 'Fixed fares, a live rider map and a delivery code, with the rules in the database.', body: ['Clients read under row-level security and write only through database functions. Riders go on duty with consent and can switch to ghost mode. A delivery closes only with the receiver’s code.', 'The public site is a 3D night road that stages the story of a 60-second film as the visitor scrolls, with a flat video fallback for browsers without WebGL.'], features: [['Fixed quote', 'Fare computed in the database; a test checks it agrees with the website'], ['4-digit handover', 'Wrong codes are counted and the delivery locks'], ['Private contact', 'Phone numbers appear only after acceptance'], ['Installable PWA', 'Works as a website and a home-screen app']] },
  stack: [
    { layer: 'Frontend', items: [{ name: 'React 18 + TypeScript + Vite', why: 'Static build with route-level loading.' }, { name: 'Three.js', why: 'The 3D road and story scenes, loaded when needed.' }, { name: 'Leaflet', why: 'Live rider map.' }, { name: 'Tailwind CSS', why: 'Light and dark themes.' }] },
    { layer: 'Data and rules', items: [{ name: 'Supabase: Auth, Postgres, Realtime', why: 'Row-level security and database functions keep rules in one place.' }] },
    { layer: 'Quality', items: [{ name: 'Vitest, Playwright, axe', why: 'Unit, real-database security, end-to-end and accessibility tests.' }] },
  ],
  languages: ['TypeScript', 'SQL'],
  spec: [
    ['Tests', '152 / 152 unit, real-database security and component tests (local)', 'doc', 'TEST_REPORT.md'],
    ['Initial JavaScript', '104.7 KB gzipped against a 250 KB limit (6 Dec 2026)', 'doc', 'goals.md'],
    ['Lighthouse (local, mobile)', '17 public pages: performance 96–98, accessibility 100', 'doc', 'TEST_REPORT.md'],
    ['Database exposure', 'Row-level security on every table; anonymous visitors can run only 3 functions', 'doc', 'blueprint.md'],
  ],
  arch: { title: 'Kadaisi Parcel trust boundary', nodes: [
      { id: 'web', label: 'PWA', sub: 'React · Three.js', detail: 'Public site, booking, rider screens. Treated as untrusted.', col: 0, row: 1 },
      { id: 'rpc', label: 'Database functions', sub: 'only write path', detail: 'Quote, create shipment, request pickup, advance with code.', col: 1, row: 0 },
      { id: 'rt', label: 'Realtime', sub: 'presence · status', detail: 'Rider positions, shipment and request updates.', col: 1, row: 2 },
      { id: 'db', label: 'Postgres', sub: 'row-level security', detail: 'Every table is protected by policy.', col: 2, row: 1 },
    ], edges: [['web', 'rpc'], ['web', 'rt'], ['rpc', 'db'], ['rt', 'db']] },
  decisions: [{ q: 'Where do the rules live?', chose: 'In Postgres (RLS and functions).', rejected: 'A custom API server', why: 'One place for auth, realtime and rules, and less to run.' }],
  hard: [{ problem: 'After delivery the sender stayed connected to the rider, with contact details visible.', approach: 'Found in testing and review, then fixed.', result: 'Contact is tied to an active, accepted delivery.' }],
  proof: [{ n: 'Live', label: 'public site (checked 7 Dec 2026)', ev: 'ok', src: 'kadaisi-parcel.vercel.app' }, { n: '152', label: 'tests passing locally', ev: 'doc', src: 'TEST_REPORT.md' }],
  limits: ['Not open for real deliveries: the legal position on goods carriage and the film is still open, and there are no usage numbers yet.', 'No online payment and no monitoring. Smoothness on mid-range phones is still being worked on.'],
  skills: ['Row-level security design', 'Realtime web apps', '3D web storytelling', 'Progressive Web Apps', 'Accessibility testing', 'Product scoping'],
};

export const CAMPUS: Project = {
  slug: 'campus-innovation-os', idx: 'S7', name: 'Campus Innovation OS', kind: 'Systems', hue: '#ff9f68', status: 'Prototype', tone: 'proto',
  tagline: 'Turns student ideas into verified projects: evidence-backed stages, mentor review and a department view of what is really moving.',
  period: 'Nov – Dec 2026',
  role: 'Product and build: PRD, blueprint, web app and 3D landing page, built with Claude Code.',
  problem: { headline: 'Student work is scattered, projects stall after the prototype, and departments count innovation by hand.', context: ['Evidence sits across GitHub, certificates, spreadsheets and chat groups, with no consistent mentor review.'], stakes: [['Users', 'Students, faculty mentors, department heads, platform administrators', 'doc', 'README']] },
  constraints: ['Evidence over unsupported claims.', 'Private by default; students control visibility.', 'People verify achievements; AI does not certify them.'],
  solution: { headline: 'One record from student profile to project outcome.', body: ['Builder profiles, an Idea → Prototype → Validation → Pilot → Launched tracker that requires evidence to advance, and a department dashboard with CSV export.', 'Authorisation is enforced on the server and in the database, not only hidden in the interface.'], features: [['Stage gates', 'Mentors approve, request changes or reject with a reason'], ['Builder profile', 'Skills, projects and evidence with visibility controls'], ['Department Pulse', 'Projects by stage, review turnaround, CSV export']] },
  stack: [
    { layer: 'Web', items: [{ name: 'Next.js 14 + TypeScript', why: 'App Router pages and route handlers.' }, { name: 'Tailwind CSS, Recharts, Zod', why: 'Interface, charts and input validation.' }, { name: 'Three.js', why: 'The landing page scene.' }] },
    { layer: 'Data', items: [{ name: 'Supabase: Auth, Postgres RLS, Storage', why: 'Access enforced next to the data; stage changes go through a database function.' }] },
  ],
  languages: ['TypeScript', 'SQL'],
  spec: [['Local verification', '113 / 113 Vitest, 26 / 26 app end-to-end, 121 / 121 contrast checks (24 Nov 2026)', 'doc', 'MERGED_SITE.md']],
  arch: { title: 'Campus Innovation OS', nodes: [
      { id: 'web', label: 'Next.js app', sub: 'role dashboards', detail: 'Student, mentor, department and admin screens.', col: 0, row: 1 },
      { id: 'rpc', label: 'Stage transition', sub: 'database function', detail: 'Moves a project only through an approved review.', col: 1, row: 0 },
      { id: 'db', label: 'Postgres', sub: 'RLS', detail: 'Profiles, projects, evidence and history.', col: 2, row: 1 },
    ], edges: [['web', 'rpc'], ['rpc', 'db'], ['web', 'db']] },
  decisions: [{ q: 'Who verifies an achievement?', chose: 'A human mentor.', rejected: 'AI certification', why: 'A verification badge is only worth the accountability behind it.' }],
  hard: [{ problem: 'A tracker is worthless if anyone can move their own project forward.', approach: 'Stage changes require evidence and a mentor decision, applied by a database function.', result: 'The history shows who approved each step.' }],
  proof: [{ n: '474', label: 'tests passing on a fresh clone', ev: 'ok', src: 'npm test, 20 Dec 2026' }, { n: '26', label: 'app end-to-end tests (local, 24 Nov)', ev: 'doc', src: 'MERGED_SITE.md' }],
  limits: ['Not run against a real Supabase project: without credentials the dashboards use demo data.', 'No pilot department yet.'],
  skills: ['Product requirements', 'Role-based access', 'Workflow design', 'Next.js', 'Data visualisation'],
};
