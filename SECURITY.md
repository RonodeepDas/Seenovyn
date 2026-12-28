# Security and privacy controls

## Implemented

- Server-side Zod validation, bounded fields, email normalization, protocol-limited reference links, and strict service-specific objects.
- Parameterized Drizzle statements; no SQL values are concatenated from request data.
- Required same-origin `Origin` comparison against `APP_ORIGIN`.
- Actual JSON request-body stream capped at 16 KiB.
- PostgreSQL-backed atomic limit of five submissions per email and, when present, client IP in a 15-minute window. Identifiers are HMACed using `RATE_LIMIT_SECRET`; raw IP/email are not stored in the rate-limit table.
- Honeypot field; no untrusted rich HTML is rendered.
- Idempotency UUID and payload fingerprint to prevent repeated inserts and flag changed retries.
- Database secrets remain server-side; logs record request ID and error type, not the submitted form.
- No public enquiry read route, login, dashboard, analytics, or social feed embedding.
- Content Security Policy with per-request nonce, restrictive source directives, and standard security headers in `next.config.ts`.
- The Render Blueprint keeps `DATABASE_URL` out of source control and browser code. The free-tier Neon database endpoint is reachable over the public network and requires TLS plus valid database credentials; Neon Free does not provide private networking or an IP allowlist.

## Deployment checks and boundaries

- HTTPS/TLS is provided by the hosting edge after deployment; HSTS is emitted by the application. Confirm the deployed custom domain, TLS, redirects, and headers before launch.
- `x-forwarded-for` is used only after validating the first address. The rate-limit design assumes the Render edge supplies the trusted client address. Verify this in the deployed Render topology; when changing hosts, configure a trusted proxy or disable IP-based derivation.
- Free-tier deployment crosses the public network between Render and Neon. Keep the Neon URL private, retain TLS, restrict access to the Render service and Neon project, and move to private networking before handling production traffic if this exposure is unacceptable.
- The CSP allows inline styles for UI layout and the progress indicator; scripts require a nonce. Review this if adding inline scripts, remote media, analytics, fonts, or embeds.
- No Cloudflare-specific skill was present in the workspace. This code uses the available local `.github/skills/security-audit` guidance and does not claim a Cloudflare audit. Cloudflare Turnstile is not configured; consider it only if observed spam warrants it, with server-side token verification and corresponding CSP changes.
- Configure a production enquiry retention period and privacy contact process before launch. The current privacy notice explicitly says automatic enquiry deletion is not configured.
- Review Render/Neon permissions, backup encryption, alerting, dependency updates, and privacy obligations with the owner. Neon Free has limited recovery history and no uptime SLA; do not treat the free deployment as production-grade. This document is not a penetration test or legal review and does not claim GDPR compliance.

## Reporting

Do not log request bodies, credentials, rate-limit secrets, database connection strings, or exported enquiry values. Operational failures should include a generated request ID, not client-submitted content.
