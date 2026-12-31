#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
FE="${FE_DIR:-../Front-end}"

eval "$(minikube docker-env)"

for svc in users marketplace orders transactions notifications; do
  echo "==> poti/$svc:local"
  DOCKER_BUILDKIT=1 docker build -f Dockerfile.service -t "poti/$svc:local" "$svc"
done

echo "==> poti/shop:local"
docker build -t poti/shop:local \
  --build-arg VITE_USE_MOCK_API="${VITE_USE_MOCK_API:-true}" \
  --build-arg VITE_API_BASE_URL=/api \
  "$FE/shoes_market_fe"

echo "==> poti/admin:local"
docker build -t poti/admin:local \
  --build-arg VITE_USE_MOCK_API="${VITE_USE_MOCK_API:-true}" \
  --build-arg VITE_API_BASE_URL=/api \
  "$FE/poti-admin"
