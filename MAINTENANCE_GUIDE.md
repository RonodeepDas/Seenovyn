# Maintenance guide

## Routine

- Keep Node, Next.js, React, Drizzle, Zod, and their transitive dependencies patched; review advisories before upgrades.
- Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` in an isolated environment for each release.
- Review Render health/deploy logs and Neon PostgreSQL availability, compute/storage/transfer usage, and recovery status.
- Confirm old rate-limit rows expire and are cleaned by later submissions.
- Periodically review and securely remove enquiries no longer needed under the owner-approved retention policy.
- Keep the privacy notice aligned with the actual fields, retention, hosting, and contact process.

## Content updates

- Brand and social links: `src/lib/brand.ts`
- Service descriptions and categories: `src/lib/services.ts`
- Portfolio concepts and verified future work: `src/lib/portfolio.ts`
- Theme/layout tokens: `src/app/globals.css`
- Logo: replace `public/seenovyn-logo.jpeg` at the same configured path

Keep concept work labelled and do not publish unverified clients, outcomes, testimonials, or achievements.

## Database changes

Change the Drizzle schema, create and review the next numbered SQL migration and journal entry, and test on a disposable database. In the free-tier Blueprint, migrations run during the build, so keep them backward-compatible and additive. Preserve original enquiry information. Export a backup and write a recovery plan before destructive schema changes.

## Incident response

If credentials may have leaked, rotate the Neon database role/password and update the Render `DATABASE_URL` secret, then redeploy. Review access logs and assess whether enquiry data was accessed. Do not place exposed credentials in issue reports or commits. Follow the data provider's recovery and notification process.
