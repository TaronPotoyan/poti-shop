#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for dir in . users marketplace orders transactions notifications gateway; do
  if [ -f "$dir/.env.example" ] && [ ! -f "$dir/.env" ]; then
    cp "$dir/.env.example" "$dir/.env"
    echo "created $dir/.env"
  fi
done
