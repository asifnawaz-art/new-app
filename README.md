# EduPlatform – Full‑stack Turborepo

A scalable, SEO‑first education platform.

- **Frontend** – `apps/web` – Next.js 16 (App Router), Tailwind v4, shadcn‑style UI.
- **Backend** – `apps/api` – Express 4 + Prisma 6 + PostgreSQL, JWT auth.
- **Docs** – `apps/docs` – Turborepo template docs site (port 3001).

## Models

`User` (with `Role` enum: `ADMIN | CONTRIBUTOR | USER`), `Board`, `Class`, `Subject`.

## Endpoints

Base URL: `http://localhost:4000/api/v1`

### Auth

| Method | Path                  | Who           | Description                          |
| ------ | --------------------- | ------------- | ------------------------------------ |
| POST   | `/auth/register`      | Public        | Sign up as `USER` or `CONTRIBUTOR`   |
| POST   | `/auth/login`         | Public        | Login, returns JWT                   |
| GET    | `/auth/me`            | Authed        | Current user                         |
| POST   | `/auth/admin/create`  | `ADMIN`       | Create user with any role            |

### Resources

| Method | Path                    | Who                       | Description       |
| ------ | ----------------------- | ------------------------- | ----------------- |
| GET    | `/boards`               | Public                    | Paginated list    |
| GET    | `/boards/:slug`         | Public                    | Board with classes|
| POST   | `/boards`               | `ADMIN`,`CONTRIBUTOR`     | Create            |
| PATCH  | `/boards/:id`           | `ADMIN`,`CONTRIBUTOR`     | Update            |
| DELETE | `/boards/:id`           | `ADMIN`                   | Delete            |
| GET    | `/classes` `?boardId=…` | Public                    | Paginated list    |
| GET    | `/classes/:id`          | Public                    | Class detail      |
| POST   | `/classes`              | `ADMIN`,`CONTRIBUTOR`     | Create            |
| PATCH  | `/classes/:id`          | `ADMIN`,`CONTRIBUTOR`     | Update            |
| DELETE | `/classes/:id`          | `ADMIN`                   | Delete            |
| GET    | `/subjects`             | Public (drafts hidden)    | List              |
| GET    | `/subjects/:id`         | Public (drafts hidden)    | Detail            |
| POST   | `/subjects`             | `ADMIN`,`CONTRIBUTOR`     | Create            |
| PATCH  | `/subjects/:id`         | `ADMIN` or author         | Update            |
| DELETE | `/subjects/:id`         | `ADMIN` or author         | Delete            |
| GET    | `/users`                | `ADMIN`                   | List users        |
| PATCH  | `/users/:id`            | `ADMIN`                   | Change role       |
| DELETE | `/users/:id`            | `ADMIN`                   | Remove user       |

## Quick start

```bash
# install
npm install

# generate prisma client + run migrations (already run during setup)
cd apps/api
npx prisma migrate dev --name init
npx ts-node-dev --transpile-only prisma/seed.ts
cd ../..

# run everything (frontend on :3000, backend on :4000)
npm run dev
```

### Seeded users

| Email                    | Password     | Role         |
| ------------------------ | ------------ | ------------ |
| `admin@example.com`      | `admin1234`  | `ADMIN`      |
| `contrib@example.com`    | `contrib1234`| `CONTRIBUTOR`|
| `user@example.com`       | `user1234`   | `USER`       |

## Environment

`apps/api/.env`

```
DATABASE_URL=postgresql://…
JWT_SECRET=…
JWT_EXPIRES_IN=7d
PORT=4000
CORS_ORIGIN=http://localhost:3000
```

`apps/web/.env.local`

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=EduPlatform
```

## SEO

- App‑level `metadata` with OpenGraph + Twitter cards (`apps/web/app/layout.tsx`).
- Dynamic per‑page `generateMetadata` for boards / classes / subjects.
- `app/sitemap.ts` and `app/robots.ts` produce `/sitemap.xml` and `/robots.txt`.

## Stack

- Turborepo 2 · Next.js 16 · React 19 · Tailwind v4 · shadcn (radix‑nova)
- Express 4 · Prisma 6 · PostgreSQL (Neon) · JWT · Zod · Helmet · Morgan
