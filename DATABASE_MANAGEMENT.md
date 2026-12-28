# Database management

## Secure access

The free deployment uses Neon PostgreSQL. The database endpoint is reached over the public network and requires TLS plus database credentials; it is not on Render's private network and Neon Free does not provide an IP allowlist. Keep `DATABASE_URL` only in the Render secret configuration or a protected local environment variable. Never paste it into chat, source control, tickets, screenshots, or logs.

For routine inspection, use the Neon Console's SQL Editor. For local `psql`, use a protected shell and the direct Neon connection URL:

```powershell
psql $env:DATABASE_URL
```

Do not print the URL or save it in a shell script. In `psql`, use read-only transactions for inspection.

## Read enquiries

Run these in the Neon SQL Editor or a `psql` session:

```sql
BEGIN READ ONLY;

SELECT reference_number, created_at, full_name, email, business_name,
       client_type, service_category, status
FROM enquiries
ORDER BY created_at DESC;

COMMIT;
```

Filter by service and time range:

```sql
BEGIN READ ONLY;

SELECT reference_number, created_at, full_name, email, service_category, status
FROM enquiries
WHERE service_category = 'ai-video'
  AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2027-01-01 00:00:00+00'
ORDER BY created_at DESC;

COMMIT;
```

Inspect structured answers without selecting unrelated contact fields:

```sql
BEGIN READ ONLY;

SELECT reference_number, service_category, service_details, reference_links
FROM enquiries
WHERE reference_number = 'SNV-YYYYMMDD-REPLACE';

COMMIT;
```

Use a real reference number in place of the example. The public API never serves enquiry records.

## Export

Set `DATABASE_URL` in a protected local environment, then export only the fields needed. This writes the CSV on the local machine:

```powershell
psql $env:DATABASE_URL -c "COPY (SELECT reference_number, created_at, full_name, email, phone, business_name, client_type, service_category, service_details, project_description, expected_outcome, budget_range, expected_timeline, reference_links, status FROM enquiries ORDER BY created_at DESC) TO STDOUT WITH (FORMAT CSV, HEADER TRUE)" > .\enquiries.csv
```

Treat the CSV as sensitive personal data, encrypt it at rest, restrict access, and delete it securely when no longer needed.

## Backup

Neon Free currently provides a six-hour point-in-time recovery window (subject to its history limit) and one manual snapshot per project. These are limited recovery features, not a durable independent backup plan. Review current plan limits in the [Neon backup documentation](https://neon.com/docs/postgres/backup-restore/backups).

For an independent logical backup, use `pg_dump` from a trusted machine or private maintenance environment. Set `BACKUP_DATABASE_URL` securely to the Neon connection URL without displaying it:

```powershell
pg_dump --format=custom --no-owner --file=seenovyn-YYYYMMDD.dump --dbname=$env:BACKUP_DATABASE_URL
```

Store the dump in an encrypted, access-controlled location outside the app filesystem. Do not commit backups. The owner should schedule exports appropriate to the enquiry volume and verify that each dump can be restored.

## Restore safely

Restore into a separate empty Neon branch or database first; do not overwrite the production branch during a test. Set `RESTORE_DATABASE_URL` securely to that isolated target URL:

```powershell
pg_restore --no-owner --dbname=$env:RESTORE_DATABASE_URL .\seenovyn-YYYYMMDD.dump
```

Verify counts, sample references, JSONB values, and application behavior on the isolated restore. Production recovery requires the owner to confirm the target, backup timestamp, and impact before any restore. Never use `--clean` against the live database without a separately approved recovery plan.

## Avoid accidental changes

- Start inspection sessions with `BEGIN READ ONLY`.
- Use `SELECT` only; do not run unreviewed `UPDATE`, `DELETE`, `TRUNCATE`, or schema changes.
- Keep production and restore URLs distinct and label them clearly.
- Review query filters before exporting personal data.
- Migrations are applied by the Render build command; never hand-edit production schema.
