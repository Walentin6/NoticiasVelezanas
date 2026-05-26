# AGENTS

## Commands
- Dev server: `npm run dev`
- Build: `npm run build`
- Start (prod): `npm run start`
- Lint: `npm run lint`

## App Structure
- Next.js App Router lives under `src/app`.
- Admin routes are under `src/app/admin` and protected by NextAuth middleware (`src/middleware.ts`).

## Auth
- Credentials auth uses env vars `ADMIN_USERNAME`/`ADMIN_PASSWORD` with defaults `admin`/`password123` (`src/auth.ts`).

## Data/DB
- SQLite database file is `sqlite.db` at repo root; Drizzle config is `drizzle.config.ts`.
- Drizzle schema is in `src/db/schema.ts` and DB client in `src/db/index.ts`.

## UI/Styles
- shadcn/ui config is `components.json` and global CSS is `src/app/globals.css`.
