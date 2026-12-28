# Technical architecture

## Stack

- Next.js App Router, React, and TypeScript
- Drizzle ORM with the `postgres` PostgreSQL driver
- Zod for server-authoritative request validation
- `next-themes` for system-aware, persisted theme selection
- Render web service and Render PostgreSQL via internal connection string

## Boundaries

- `src/app`: pages, API routes, metadata, and layout
- `src/components`: reusable public UI and client-side form
- `src/lib/brand.ts`: brand, logo, colors, social URLs
- `src/lib/services.ts`, `src/lib/portfolio.ts`: editable public content
- `src/lib/enquiries/schema.ts`: input validation
- `src/lib/enquiries/submit.ts`: submission/idempotency service
- `src/lib/enquiries/rate-limit.ts`: hashed-subject rate limiting
- `src/lib/db/schema.ts`, `client.ts`: database schema and server connection
- `drizzle/`: versioned PostgreSQL migrations

## Request path

The browser posts one JSON submission to `/api/enquiries`. The route verifies origin, content type and bounded body size, parses the strict schema, applies spam/rate controls, and delegates to the submission service. The service inserts through parameterized ORM statements. The database enforces unique reference and idempotency constraints. Only the generated reference is returned.

## Database operation

`DATABASE_URL` is server-only. Render's Blueprint links it to the database connection string; `ipAllowList: []` disables external IP entries. Use the internal URL from a same-region Render service. Migrations run using `npm run db:migrate` as a pre-deploy command. Database client creation is lazy so static page rendering does not require a live connection.

## Portability

The application uses standard PostgreSQL and environment-based connection settings rather than Render-specific application APIs. `DATABASE_URL`, `APP_ORIGIN`, and `RATE_LIMIT_SECRET` are the deployment-specific configuration.
