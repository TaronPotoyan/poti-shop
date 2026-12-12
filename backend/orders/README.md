# shoes-market-orders

The **orders** microservice of Shoes Market (NestJS 12).

- HTTP API under `/api/orders`, health check at `GET /health`
- RabbitMQ consumer on queue `orders_queue`
- PostgreSQL (TypeORM, schema `orders` in the shared `poti-db` database), Redis
- Shared modules from [`@taronpotoyan/shoes-market-shared`](https://github.com/TaronPotoyan/shoes-market-shared)

## Run

Develop in the backend workspace (`shoes-market-backend`), which provides the databases, a broker and
`npm run dev:orders`. Standalone:

```bash
export NODE_AUTH_TOKEN=<GitHub token with read:packages>
cp .env.example .env
npm ci
npm run start:dev
```

## Docker

```bash
docker build --secret id=npm_token,env=NODE_AUTH_TOKEN -t shoes-market-orders .
```

## CI/CD

`.github/workflows/ci-cd.yml`: lint, test and build → image pushed to
`ghcr.io/taronpotoyan/shoes-market-orders` → optional Kubernetes rollout (`DEPLOY_ENABLED=true`).
