#!/usr/bin/env bash
# One command to build and test outside the iCloud-synced Desktop (R-004). Usage: scripts/verify.sh [--deploy]
# Mirror lives in ${VERIFY_DIR:-$HOME/.cache/portfolio-verify}; node_modules is reused between runs.
set -eu
SRC="$(cd "$(dirname "$0")/.." && pwd)"; B="${VERIFY_DIR:-$HOME/.cache/portfolio-verify}"; mkdir -p "$B"
rsync -a --delete --exclude .next --exclude out --exclude node_modules --exclude .git --exclude .vercel "$SRC/" "$B/"
[ -d "$SRC/.vercel" ] && rsync -a "$SRC/.vercel/" "$B/.vercel/"
cd "$B"; [ -x node_modules/.bin/next ] || npm ci --no-audit --no-fund
npm run typecheck && npm run build && npm run test:parity && npm run test:links && npx playwright test --reporter=line
if [ "${1:-}" = "--deploy" ]; then vercel deploy --prod --yes; fi
