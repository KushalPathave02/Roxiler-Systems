# RateSphere

RateSphere is a role-based store discovery and rating platform built for the Full Stack Developer Internship Challenge. It includes a React + TypeScript web client, Express REST API, PostgreSQL schema managed by Prisma, and dedicated Admin, User, and Store Owner workflows.

## Features

- HTTP-only JWT cookie authentication, public user registration, password change, and role-based API authorization.
- Admin overview and searchable user/store management endpoints.
- Store discovery with name/address search, pagination, aggregate rating, and each user’s submitted rating.
- One rating per user/store pair; submissions upsert so a rating can be changed.
- Owner-only dashboards, rating distribution, and customer/rating details scoped to the owner’s store.
- Zod request validation, bcrypt password hashing, Helmet, CORS allow-listing, and authentication rate limiting.
- Responsive React interface with role-aware navigation, ratings, tables, empty/error states, and a compact rating chart.

## Code organization

- `frontend/src/pages/` contains auth, admin, user, owner, and shared account pages. `routes/AppRoutes.tsx` maps these pages and protects each role route.
- `frontend/src/components/` contains shared navigation, dashboard cards/charts, store rating controls and tables/forms. Context and hooks manage session state, loading, and debounced search; `services/` owns typed API calls.
- `backend/src/routes/` mounts feature-specific routers. Controllers handle HTTP input/output, services contain Prisma/business logic, validators define Zod schemas, and middleware handles authentication, role checks, validation, and centralized errors.
- `backend/tests/` contains isolated schema/validation tests; they do not require a live database.

## Technology

- Frontend: React 19, TypeScript, Vite, custom responsive CSS.
- Backend: Node.js, Express 5, TypeScript, Zod, JWT, bcryptjs.
- Database: PostgreSQL and Prisma ORM.

## Requirements

Node.js 20.19+ (or 22.12+) and npm. A PostgreSQL database is required for API-backed workflows.

## Local setup

1. Copy `backend/.env.example` to `backend/.env`; set `DATABASE_URL` to your PostgreSQL database and replace `JWT_SECRET` with a long random secret. Set `FRONTEND_URL` if the frontend uses a different origin.
2. Install dependencies from the repository root with `npm install`.
3. Generate the Prisma client and apply the database schema with `npm run db:generate` and `npm run db:migrate -- --name init`.
4. Create the development administrator using `npm run db:seed`.
5. Run both apps with `npm run dev`. The frontend is served at `http://localhost:5173` (or Vite's next available port); the API is served at `http://localhost:5001`.

The seed creates development accounts for all three roles and links the store owner to a demo store:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@ratesphere.dev` | `ChangeMe!123` |
| Normal user | `user@ratesphere.dev` | `UserDemo!123` |
| Store owner | `owner@ratesphere.dev` | `OwnerDemo!123` |

Override demo credentials with the matching `SEED_ADMIN_*`, `SEED_USER_*`, and `SEED_OWNER_*` environment variables before seeding. The backend decides roles: public registration always creates a normal `USER`; administrators assign roles. When an administrator creates a `STORE_OWNER`, the form also collects store details and creates the owner plus their first store in one database transaction. The store references that same owner user ID; adding a store later can link an existing owner without creating another login. A store row still has its own store ID, distinct from the owner's one login/user ID. Change development passwords after first sign-in and never use demo credentials in production.

## Environment

Backend variables are documented in `backend/.env.example`. The frontend optionally accepts `VITE_API_URL` (defaults to `http://localhost:5001`; `/api/v1` is appended automatically). Create `frontend/.env.local` to override it. Never commit `.env` files.

## API overview

Base path: `/api/v1` on port 5001 by default. Authenticated requests use the `ratesphere_session` HTTP-only cookie set at login/register. Role checks are enforced server-side.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a normal user |
| POST | `/auth/login`, `/auth/logout` | Public / Authenticated | Start or end session |
| GET | `/auth/me` | Authenticated | Current account |
| PATCH | `/auth/change-password` | Authenticated | Change password |
| GET | `/stores`, `/stores/:id` | Authenticated | Search/list store ratings |
| GET | `/ratings/my-ratings` | User | Ratings submitted by current user |
| POST | `/ratings`, PATCH `/ratings/:id` | User | Create/update own rating |
| GET | `/admin/dashboard` | Admin | Platform statistics |
| GET/POST | `/admin/users` | Admin | List/create users |
| GET/PATCH | `/admin/users/:id` | Admin | User details/update |
| DELETE | `/admin/users/:id` | Admin | Delete account; deleting a store owner also deletes their owned stores and related ratings |
| GET/POST | `/admin/stores` | Admin | List/create stores |
| PATCH/DELETE | `/admin/stores/:id` | Admin | Update/delete stores |
| GET | `/owner/dashboard`, `/owner/store` | Store owner | Own store and analytics |
| GET | `/owner/ratings`, `/owner/customers` | Store owner | Ratings and customers for own store only |

List endpoints accept `q`, `page`, and `pageSize` where applicable. Ratings are integers from 1 to 5. User names are 20–60 characters, addresses are limited to 400 characters, and passwords must be 8–16 characters with an uppercase and special character. Prisma enforces the unique `(user_id, store_id)` rating constraint.

## Build and verification

- `npm run build` compiles the API and production frontend bundle.
- `npm run db:generate` generates Prisma Client.
- `npm run db:migrate -- --name init` creates/applies the initial schema migration.
- `npm run db:seed` creates the demo admin, user, store owner, and linked store.
- `npm test` runs backend validation tests.
- `GET /health` checks API availability.

## Production notes

Set a strong unique `JWT_SECRET`, production `NODE_ENV`, exact `FRONTEND_URL`, and a managed PostgreSQL URL. The session cookie is HTTP-only, SameSite=Lax, and Secure in production; keep the frontend and API on the same site or configure cookie/CORS policy and add CSRF defenses for cross-site deployments. Configure TLS, backups, logging, and rate limits appropriate to the host before launch.

## Deploy to Render

The root `render.yaml` Blueprint creates a Node web service for the API and a static site for the frontend. Before creating the Blueprint:

1. Create a Render PostgreSQL database in the same region as the API and copy its **internal** connection URL. Free Render Postgres expires after 30 days; use a paid database for persistent production data.
2. In Render, choose **New → Blueprint**, connect this GitHub repository, and use the `main` branch. When prompted, provide the database URL for `DATABASE_URL` and the frontend URL for `FRONTEND_URL` (normally `https://ratesphere-frontend.onrender.com`). Render generates `JWT_SECRET` and connects the frontend to the API automatically.
3. Wait for both services to deploy. Check the API at `/health`, then open the static-site URL and test registration/login.

The API applies checked-in Prisma migrations during startup. The frontend and API are separate Render services; pushing commits to `main` triggers redeploys. Free API services spin down when idle, so the first request can take about a minute. Do not seed production with the demo credentials shown above.
