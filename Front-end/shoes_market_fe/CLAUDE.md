# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

POTI Shop Armenia — a mobile-first shoe store frontend. React 19 + TypeScript + Vite + Tailwind CSS v4, React Router 7, TanStack Query 5, Zustand 5, i18next. Node version in `.nvmrc` (26).

## Commands

```bash
npm install
cp .env.example .env.local   # first run
npm run dev                  # Vite dev server
npm run lint                 # ESLint
npm run lint -- --fix        # auto-fix, including import ordering
npm run build                # tsc -b (typecheck) + vite build
npm run preview
```

There is no test suite. CI (`.github/workflows/shop.yml` at the repo root) runs `npm ci` → lint → build, so lint and `npm run build` must pass.

Demo account for the mock API: `demo@shoes.market` / `demo1234`.

## Environment

- `VITE_USE_MOCK_API` — anything other than `false` routes all requests to the in-browser mock server
- `VITE_API_BASE_URL` — real backend base URL
- `VITE_FEATURE_AI_TRY_ON` — enables the AI try-on generate button

Read through `src/config/env.ts`, never `import.meta.env` directly.

## Architecture

**Request flow:** component → TanStack Query hook (`src/hooks/queries/*`, keys centralized in `queryKeys.ts`) → service (`src/api/services/*Service.ts`) → `httpClient` (`src/api/httpClient.ts`). `httpClient` attaches the auth token from `useAuthStore` and `Accept-Language` from i18n, serializes array query params as comma-joined strings, and throws `ApiError(message, status)` on failure.

**Mock API:** when `env.useMockApi` is on, `httpClient` calls `handleMockRequest` (`src/api/mock/mockServer.ts`) instead of `fetch`. It matches `{ method, path }` against `MockRoute[]` arrays exported from `src/api/mock/handlers/*Handlers.ts` (path params like `/products/:id`), simulates latency, and returns a `structuredClone`. Users/orders persist in `localStorage` via `mockDb.ts`; products are static in `mock/data/products.ts`. The mock mirrors the backend contract listed in `README.md` — when adding an endpoint, add the service method, the mock handler, and update the README contract. A real backend (including server-side Google/Facebook OAuth that redirects to `/auth/callback?token=…`) is planned to replace the mock.

**Global query behavior** (`src/App.tsx`): any query 401 logs the user out; 4xx errors are not retried; `staleTime` 60s; no refetch on focus. All pages except `HomePage` are lazy-loaded via `lazyPage` with a `PageSkeleton` fallback; `/orders` and `/profile` are wrapped in `ProtectedRoute`. Route paths live in `src/config/routes.ts`.

**Client state:** Zustand stores in `src/store` (auth, cart, liked, theme, toast, ui); cart/auth/liked use `persist`. Cart items are keyed by `productId + size`. Catalog filters are synced to URL search params (`pages/CatalogPage/hooks/useCatalogFilters.ts` + `helpers/filterSearchParams.ts`); product lists use infinite queries with `InfiniteScrollTrigger`.

**i18n:** Armenian `hy` is the default, plus `ru` and `en`. Dictionaries in `src/i18n/locales`; `hy.ts` and `ru.ts` are typed against `en.ts`, so every new key must be added to all three or the typecheck fails. `{{currency}}` is a default interpolation variable. All user-facing text goes through `t()`.

**Currency:** prices and balances are in PotiCoin (1 PotiCoin = $1); the name comes from `src/config/currency.ts`, formatting via `helpers/formatCoins.ts`.

**Styling:** Tailwind v4 configured in CSS (`src/index.css` `@theme`) — use the semantic tokens (`brand`, `surface`, `surface-muted`, `content`, `content-muted`, `line`) rather than raw colors so dark mode works. Dark mode is class-based (`.dark` on `<html>`). Merge classes with `cn` (`helpers/cn.ts`). Component-specific CSS sits next to the component as `ComponentName.css`.

## Conventions

- Folder per component/page: `ComponentName/ComponentName.tsx` (+ `.css`, `hooks/`, `helpers/`, page-local `components/`). Named exports only.
- Import via the `@/` alias (→ `src`).
- Imports are sorted by **line length** ascending (shortest first), no blank lines between groups; named imports sorted alphabetically. Enforced by `eslint-plugin-perfectionist` — run `npm run lint -- --fix`.
- No code comments. camelCase variables/functions, PascalCase components, descriptive names.
- Unused vars/args must be prefixed with `_`.

## Deployment

Push to `main` builds a Docker image → GHCR → deploys over SSH, with nginx gateway container `poti-shop-gateway` in front of `poti-shop-fe` (serves `deploy/gateway/maintenance` when the app is down) and a `/healthz` smoke test with rollback. Maintenance mode: the "Maintenance mode" workflow or `bash deploy/maintenance.sh on|off` on the server. Build-time `VITE_*` values come from GitHub Actions variables.
