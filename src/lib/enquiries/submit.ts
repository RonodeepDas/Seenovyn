import { createHash, randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db/client";
import { enquiries } from "@/lib/db/schema";
import type { EnquiryInput } from "@/lib/enquiries/schema";

export type SubmissionResult =
  | { kind: "created"; referenceNumber: string }
  | { kind: "duplicate"; referenceNumber: string }
  | { kind: "conflict" };

function fingerprint(input: EnquiryInput): string {
  return createHash("sha256").update(JSON.stringify(input)).digest("hex");
}

function newReferenceNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  return `SNV-${date}-${randomBytes(5).toString("hex").toUpperCase()}`;
}

export async function submitEnquiry(input: EnquiryInput): Promise<SubmissionResult> {
  const database = getDatabase();
  const payloadFingerprint = fingerprint(input);
  const [created] = await database
    .insert(enquiries)
    .values({
      referenceNumber: newReferenceNumber(),
      idempotencyKey: input.idempotencyKey,
      payloadFingerprint,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone ?? null,
      businessName: input.businessName ?? null,
      clientType: input.clientType,
      serviceCategory: input.serviceCategory,
      serviceDetails: input.serviceDetails,
      projectDescription: input.projectDescription,
      expectedOutcome: input.expectedOutcome,
      budgetRange: input.budgetRange ?? null,
      expectedTimeline: input.expectedTimeline ?? null,
      referenceLinks: input.referenceLinks,
    })
    .onConflictDoNothing({ target: enquiries.idempotencyKey })
    .returning({ referenceNumber: enquiries.referenceNumber });

  if (created) {
    return { kind: "created", referenceNumber: created.referenceNumber };
  }

  const [existing] = await database
    .select({
      referenceNumber: enquiries.referenceNumber,
      payloadFingerprint: enquiries.payloadFingerprint,
    })
    .from(enquiries)
    .where(eq(enquiries.idempotencyKey, input.idempotencyKey))
    .limit(1);

  if (!existing) {
    throw new Error("The enquiry could not be confirmed after a duplicate submission.");
  }

  if (existing.payloadFingerprint !== payloadFingerprint) {
    return { kind: "conflict" };
  }

  return { kind: "duplicate", referenceNumber: existing.referenceNumber };
}