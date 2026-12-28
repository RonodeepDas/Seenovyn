import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { sql } from "drizzle-orm";
import { getDatabase } from "@/lib/db/client";
import { enquiryRateLimits } from "@/lib/db/schema";

const WINDOW_MINUTES = 15;
const MAX_ATTEMPTS = 5;

function getClientAddress(forwardedFor: string | null): string | undefined {
  const candidate = forwardedFor?.split(",")[0]?.trim();
  return candidate && isIP(candidate) ? candidate : undefined;
}

function digestSubject(secret: string, type: "email" | "ip", value: string): string {
  return createHmac("sha256", secret).update(`${type}:${value}`).digest("hex");
}

export async function allowEnquirySubmission(
  email: string,
  forwardedFor: string | null,
): Promise<boolean> {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("RATE_LIMIT_SECRET must contain at least 32 bytes.");
  }

  const clientAddress = getClientAddress(forwardedFor);
  const hashes = [
    digestSubject(secret, "email", email),
    ...(clientAddress ? [digestSubject(secret, "ip", clientAddress)] : []),
  ];
  const database = getDatabase();

  await database.execute(sql`
    WITH expired AS (
      SELECT subject_hash
      FROM enquiry_rate_limits
      WHERE expires_at <= now()
      ORDER BY expires_at
      LIMIT 100
    )
    DELETE FROM enquiry_rate_limits AS limits
    USING expired
    WHERE limits.subject_hash = expired.subject_hash
  `);

  const results = await database
    .insert(enquiryRateLimits)
    .values(
      hashes.map((subjectHash) => ({
        subjectHash,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000),
      })),
    )
    .onConflictDoUpdate({
      target: enquiryRateLimits.subjectHash,
      set: {
        attempts: sql`CASE
          WHEN ${enquiryRateLimits.windowStartedAt} <= now() - (${WINDOW_MINUTES} * interval '1 minute')
          THEN 1
          ELSE ${enquiryRateLimits.attempts} + 1
        END`,
        windowStartedAt: sql`CASE
          WHEN ${enquiryRateLimits.windowStartedAt} <= now() - (${WINDOW_MINUTES} * interval '1 minute')
          THEN now()
          ELSE ${enquiryRateLimits.windowStartedAt}
        END`,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000),
      },
    })
    .returning({ attempts: enquiryRateLimits.attempts });

  return results.every(({ attempts }) => attempts <= MAX_ATTEMPTS);
}