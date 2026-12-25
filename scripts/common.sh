#!/usr/bin/env bash
# Keep the Compose project name tied to this checkout.
cd "$(dirname "${BASH_SOURCE[0]}")/.."
engine=docker
if ! docker --version >/dev/null 2>&1 && [[ -n ${WSL_DISTRO_NAME:-} ]] && command -v docker.exe >/dev/null; then
  engine=docker.exe
  echo "WSL: using Docker Desktop via docker.exe" >&2
fi
compose() { "$engine" compose "$@"; }
