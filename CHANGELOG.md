# Changelog

## Unreleased

- Changed the Render Blueprint to use a Free web service and a separately managed Neon PostgreSQL database.
- Moved migrations into the build command and documented free-tier limits, TLS secret setup, and Neon recovery.
- Made Drizzle Kit a production dependency so Render can run migrations when dev dependencies are omitted.
- Added explicit Windows localhost setup steps and guidance for setting `DATABASE_URL` on an existing Render Blueprint.
- Added the npm lockfile and switched Render builds to `npm ci` for reproducible dependency installs.
- Fixed enquiry schema initialization by applying minimum text lengths before control-character refinements.

## 1.0.0 — 2026-12-29

- Created the public Seenovyn website pages and responsive light/dark theme.
- Added centralized brand, service, and capability-concept data.
- Added conditional four-step enquiry wizard and privacy notice.
- Added PostgreSQL schema, Drizzle migration, unique references, idempotency, validation, and database-backed rate limiting.
- Added Render Blueprint, security headers, health check, and operational documentation.
- Portfolio content is explicitly illustrative; no client claims or case studies were fabricated.
