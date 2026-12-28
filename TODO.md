# TODO

- [x] Add `package-lock.json` for reproducible npm installs.
- [ ] Run typecheck, lint, focused tests, production build, and a disposable PostgreSQL migration/submission test.
- [ ] Create a Neon Free project in Singapore and set its TLS connection URL as the `DATABASE_URL` secret on the existing Render web service.
- [ ] Redeploy and verify the migration, production build, and `/api/health`.
- [ ] Verify Render's actual `x-forwarded-for` behavior and the deployed origin/CSP/HSTS/HTTPS settings.
- [ ] Review Neon Free usage/recovery limits and export an encrypted database backup.
- [ ] Set and publish an enquiry-retention period and confirm the privacy-request contact workflow.
- [ ] Supply the official final logo asset and detailed social post/video references when available.
- [ ] Add genuine portfolio work only after the owner supplies verified project details and approved assets.
- [ ] Consider Cloudflare Turnstile only if spam levels justify it; configure token verification and CSP together.
