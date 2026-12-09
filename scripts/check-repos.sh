#!/usr/bin/env bash
# T-017: re-runs the public repos' tests and compares with the counts stated in src/content/run.ts.
# Runs third-party install scripts from my own repositories, so run it by hand. Exit 1 = the site is stale or a repo is broken.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; TMP="$(mktemp -d)"; fail=0
for pair in vybes-lynk:VYBES-LYNK campus-innovation-os:Campus-Innovation-OS; do
  slug=${pair%%:*}; repo=${pair#*:}
  want=$(grep "'$slug':" "$ROOT/src/content/run.ts" | grep -oE '[0-9]+ / [0-9]+ tests' | cut -d' ' -f1)
  git clone -q --depth 1 "https://github.com/vikasmanjunath-dev/$repo.git" "$TMP/$repo" || { echo "FAIL $repo clone"; fail=1; continue; }
  got=$( (cd "$TMP/$repo" && npm ci --no-audit --no-fund >/dev/null 2>&1 && npm test 2>&1) | grep -E '^ +Tests ' | grep -oE '[0-9]+ passed' | cut -d' ' -f1)
  if [ -n "$want" ] && [ "$got" = "$want" ]; then echo "ok $repo $got tests"; else echo "FAIL $repo: site says ${want:-?}, run shows ${got:-no result}"; fail=1; fi
done
rm -rf "$TMP"; exit $fail
