# shoes-market-marketplace

The **marketplace** microservice of Shoes Market (NestJS 12).

- HTTP API under `/api/marketplace`, health check at `GET /health`
- RabbitMQ consumer on queue `marketplace_queue`
- PostgreSQL (TypeORM, schema `marketplace` in the shared `poti-db` database), Redis
- Shared modules from [`@taronpotoyan/shoes-market-shared`](https://github.com/TaronPotoyan/shoes-market-shared)

## Images

| Method | Path                            |                                                            |
| ------ | ------------------------------- | ---------------------------------------------------------- |
| POST   | `/api/marketplace/images`       | multipart field `file` → `{ key, url, contentType, size }` |
| POST   | `/api/marketplace/images/batch` | multipart field `files` (up to 10)                         |
| GET    | `/api/marketplace/images/:name` | streams the image                                          |
| DELETE | `/api/marketplace/images/:name` | 204                                                        |

JPEG, PNG, WebP, GIF, AVIF; 5 MB max. Stored in S3-compatible storage (`S3_*` variables).

## Run

Develop in the backend workspace (`shoes-market-backend`), which provides the databases, a broker and
`npm run dev:marketplace`. Standalone:

```bash
export NODE_AUTH_TOKEN=<GitHub token with read:packages>
cp .env.example .env
npm ci
npm run start:dev
```

## Docker

```bash
docker build --secret id=npm_token,env=NODE_AUTH_TOKEN -t shoes-market-marketplace .
```

## CI/CD

`.github/workflows/ci-cd.yml`: lint, test and build → image pushed to
`ghcr.io/taronpotoyan/shoes-market-marketplace` → optional Kubernetes rollout (`DEPLOY_ENABLED=true`).
