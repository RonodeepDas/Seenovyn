# Render deployment

## Blueprint

`render.yaml` declares:

- A Node web service named `seenovyn-site`.
- A PostgreSQL database in the same Singapore region.
- A paid web plan so Render can run the configured pre-deploy migration command.
- Internal database connection via `fromDatabase`.
- `ipAllowList: []` on PostgreSQL to deny external IP connections.
- Build, pre-deploy migration, start command, generated rate-limit secret, exact app origin, and `/api/health` health check.

Render's Blueprint reference documents an empty Postgres `ipAllowList` as no IP allowlist entries. Same-region services connect over the private network. Do not add a public CIDR merely to simplify administration.

## Setup

1. Commit and push the website and `render.yaml` to the repository provider.
2. In Render, create a Blueprint instance for the repository and review all proposed resources, plan, and region before applying.
3. Confirm the PostgreSQL database has no external IP allowlist entries in the Render Dashboard.
4. Confirm `DATABASE_URL`, `RATE_LIMIT_SECRET`, and `APP_ORIGIN` are set in the web service environment. `DATABASE_URL` is linked from the database and is not exposed to the browser.
5. Confirm `APP_ORIGIN` matches the actual service URL; update it for a custom domain.
6. Allow the pre-deploy command `npm run db:migrate` to finish, then verify the deploy and `GET /api/health`.
7. Run a real form submission only after the deployment is private/configured and a test enquiry can be removed under the owner's retention procedure.

Blueprint provisioning, deployment, and database backups require owner access; they have not been performed from this workspace.

## Release behavior

- Build: `npm install --no-audit --no-fund && npm run build`
- Pre-deploy: `npm run db:migrate`
- Start: `npm start`
- Health: `/api/health`

Keep migrations backward compatible with the currently deployed application. Do not delete or rename enquiry columns in a routine release.

## Database administration

Use the authenticated Render CLI `render psql DATABASE_ID` command for inspection and CSV export; it does not require enabling public database access. For an external GUI client, create a temporary allowlist entry for one trusted fixed IP, require TLS, and remove that entry immediately after use. See [DATABASE_MANAGEMENT.md](./DATABASE_MANAGEMENT.md).

## Render source references

- [Blueprint YAML reference](https://render.com/docs/blueprint-spec)
- [PostgreSQL create and connect](https://render.com/docs/postgresql-creating-connecting)
- [PostgreSQL backups](https://render.com/docs/postgresql-backups)
- [Render CLI and `psql`](https://render.com/docs/cli)
