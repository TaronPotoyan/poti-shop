# shoes-market-transactions

The **transactions** microservice of Shoes Market (NestJS 12).

- HTTP API under `/api/transactions`, health check at `GET /health`
- RabbitMQ consumer on queue `transactions_queue`
- PostgreSQL (TypeORM, schema `transactions` in the shared `poti-db` database), Redis
- Shared modules from [`@taronpotoyan/shoes-market-shared`](https://github.com/TaronPotoyan/shoes-market-shared)

## Run

Develop in the backend workspace (`shoes-market-backend`), which provides the databases, a broker and
`npm run dev:transactions`. Standalone:

```bash
export NODE_AUTH_TOKEN=<GitHub token with read:packages>
cp .env.example .env
npm ci
npm run start:dev
```

## Docker

```bash
docker build --secret id=npm_token,env=NODE_AUTH_TOKEN -t shoes-market-transactions .
```

## CI/CD

`.github/workflows/ci-cd.yml`: lint, test and build → image pushed to
`ghcr.io/taronpotoyan/shoes-market-transactions` → optional Kubernetes rollout (`DEPLOY_ENABLED=true`).
