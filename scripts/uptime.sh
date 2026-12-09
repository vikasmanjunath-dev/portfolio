#!/usr/bin/env bash
# T-016: fails if a key page is down or the security headers disappear. Usage: scripts/uptime.sh [base-url]
set -u
BASE="${1:-https://vikas-manjunath.vercel.app}"; fail=0
for p in / /brief/ /work/finos/ /evidence/ /evidence.json /Vikas_Manjunath_Resume.pdf; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --retry 2 --max-time 30 "$BASE$p")
  [ "$code" = 200 ] || { echo "FAIL $p -> $code"; fail=1; }
done
headers=$(curl -sI --retry 2 --max-time 30 "$BASE/")
for h in content-security-policy x-frame-options x-content-type-options referrer-policy permissions-policy; do
  printf '%s' "$headers" | grep -qi "^$h:" || { echo "FAIL missing header $h"; fail=1; }
done
[ $fail = 0 ] && echo "ok $BASE"
exit $fail
