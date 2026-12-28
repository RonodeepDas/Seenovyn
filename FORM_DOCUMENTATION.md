# Enquiry form

## Visitor flow

1. Select one of five service categories.
2. Answer only that service's specific questions, describe the project and expected outcome, and optionally add budget, timeline, and up to five public reference links.
3. Provide name, email, client type, and optional phone/WhatsApp and business name.
4. Review and explicitly submit.

Visitors can go back and edit. Progress is shown. The browser keeps unsent answers in component state only; it does not persist form answers in local storage. On a network or server failure, the form remains populated so the visitor can retry.

## Validation

`src/lib/enquiries/schema.ts` is the authoritative server schema and is also used for pre-submit client feedback. It normalizes emails, trims text, bounds field lengths, rejects control characters, validates service-specific fields, and accepts only HTTP(S) reference URLs. Service-specific objects are strict so unrelated fields are not silently stored.

Optional values can be left blank. Attachments are not accepted; reference URLs are limited to five.

## Endpoint

`POST /api/enquiries` accepts JSON, requires a same-origin `Origin` matching `APP_ORIGIN`, rejects requests over 16 KiB, validates a honeypot and schema, applies PostgreSQL-backed rate limits, and calls the submission service. Success returns only a human-readable `SNV-YYYYMMDD-XXXXXXXXXX` reference. There is no public enquiry read endpoint.

Repeated submissions with the same idempotency UUID and same validated payload return the original reference without inserting another record. Reusing a key with different content returns `409`.

## Failure behavior

Invalid requests receive `400`; oversized requests `413`; origin failures `403`; rate limits `429`; idempotency conflicts `409`; database/configuration failures `503`. Server logs contain a generated request ID and error type, not form values. The client shows the response and retains entered values until a confirmed success.

## Privacy

The adjacent privacy notice explains collected data and short-lived rate-limit hashes. Review `SECURITY.md` and `DATABASE_SCHEMA.md` before changing collection or retention.
