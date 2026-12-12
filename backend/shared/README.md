# @taronpotoyan/shoes-market-shared

Shared modules, message contracts and helpers for the Shoes Market microservices
(`users`, `marketplace`, `orders`, `transactions`, `notifications`).

Published to **GitHub Packages** as `@taronpotoyan/shoes-market-shared`.

## What's inside

| Export                                                                          | What it is                                                                         |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `SERVICES`, `QUEUES`                                                            | RabbitMQ client tokens and the queue each service consumes                         |
| `EVENTS`, `COMMANDS`                                                            | Message patterns (events = `emit`, commands = `send`)                              |
| `UserRole`, `OrderStatus`, `TransactionStatus`, `Currency`                      | Shared enums                                                                       |
| `createEvent()`, `EventEnvelope`, `*Payload`, `*Event`                          | Event envelope (with `eventId` for de-duplication) and payload types               |
| `UserPublic`, `ReserveStockRequest/Response`, ...                               | Request/response contracts                                                         |
| `RmqModule.register(...)`                                                       | Registers RabbitMQ `ClientProxy`s by service                                       |
| `RmqAckInterceptor`                                                             | Manual ack on success, nack (no requeue) on failure                                |
| `sendCommand()`, `rpcError()`                                                   | Request/response with timeout; remote errors become `HttpException`s               |
| `RedisModule`, `RedisService`                                                   | Global ioredis client: JSON cache, cache-aside `wrap`, `claimOnce` for idempotency |
| `AuthModule`, `JwtAuthGuard`, `RolesGuard`, `@Roles`, `@Public`, `@CurrentUser` | JWT auth shared by all services                                                    |
| `AllExceptionsFilter`, `LoggingInterceptor`, `PaginationQueryDto`               | Common HTTP plumbing                                                               |
| `bootstrapService()`                                                            | Starts a hybrid HTTP + RabbitMQ app with sane defaults                             |

## Using it in a service

`.npmrc`:

```
@taronpotoyan:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

```bash
export NODE_AUTH_TOKEN=<a GitHub token with read:packages>
npm i @taronpotoyan/shoes-market-shared
```

## Adding your own shared modules

1. Add a folder under `src/` (e.g. `src/storage/`) with an `index.ts`.
2. Re-export it from `src/index.ts`. Imports between files end in `.js` (ESM).
3. Keep framework packages as `peerDependencies` (and `devDependencies` for the build).
4. `npm run lint && npm test && npm run build`

### Local development against unreleased changes

```bash
# in shared/
npm run build && npm pack           # → taronpotoyan-shoes-market-shared-x.y.z.tgz
# in a service/
npm i ../shared/taronpotoyan-shoes-market-shared-x.y.z.tgz
```

(Don't commit a service whose `package.json` points to the tarball.)

## Releasing

```bash
npm version patch        # or minor / major: bumps package.json and creates the tag
git push --follow-tags
```

The `CI / Publish` workflow publishes tags `v*` to GitHub Packages. Then bump the
version in each service (`npm i @taronpotoyan/shoes-market-shared@latest`).

If the services' repositories are private, give them read access to the package once:
**Package settings → Manage Actions access → Add repository** (Role: Read).
