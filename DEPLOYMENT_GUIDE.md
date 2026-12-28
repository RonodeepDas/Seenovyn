# Deployment guide

## Before launch

1. Install dependencies locally and commit the resulting `package-lock.json`.
2. Run typecheck, lint, tests, and a production build in an isolated environment.
3. Test the migration and enquiry submission against a disposable PostgreSQL database.
4. Review `SECURITY.md`; set the privacy retention period and owner contact process.
5. Replace the logo at `public/seenovyn-logo.jpeg` if the owner supplies an updated production asset.
6. Add verified client portfolio material only when approved; do not relabel concept art as client work.

## Environment

- `DATABASE_URL`: private PostgreSQL connection string, server-only.
- `APP_ORIGIN`: exact canonical public origin (`https://...` in production); used for metadata and origin checks.
- `RATE_LIMIT_SECRET`: at least 32 random bytes, stored as a Render secret.
- `NODE_ENV=production`.

Never use a client-prefixed environment variable for any secret.

## Build and run

- Install: `npm install`
- Migrate: `npm run db:migrate`
- Production build: `npm run build`
- Start: `npm start`
- Readiness: `GET /api/health` checks database connectivity and returns no data.

`render.yaml` declares the service and runs migrations before deploy. Production deployment has not yet been provisioned; it requires the owner's Render account and repository connection.

## HTTPS, logs, and checks

Render provides the public service endpoint and managed TLS. Configure any custom domain and update `APP_ORIGIN`, then verify redirects, HSTS, CSP, and `/api/health`. Review service logs for errors only; the application intentionally does not log enquiry values.

Use the Render dashboard and database provider controls for backup status and recovery. See [DATABASE_MANAGEMENT.md](./DATABASE_MANAGEMENT.md).
