#!/usr/bin/env bash
set -euo pipefail

: "${APP_DIR:=$HOME/poti-shop}"
flagFile="$APP_DIR/gateway/maintenance/enabled"
mode="${1:-status}"

case "$mode" in
  on)
    mkdir -p "$(dirname "$flagFile")"
    touch "$flagFile"
    echo "Maintenance mode is ON"
    ;;
  off)
    rm -f "$flagFile"
    echo "Maintenance mode is OFF"
    ;;
  status)
    if [ -f "$flagFile" ]; then echo "Maintenance mode is ON"; else echo "Maintenance mode is OFF"; fi
    ;;
  *)
    echo "Usage: maintenance.sh on|off|status" >&2
    exit 1
    ;;
esac
