# Project overview

## Purpose

Seenovyn's public website introduces the studio's confirmed creative technology and AI solutions, explains its capabilities, and collects project enquiries for owner-managed review in PostgreSQL.

## Audience

Businesses, startups, individual creators, and entrepreneurs.

## Public routes

- `/` — Home
- `/services` — Service categories and descriptions
- `/portfolio` — Explicitly labelled capability concept artwork; no claimed client work
- `/about` — Confirmed business positioning and approach
- `/start-project` — Conditional four-step enquiry
- `/privacy` — Data collection and handling notice

## Scope boundary

The website has no admin dashboard, admin login, CRM, client portal, staff management, analytics dashboard, or public endpoint for reading enquiry records. Enquiries are saved through a server-only PostgreSQL path.

## Brand source of truth

Central configuration is in `src/lib/brand.ts`, `src/lib/services.ts`, and `src/lib/portfolio.ts`. The supplied logo is `public/seenovyn-logo.jpeg`; replace it at the configured asset path when the owner supplies the final production logo.

## Data and deployment

The `enquiries` and `enquiry_rate_limits` tables are managed with Drizzle migrations. `render.yaml` describes a Render Free web service that connects over TLS to a separately provisioned Neon PostgreSQL database. The Render web service exists, but its current build cannot run migrations until the owner sets the Neon connection URL as the `DATABASE_URL` secret. The free database is not on Render's private network.
