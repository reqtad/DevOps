#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/common.sh"
binding=$(compose port frontend 80 | tr -d '\r')
if [[ ! "$binding" =~ ^127\.0\.0\.1:([0-9]+)$ ]]; then
  echo 'Expected the project frontend on loopback.' >&2
  exit 1
fi
export PORTAL_TEST_PORT="${BASH_REMATCH[1]}"
for route in /admin /api/health /auth-api/health; do
  curl --fail --silent --show-error --max-time 10 "http://$binding$route" >/dev/null
done
if command -v node >/dev/null; then
  node --env-file=.env smoke.mjs
else
  compose exec -T auth-service node --input-type=module - --compose-internal < smoke.mjs
fi
