# Database management

## Secure access

The production database is configured for private-network access only (`ipAllowList: []`). Do not enable `0.0.0.0/0` or publish a database URL. The preferred owner workflow is the authenticated Render CLI, which opens a provider-managed `psql` session without copying database credentials or enabling public access:

```powershell
render login
render psql DATABASE_ID
```

Replace `DATABASE_ID` with the database's Render ID. In the `psql` prompt, run the read-only queries below. A GUI client from a workstation requires a deliberate, temporary allowlist entry for that workstation's fixed IP, the external TLS-required URL, and removal of the entry after the session. Prefer the Render CLI/private path.

Never paste a URL or password into chat, source control, tickets, screenshots, or logs. Keep `DATABASE_URL` in the Render environment and `.env.local` only.

## Read enquiries

Run these in `psql` using the protected production connection. Read-only transaction mode makes accidental writes in that session fail:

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

Use a real reference number in place of the example. The public API never serves these records.

## Export

Export CSV through the authenticated Render CLI without opening public database access:

```powershell
render psql DATABASE_ID -c "SELECT reference_number, created_at, full_name, email, phone, business_name, client_type, service_category, service_details, project_description, expected_outcome, budget_range, expected_timeline, reference_links, status FROM enquiries ORDER BY created_at DESC;" -o text -- --csv > .\enquiries.csv
```

Replace `DATABASE_ID` before running. Treat the resulting local CSV as sensitive personal data, encrypt it at rest, restrict access, and delete it securely when no longer needed.

## Backup

Use Render's managed backup/recovery options for the database plan and verify their retention and restore capabilities in the Render Dashboard. For a separate encrypted logical backup, prefer an approved private maintenance host with the internal URL. If using a workstation, first allowlist only its fixed IP and use the Render external URL with TLS; set it in a temporary secret environment variable named `BACKUP_DATABASE_URL` without printing it:

```powershell
pg_dump --format=custom --no-owner --file=seenovyn-YYYYMMDD.dump --dbname=$env:BACKUP_DATABASE_URL
```

Store the dump in an encrypted, access-controlled location outside the app filesystem. Do not commit backups.

## Restore safely

Restore into a new empty PostgreSQL database first; do not overwrite production during a test:

Set `RESTORE_DATABASE_URL` to the isolated restore database connection string, not the production URL. Prefer an approved private maintenance host; if using a workstation, use the same temporary fixed-IP allowlist and TLS precautions as for a backup.

```powershell
pg_restore --no-owner --dbname=$env:RESTORE_DATABASE_URL .\seenovyn-YYYYMMDD.dump
```

Verify counts, sample references, JSONB values, and application behavior on the isolated restore. Production recovery requires the owner to confirm the target, backup timestamp, and impact before any restore. Never use `--clean` against the live database without a separately approved recovery plan.

## Avoid accidental changes

- Start inspection sessions with `BEGIN READ ONLY`.
- Use `SELECT` only; do not run unreviewed `UPDATE`, `DELETE`, `TRUNCATE`, or schema changes.
- Keep production and restore URLs distinct and label them clearly.
- Review query filters before exporting personal data.
- Migrations are applied by the deploy pipeline; never hand-edit production schema.
