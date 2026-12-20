# LIC Licence and dependency register
Version: 1.0   Date: 2026-12-20   Status: DRAFT
Owner: Project owner   Reader: owner, reviewer   Answers: What does the site depend on and under which licence?
Classification: public
Source of truth: package.json, node_modules/*/package.json read 2026-12-20
Current as of: a282a3a (branch hardening), 2026-12-20

| Dependency | Version | Licence | Use | Risk |
| --- | --- | --- | --- | --- |
| next | 16.4.6 | MIT | Build, static export | Low |
| react, react-dom | 19.3.1 | MIT | UI | Low |
| three | 0.187.0 | MIT | 3D hero | Low |
| lenis | 1.3.27 | MIT | Smooth scroll | Low |
| @vercel/analytics | 2.0.1 | MIT | Page views | Third-party data flow (see DPS) |
| @fontsource-variable/geist, geist-mono; @fontsource/instrument-serif | 5.3.0 | OFL-1.1 | Fonts, self-hosted | Low |
| @playwright/test | 1.65.1 | Apache-2.0 | Tests (dev) | Low |
| typescript | 5.9.3 | Apache-2.0 | Types (dev) | Low |
| serve | 14.2.8 | MIT | Local preview (dev) | Low |

Project licence: MIT (`LICENSE`). Transitive licences NOT CHECKED: run a licence scan [UNKNOWN: tool choice -> owner]. Tour narration is a synthetic voice; its licence terms are [UNKNOWN: -> owner].

## Document control
| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 1.0 | 2026-12-20 | Documentation engineer | First issue |
