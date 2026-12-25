#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/common.sh"
umask 077
mkdir -p backups
folder=$(mktemp -d "backups/$(date +%Y%m%d-%H%M%S)-XXXXXX")
for file in news.json pages.json; do
  compose exec -T backend cat "/app/data/$file" > "$folder/$file"
  compose exec -T backend node -e 'JSON.parse(require("node:fs").readFileSync(0, "utf8"))' < "$folder/$file"
done
echo "Backup OK: $folder"
