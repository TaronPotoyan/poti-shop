# Poti / Shoes Market — backend workspace

Local development workspace (npm workspaces), docker-compose and Kubernetes manifests
for the Shoes Market microservices. Each service is its own repository:

| Folder           | Repository                                                              | Port | Database (`poti-db`)              |
| ---------------- | ----------------------------------------------------------------------- | ---- | --------------------------------- |
| `shared/`        | `shoes-market-shared` (npm package `@taronpotoyan/shoes-market-shared`) | –    | –                                 |
| `users/`         | `shoes-market-users`                                                    | 3001 | Postgres, schema `users`          |
| `marketplace/`   | `shoes-market-marketplace`                                              | 3002 | MongoDB + S3 images               |
| `orders/`        | `shoes-market-orders`                                                   | 3003 | Postgres, schema `orders`         |
| `transactions/`  | `shoes-market-transactions`                                             | 3004 | Postgres, schema `transactions`   |
| `notifications/` | `shoes-market-notifications`                                            | 3005 | MongoDB                           |

The Postgres services share one database, `poti-db`; each keeps its tables and its
TypeORM `migrations` table in its own schema (created by `docker/postgres/init.sql`).
The MongoDB services share one Mongo database, also named `poti-db`.

Each service uses Redis, consumes its own RabbitMQ queue (`<name>_queue`), serves its
HTTP API under `/api/<name>` and has `GET /health`.

## Getting started

```bash
npm run clone        # clone/pull the 6 repositories into this folder
npm run env:init     # .env files from .env.example
npm install          # installs every workspace and builds shared/
npm run infra:up     # Postgres, MongoDB, Redis, RabbitMQ, S3 (RustFS)
npm run dev          # shared in watch mode + all 5 services in watch mode
```

In the workspace the services use `shared/` from source (symlinked), so a change
in `shared/src` is picked up right away; in CI and Docker they install the
published package from GitHub Packages.

| Script                            |                                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `npm run dev:<service>`           | one service in watch mode (run `npm run dev -w @taronpotoyan/shoes-market-shared` alongside it if you edit shared) |
| `npm run build` / `lint` / `test` | across every workspace                                                                                             |
| `npm run apps:up`                 | build and run the services in Docker too (needs `NODE_AUTH_TOKEN`)                                                 |
| `npm run infra:down`              | stop the containers                                                                                                |

| UI                  | URL                                             |
| ------------------- | ----------------------------------------------- |
| RabbitMQ            | http://localhost:15672 (guest / guest)          |
| S3 console (RustFS) | http://localhost:9001 (minioadmin / minioadmin) |

## Images

`marketplace` stores images in S3-compatible storage (`StorageModule` from shared):

```bash
curl -F file=@shoe.jpg localhost:3002/api/marketplace/images            # → { key, url, contentType, size }
curl -F files=@a.jpg -F files=@b.png localhost:3002/api/marketplace/images/batch
curl localhost:3002/api/marketplace/images/<name>                       # stream through the API
curl -X DELETE localhost:3002/api/marketplace/images/<name>
```

JPEG, PNG, WebP, GIF and AVIF are accepted, up to 5 MB each (checked by content, not file name).
`url` points straight at the bucket (`S3_PUBLIC_URL`). Any S3 provider works: set `S3_*`.

## Kubernetes (`k8s/`)

Kustomize, namespace `poti`: Postgres, MongoDB, Redis, RabbitMQ, S3 (StatefulSets),
the 5 services, the storefront (`shop`) and `admin` React apps, and an nginx Ingress:

| Host               | `/`   | `/api/<service>` | `/shoes-market-images` |
| ------------------ | ----- | ---------------- | ---------------------- |
| `poti.local`       | shop  | backend service  | S3 bucket              |
| `admin.poti.local` | admin | backend service  | S3 bucket              |

### minikube

```bash
minikube addons enable ingress
export NODE_AUTH_TOKEN=<GitHub token with read:packages>
./k8s/minikube-build.sh                       # builds every image inside minikube (tags poti/*:local)
kubectl apply -k k8s/overlays/minikube
kubectl -n poti get pods -w
echo "$(minikube ip) poti.local admin.poti.local" | sudo tee -a /etc/hosts
```

### production

Uses the GHCR images. Copy `k8s/overlays/production/secrets.env.example` to `secrets.env`
(gitignored), create the pull secret, then apply:

```bash
kubectl create namespace poti
kubectl -n poti create secret docker-registry ghcr --docker-server=ghcr.io \
  --docker-username=<github user> --docker-password=<token with read:packages>
kubectl apply -k k8s/overlays/production
```

`DB_SYNCHRONIZE` is `false` there: add TypeORM migrations before going live.

## CI/CD

Every service repository has `.github/workflows/ci-cd.yml`:

1. **test**: `npm ci`, lint, test, build (PRs and pushes)
2. **docker**: builds the image and pushes it to `ghcr.io/taronpotoyan/shoes-market-<service>`
   (tags: `main`, `latest`, `sha-xxxxxxx`, and semver on `v*` tags)
3. **deploy** (optional): `kubectl set image` + `rollout status` in namespace `poti` over SSH.
   Turn it on with the repository variable `DEPLOY_ENABLED=true` and the secrets
   `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`.

To read the shared package the workflows use `secrets.PACKAGES_TOKEN` (a PAT with
`read:packages`) if it is set, otherwise the workflow token. With the workflow token, give each
service repository read access once in the package's settings: **Manage Actions access**.
