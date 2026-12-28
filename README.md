# Seenovyn public website

A responsive public website for Seenovyn's creative technology and AI solutions studio. It includes Home, Services, Portfolio, About, Start a Project, and Privacy pages, plus a conditional enquiry flow backed by PostgreSQL.

## Requirements

- Node.js 20.11 or newer
- PostgreSQL 16 (or a compatible supported PostgreSQL release); deployment uses Neon PostgreSQL
- npm

## Local development

Run these commands from PowerShell in the project directory:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
npm ci
```

In `.env.local`, set `APP_ORIGIN=http://localhost:3000`, replace the sample `DATABASE_URL` with a reachable PostgreSQL connection, and replace the sample `RATE_LIMIT_SECRET` with at least 32 random bytes. Keep this file local; it is ignored by Git.

For full enquiry functionality, start a PostgreSQL 16-compatible database first, then apply the schema and start Next.js:

```powershell
npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Keep the terminal running while you use the site. Without a working database URL, the public pages may load, but health checks and enquiry submission will fail.

`package-lock.json` is committed so local and Render installs use the same dependency versions. If you intentionally change dependencies, run `npm install` and commit the updated manifest and lockfile. Useful checks: `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.

## Architecture

- Public UI: Next.js App Router in `src/app`
- Shared UI and enquiry wizard: `src/components`
- Central brand, services, and portfolio concepts: `src/lib`
- Validation, submission, rate limiting, and database access: `src/lib/enquiries` and `src/lib/db`
- PostgreSQL migration: `drizzle/0000_initial.sql`
- Render Free Blueprint with Neon PostgreSQL: `render.yaml`

See [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md), [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md), [DATABASE_MANAGEMENT.md](./DATABASE_MANAGEMENT.md), and [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md).

## Portfolio integrity

The Portfolio page contains clearly labelled capability concepts only. It does not claim client projects, results, testimonials, or achievements. Replace or extend the centralized data in `src/lib/portfolio.ts` when verified work is available.

## Deployment status

The Render Free web service is provisioned, but its latest build is blocked because `DATABASE_URL` has not been set in the service environment. The Neon project/connection is not configured there yet. Follow [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md) to add the secret and redeploy. Free tiers have cold starts, usage limits, and no production SLA; run the build and security checks in an isolated environment before handling real enquiries.
