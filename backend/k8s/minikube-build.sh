#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
FE="${FE_DIR:-../Front-end}"
: "${NODE_AUTH_TOKEN:?export NODE_AUTH_TOKEN (GitHub token with read:packages) to install the shared package}"

eval "$(minikube docker-env)"

for svc in users marketplace orders transactions notifications; do
  echo "==> poti/$svc:local"
  DOCKER_BUILDKIT=1 docker build --secret id=npm_token,env=NODE_AUTH_TOKEN -t "poti/$svc:local" "$svc"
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
