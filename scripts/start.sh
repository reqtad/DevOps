#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/common.sh"
if [[ ! -e .env ]]; then
  if [[ -e backend/.env || -e auth-service/.env ]]; then
    echo "Check existing .env files before initializing." >&2
    exit 1
  fi
  if command -v node >/dev/null; then
    node init.mjs
  else
    # No bind mount required. Extract only the three new files, never replace.
    umask 077
    "$engine" run --rm -i -w /project node:22-alpine sh -ec '
      mkdir backend auth-service
      node --input-type=module -
      tar -cf - .env backend/.env auth-service/.env
    ' < init.mjs | tar --keep-old-files -xf - .env backend/.env auth-service/.env
  fi
fi
compose config --quiet
compose up -d --build --wait --wait-timeout 120
compose ps
