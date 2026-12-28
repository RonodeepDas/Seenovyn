import { sql } from "drizzle-orm";
import {
  char,
  check,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    referenceNumber: text("reference_number").notNull().unique("enquiries_reference_number_unique"),
    idempotencyKey: uuid("idempotency_key").notNull().unique("enquiries_idempotency_key_unique"),
    payloadFingerprint: char("payload_fingerprint", { length: 64 }).notNull(),
    fullName: text("full_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    businessName: text("business_name"),
    clientType: text("client_type").notNull(),
    serviceCategory: text("service_category").notNull(),
    serviceDetails: jsonb("service_details")
      .$type<Record<string, string | string[]>>()
      .notNull(),
    projectDescription: text("project_description").notNull(),
    expectedOutcome: text("expected_outcome").notNull(),
    budgetRange: text("budget_range"),
    expectedTimeline: text("expected_timeline"),
    referenceLinks: jsonb("reference_links").$type<string[]>().notNull().default([]),
    status: text("status").notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    check("enquiries_full_name_length", sql`char_length(${table.fullName}) BETWEEN 2 AND 120`),
    check("enquiries_email_length", sql`char_length(${table.email}) BETWEEN 3 AND 320`),
    check("enquiries_email_normalized", sql`${table.email} = lower(${table.email})`),
    check(
      "enquiries_phone_length",
      sql`${table.phone} IS NULL OR char_length(${table.phone}) BETWEEN 7 AND 40`,
    ),
    check(
      "enquiries_business_name_length",
      sql`${table.businessName} IS NULL OR char_length(${table.businessName}) BETWEEN 1 AND 160`,
    ),
    check(
      "enquiries_client_type",
      sql`${table.clientType} IN ('individual', 'creator', 'business', 'startup', 'other')`,
    ),
    check(
      "enquiries_service_category",
      sql`${table.serviceCategory} IN ('ai-video', 'creative-production', 'web-development', 'business-automation', 'custom-project')`,
    ),
    check(
      "enquiries_service_details_object",
      sql`jsonb_typeof(${table.serviceDetails}) = 'object'`,
    ),
    check(
      "enquiries_project_description_length",
      sql`char_length(${table.projectDescription}) BETWEEN 20 AND 5000`,
    ),
    check(
      "enquiries_expected_outcome_length",
      sql`char_length(${table.expectedOutcome}) BETWEEN 8 AND 2000`,
    ),
    check(
      "enquiries_budget_range",
      sql`${table.budgetRange} IS NULL OR ${table.budgetRange} IN ('under-500', '500-1500', '1500-5000', '5000-plus', 'not-sure')`,
    ),
    check(
      "enquiries_expected_timeline",
      sql`${table.expectedTimeline} IS NULL OR ${table.expectedTimeline} IN ('asap', 'within-1-month', '1-3-months', 'flexible', 'not-sure')`,
    ),
    check(
      "enquiries_reference_links_array",
      sql`jsonb_typeof(${table.referenceLinks}) = 'array'`,
    ),
    check("enquiries_status_length", sql`char_length(${table.status}) BETWEEN 1 AND 32`),
    index("enquiries_service_created_idx").on(table.serviceCategory, table.createdAt),
    index("enquiries_status_created_idx").on(table.status, table.createdAt),
    index("enquiries_email_created_idx").on(table.email, table.createdAt),
  ],
);

export const enquiryRateLimits = pgTable(
  "enquiry_rate_limits",
  {
    subjectHash: char("subject_hash", { length: 64 }).primaryKey(),
    windowStartedAt: timestamp("window_started_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    attempts: integer("attempts").notNull().default(1),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (table) => [
    check("enquiry_rate_limits_attempts_positive", sql`${table.attempts} > 0`),
    index("enquiry_rate_limits_expires_idx").on(table.expiresAt),
  ],
);