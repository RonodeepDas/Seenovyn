# Deployment guide

## Before launch

1. Install dependencies locally and commit the resulting `package-lock.json`.
2. Run typecheck, lint, tests, and a production build in an isolated environment.
3. Test the migration and enquiry submission against a disposable PostgreSQL database.
4. Review `SECURITY.md`; set the privacy retention period and owner contact process.
5. Replace the logo at `public/seenovyn-logo.jpeg` if the owner supplies an updated production asset.
6. Add verified client portfolio material only when approved; do not relabel concept art as client work.

## Environment

- `DATABASE_URL`: Neon PostgreSQL connection URL with TLS, server-only; enter it directly in Render's Blueprint secret prompt.
- `APP_ORIGIN`: exact canonical public origin (`https://...` in production); used for metadata and origin checks.
- `RATE_LIMIT_SECRET`: at least 32 random bytes, stored as a Render secret.
- `NODE_ENV=production`.

Never use a client-prefixed environment variable for any secret.

## Build and run

- Install from the committed lockfile: `npm ci`
- Migrate: `npm run db:migrate` (runs during the Render build in the free-tier configuration)
- Production build: `npm run build`
- Start: `npm start`
- Readiness: `GET /api/health` checks database connectivity and returns no data.

`render.yaml` configures a Render Free web service and prompts for a separately created Neon database URL. Create Neon first, select Singapore, and keep its URL out of chat and source control. The free Render and Neon plans have cold starts, usage limits, and no production SLA; Render Free Postgres is not used because it expires after 30 days.

## HTTPS, logs, and checks

Render provides the public service endpoint and managed TLS. Configure any custom domain and update `APP_ORIGIN`, then verify redirects, HSTS, CSP, and `/api/health`. Review service logs for errors only; the application intentionally does not log enquiry values.

Use the Render dashboard and Neon Console for service status and database recovery. Neon Free provides limited point-in-time recovery; export independent encrypted backups regularly. See [DATABASE_MANAGEMENT.md](./DATABASE_MANAGEMENT.md).
