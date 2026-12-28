# Render deployment

## Free-tier architecture

`render.yaml` configures one Render Free web service. PostgreSQL is hosted separately on Neon Free because Render Free PostgreSQL expires 30 days after creation and is deleted after a further 14-day upgrade grace period.

Free plans are for previews, hobby projects, and small experiments, not production workloads. Render Free web services sleep after 15 minutes without inbound traffic and may take about a minute to wake. Render can suspend a service if it generates unusually high external traffic. Neon Free currently includes 1 GB of PostgreSQL storage, 100 compute-hours, and 5 GB of monthly network transfer per project; compute scales to zero after inactivity. Neither provider supplies a production uptime SLA on these free plans.

Neon Free uses a TLS-authenticated public database endpoint, not Render private networking or a database IP allowlist. Keep the connection URL secret, retain TLS verification, and do not expose it to browser code. Do not use this setup for real client enquiries if the free-tier availability, network, or recovery limitations are unacceptable; use a paid plan with private networking and managed backups instead.

## Create and configure the resources

1. Create a Neon project on the Free plan and choose the Singapore region (`aws-ap-southeast-1`) to match the Render service. A project's region cannot be changed later.
2. In Neon, copy the direct PostgreSQL connection URL with TLS enabled. Do not paste it into chat, source control, or a ticket.
3. In Render, create a Blueprint instance from this repository's `main` branch if one does not already exist. Review the Free web service configuration.
4. Set `DATABASE_URL` to the Neon URL. For a new Blueprint, Render prompts for this `sync: false` variable during setup. For an existing Blueprint like Seenovyn, add it manually in the `seenovyn-site` service's **Environment** settings; Blueprint sync does not populate a newly added `sync: false` variable on an existing service. Enter the URL directly in Render's protected environment editor and save it without copying it into the repository.
5. Confirm `RATE_LIMIT_SECRET` is generated and `APP_ORIGIN` matches the actual service URL. Update `APP_ORIGIN` if Render assigns a different URL or a custom domain is configured.
6. Apply/sync the Blueprint if needed, then deploy the latest commit. The build command runs `npm run db:migrate` before `npm run build`, because the Free web plan does not use the paid pre-deploy workflow.
7. Verify the deploy and `GET /api/health`. Then test one enquiry only after deciding the retention process and confirming that free-tier data availability is acceptable.

Neon account/project creation, setting the `DATABASE_URL` secret, successful deployment, and production checks still require owner action. Never send the database URL to the assistant; enter it only in Neon/Render or a protected local secret store.

## Troubleshooting

If the build reports `DATABASE_URL is required to run database migrations.`, the Render service does not have the Neon connection URL configured. Add `DATABASE_URL` in the existing `seenovyn-site` service's Environment settings, keep it private, and redeploy. Do not work around this by skipping migrations or supplying a placeholder: the database-backed health check and enquiry form require PostgreSQL.

## Release behavior

- Build and migration: `npm ci --no-audit --no-fund && npm run db:migrate && npm run build`
- Start: `npm start`
- Health: `/api/health`

`drizzle-kit` is a production dependency because Render installs production dependencies for this build, and the migration command runs before the application build.

Migrations run during the build, before the new application version is ready. Keep them backward-compatible and additive; do not delete or rename enquiry columns in a routine release. A failed build can leave an additive migration applied while the previous app version remains active.

## Database administration

Use Neon Console's SQL Editor or `psql` with a protected Neon connection URL for inspection and export. See [DATABASE_MANAGEMENT.md](./DATABASE_MANAGEMENT.md) for read-only queries and recovery limits.

## Render source references

- [Blueprint YAML reference](https://render.com/docs/blueprint-spec)
- [Render free instance limitations](https://render.com/docs/free)
- [Render regions](https://render.com/docs/regions)

## Neon source references

- [Neon plans and Free quotas](https://neon.com/docs/introduction/plans)
- [Neon regions](https://neon.com/docs/introduction/regions)
- [Neon backups and recovery](https://neon.com/docs/postgres/backup-restore/backups)
