# POTI Admin

Admin panel for POTI Shop Armenia. React 19 + TypeScript + Vite + Tailwind CSS v4, React Router, TanStack Query, Zustand — same stack and conventions as `../shoes_market_fe`.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:5174
npm run build
npm run lint
```

Demo admin (mock API): `admin@poti.am` / `admin1234`

## Features

- **Dashboard** — revenue, orders, customers, products; 30-day revenue chart; orders by status; top products
- **Products** — search, filter by category, create / edit / delete (sizes, prices, sale price, images, labels)
- **Orders** — filter by status, search, order details, change status; cancelling refunds the customer's balance
- **Customers** — search, PotiCoin balance adjustments with a reason, block / unblock
- Armenian (default), Russian and English — switcher in the header and on the login page; dictionaries in `src/i18n/locales`, `hy.ts`/`ru.ts` are typed against `en.ts` so a missing key fails the build
- Dashboard income shown in PotiCoin, USD and AMD; the AMD rate is `amdPerUsd` in `src/config/currency.ts`
- Light / dark theme, responsive sidebar

## Environment

| Variable            | Description                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| `VITE_USE_MOCK_API` | anything other than `false` uses the in-browser mock API (data in `localStorage` key `potiAdminMockDb`) |
| `VITE_API_BASE_URL` | Backend base URL                                                                                        |

## Backend contract

All endpoints require `Authorization: Bearer <token>` of a user with role `admin` (except login). 401/403 logs the admin out.

- `POST /admin/auth/login` → `{ token, admin }`, `GET /admin/auth/me`
- `GET /admin/stats`
- `GET /admin/products` (query, category, page, pageSize), `POST /admin/products`, `PUT /admin/products/:id`, `DELETE /admin/products/:id`
- `GET /admin/orders` (query, status, page, pageSize), `PATCH /admin/orders/:id/status` `{ status }`
- `GET /admin/users` (query, page, pageSize), `POST /admin/users/:id/balance` `{ amount, reason }`, `PATCH /admin/users/:id/block` `{ isBlocked }`

List endpoints return `{ items, total, page, pageSize, totalPages }`.
