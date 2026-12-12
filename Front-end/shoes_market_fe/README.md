# POTI Shop Armenia — Frontend

React 19 + TypeScript + Vite + Tailwind CSS v4, React Router, TanStack Query, Zustand.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Demo account (mock API): `demo@shoes.market` / `demo1234`

## Environment

| Variable                 | Description                                                            |
| ------------------------ | ---------------------------------------------------------------------- |
| `VITE_USE_MOCK_API`      | `true` uses the in-browser mock API, `false` calls `VITE_API_BASE_URL` |
| `VITE_API_BASE_URL`      | Backend base URL                                                       |
| `VITE_FEATURE_AI_TRY_ON` | Enables the AI try-on generate button                                  |

## Structure

```
src/
  api/            httpClient, services, mock server (handlers + data)
  components/     ComponentName/ComponentName.tsx, .css, hooks/, helpers/
  pages/          PageName/PageName.tsx, components/, hooks/, helpers/
  hooks/          shared hooks and TanStack Query hooks
  store/          Zustand stores (auth, cart, liked, theme, toast, ui)
  helpers/        shared helpers
  config/         env, routes, oauth
  types/          domain types
```

## Backend contract

The mock API in `src/api/mock` mirrors these endpoints. Set `VITE_USE_MOCK_API=false` once the backend is ready.

- `GET /products` (query, brands, categories, genders, sizes, colors, minPrice, maxPrice, isOnSale, isTrending, isNew, sort, page, pageSize, ids)
- `GET /products/:id`, `/products/:id/related`, `/products/trending`, `/products/new`, `/products/sale`, `/products/suggestions`, `/products/filters`
- `POST /auth/login`, `POST /auth/register`
- `GET /auth/google/redirect?callbackUrl=…`, `GET /auth/facebook/redirect?callbackUrl=…` — server-side OAuth; backend redirects to `callbackUrl` with `?token=…` (or `?error=…`)
- `GET /users/me`, `PATCH /users/me/email`, `PATCH /users/me/password`, `PATCH /users/me/profile`, `POST /users/me/balance/top-up`
- `GET /orders`, `POST /orders`
- `POST /support/messages`
- `POST /ai/try-on`

Prices and balances are in PotiCoin (1 PotiCoin = $1). The currency name lives in `src/config/currency.ts`.

## Languages

Armenian (`hy`, default), Russian (`ru`), English (`en`). Dictionaries live in `src/i18n/locales`; `hy.ts` and `ru.ts` are typed against `en.ts`, so a missing key fails the type check. The selected language is sent to the backend as `Accept-Language`.

## Conventions

- camelCase for variables/functions, PascalCase for components, descriptive names
- No code comments
- Imports sorted by line length (enforced by `eslint-plugin-perfectionist`, run `npm run lint -- --fix`)

## CI / CD

GitHub Actions (`.github/workflows/ci-cd.yml`):

- every push / pull request: `npm ci` → lint → typecheck + build
- push to `main`: Docker image → GitHub Container Registry → deploy to the server over SSH → smoke test on `/healthz`

On the server two containers run on the `poti-shop-net` network:

- `poti-shop-gateway` (nginx, port 80) — proxies to the app and serves the "site unavailable" page (`deploy/gateway/maintenance`) whenever the app is down, restarting or in maintenance mode
- `poti-shop-fe` — the app itself; a failed health check rolls back to the previous image

Maintenance mode: run the **Maintenance mode** workflow (Actions tab → Run workflow → on/off), or on the server `bash deploy/maintenance.sh on|off`.

### Required GitHub settings

Secrets (Settings → Secrets and variables → Actions → Secrets):

| Name              | Value                                                                    |
| ----------------- | ------------------------------------------------------------------------ |
| `SERVER_USER`     | SSH user on the server (must be able to run `docker`)                    |
| `SERVER_SSH_KEY`  | private key whose public key is in the server's `~/.ssh/authorized_keys` |
| `SERVER_SSH_PORT` | optional, defaults to `22`                                               |

Variables (same page → Variables), all optional:

| Name                     | Default                          |
| ------------------------ | -------------------------------- |
| `SERVER_HOST`            | `207.180.204.62`                 |
| `PUBLIC_PORT`            | `80`                             |
| `VITE_USE_MOCK_API`      | `true`                           |
| `VITE_API_BASE_URL`      | `http://207.180.204.62:8000/api` |
| `VITE_FEATURE_AI_TRY_ON` | `false`                          |
