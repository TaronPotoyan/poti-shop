#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
OWNER="${GITHUB_OWNER:-TaronPotoyan}"
for name in shared users marketplace orders transactions notifications; do
  if [ -d "$name/.git" ]; then
    echo "$name: pulling"
    git -C "$name" pull --ff-only
  else
    echo "$name: cloning"
    git clone "git@github.com:${OWNER}/shoes-market-${name}.git" "$name"
  fi
done
