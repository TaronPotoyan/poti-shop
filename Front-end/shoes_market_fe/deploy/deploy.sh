#!/usr/bin/env bash
set -euo pipefail

: "${IMAGE:?IMAGE is required}"
: "${CONTAINER_NAME:=poti-shop-fe}"
: "${GATEWAY_NAME:=poti-shop-gateway}"
: "${GATEWAY_IMAGE:=nginx:1.27-alpine}"
: "${NETWORK_NAME:=poti-shop-net}"
: "${PUBLIC_PORT:=8080}"
: "${REGISTRY:=ghcr.io}"
: "${APP_DIR:=$HOME/poti-shop}"
: "${SKIP_PULL:=false}"
: "${SKIP_PRUNE:=false}"

gatewayDir="$APP_DIR/gateway"

if [ "$SKIP_PULL" != "true" ]; then
  echo "Pulling $IMAGE"
  docker pull "$IMAGE"
  docker logout "$REGISTRY" >/dev/null 2>&1 || true
fi

docker network inspect "$NETWORK_NAME" >/dev/null 2>&1 || docker network create "$NETWORK_NAME" >/dev/null

previousImage="$(docker inspect --format '{{.Config.Image}}' "$CONTAINER_NAME" 2>/dev/null || true)"

startApp() {
  docker rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
  docker run -d \
    --name "$CONTAINER_NAME" \
    --restart unless-stopped \
    --network "$NETWORK_NAME" \
    "$1" >/dev/null
}

ensureGateway() {
  if [ "$(docker inspect --format '{{.State.Running}}' "$GATEWAY_NAME" 2>/dev/null || echo false)" = "true" ]; then
    docker exec "$GATEWAY_NAME" nginx -t >/dev/null 2>&1 && docker exec "$GATEWAY_NAME" nginx -s reload >/dev/null
    return
  fi
  docker rm -f "$GATEWAY_NAME" >/dev/null 2>&1 || true
  docker run -d \
    --name "$GATEWAY_NAME" \
    --restart unless-stopped \
    --network "$NETWORK_NAME" \
    -p "$PUBLIC_PORT:80" \
    -v "$gatewayDir/conf.d:/etc/nginx/conf.d:ro" \
    -v "$gatewayDir/maintenance:/usr/share/nginx/maintenance:ro" \
    "$GATEWAY_IMAGE" >/dev/null
}

isAppHealthy() {
  for _ in $(seq 1 20); do
    if docker exec "$CONTAINER_NAME" wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1; then
      return 0
    fi
    sleep 1
  done
  return 1
}

startApp "$IMAGE"
ensureGateway

removeOldAppImages() {
  local repository="${IMAGE%:*}"
  local keepIds
  keepIds="$(docker image inspect --format '{{.Id}}' "$IMAGE" ${previousImage:+"$previousImage"} 2>/dev/null || true)"
  docker images "$repository" --format '{{.ID}}' | sort -u | while read -r shortId; do
    local fullId
    fullId="$(docker image inspect --format '{{.Id}}' "$shortId" 2>/dev/null || true)"
    if [ -n "$fullId" ] && ! grep -qx "$fullId" <<<"$keepIds"; then
      docker rmi "$shortId" >/dev/null 2>&1 || true
    fi
  done
}

if isAppHealthy; then
  echo "Deployed $IMAGE"
  if [ "$SKIP_PRUNE" != "true" ]; then
    removeOldAppImages
  fi
  exit 0
fi

echo "New container is unhealthy" >&2
docker logs --tail 50 "$CONTAINER_NAME" >&2 || true

if [ -n "$previousImage" ] && [ "$previousImage" != "$IMAGE" ]; then
  echo "Rolling back to $previousImage" >&2
  startApp "$previousImage"
fi

exit 1
