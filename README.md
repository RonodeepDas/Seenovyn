# Seenovyn public website

A responsive public website for Seenovyn's creative technology and AI solutions studio. It includes Home, Services, Portfolio, About, Start a Project, and Privacy pages, plus a conditional enquiry flow backed by PostgreSQL.

## Requirements

- Node.js 20.11 or newer
- PostgreSQL 16 (or a compatible supported PostgreSQL release); deployment uses Neon PostgreSQL
- npm

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set `DATABASE_URL`, `APP_ORIGIN=http://localhost:3000`, and a random `RATE_LIMIT_SECRET` of at least 32 bytes.
3. Install dependencies and create a lockfile:

   ```powershell
   npm install
   ```

4. Apply the schema:

   ```powershell
   npm run db:migrate
   ```

5. Start the site:

   ```powershell
   npm run dev
   ```

Useful checks: `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.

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

The free-tier Render Blueprint and Neon setup instructions are present, but the Neon project, Render Blueprint, and production deployment have not been provisioned. Follow [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md) before launch. Free tiers have cold starts, usage limits, and no production SLA; run the build and security checks in an isolated environment before handling real enquiries.
