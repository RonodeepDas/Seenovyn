# Database schema

Schema source: `src/lib/db/schema.ts`. Initial migration: `drizzle/0000_initial.sql`. Timestamps are PostgreSQL `timestamptz`, representing UTC instants. PostgreSQL stores the timestamp independent of the session display timezone.

## `enquiries`

| Column | Type | Null/default | Meaning |
| --- | --- | --- | --- |
| `id` | UUID | generated primary key | Internal record identifier; never returned publicly |
| `reference_number` | text | required, unique | Human-readable `SNV-YYYYMMDD-...` follow-up code |
| `idempotency_key` | UUID | required, unique | Prevents duplicate records on retry |
| `payload_fingerprint` | `char(64)` | required | SHA-256 of normalized submission to detect changed idempotency retries |
| `full_name` | text | required | Client contact name; length constrained |
| `email` | text | required | Trimmed, lowercased address; length and lowercase constrained |
| `phone` | text | optional | Phone or WhatsApp contact requested by the client |
| `business_name` | text | optional | Organization, business, or creator name |
| `client_type` | text | required | Individual, creator, business, startup, or other |
| `service_category` | text | required | One of the five service identifiers constrained by SQL |
| `service_details` | JSONB | required | Strict service-specific answers |
| `project_description` | text | required | Client's project brief |
| `expected_outcome` | text | required | Client's stated desired outcome |
| `budget_range` | text | optional | Selected budget range |
| `expected_timeline` | text | optional | Selected expected timeline |
| `reference_links` | JSONB string array | required, defaults empty | Up to five validated HTTP(S) URLs |
| `status` | text | defaults to `new` | Future-ready management state; no dashboard exists |
| `created_at` | `timestamptz` | required, defaults now | Creation instant |
| `updated_at` | `timestamptz` | required, defaults now | Updated by a database trigger |

Constraints validate lengths, normalized email, enumerated client/service/budget/timeline values, and JSONB object/array shape. Indexes support filtering by service/date, status/date, email/date. Enquiries are not unique by email because one person can submit multiple distinct projects.

## `enquiry_rate_limits`

| Column | Type | Meaning |
| --- | --- | --- |
| `subject_hash` | `char(64)` primary key | HMAC-SHA-256 of an email or validated proxy IP; raw values are not stored |
| `window_started_at` | `timestamptz` | Beginning of the active 15-minute window |
| `attempts` | integer | Atomic request count for the subject |
| `expires_at` | `timestamptz` | Cleanup deadline, refreshed during activity |

Expired rows are removed in bounded batches during subsequent form submissions.

## Migration practice

Never edit an already-applied migration. Add the next numbered SQL migration under `drizzle/`, append its matching entry to `drizzle/meta/_journal.json`, review the SQL and schema changes together, then apply with `npm run db:migrate`. Test forward and recovery procedures against a disposable PostgreSQL database before production changes.
