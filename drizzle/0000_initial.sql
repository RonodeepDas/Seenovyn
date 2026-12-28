CREATE TABLE IF NOT EXISTS "enquiries" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "reference_number" text NOT NULL,
  "idempotency_key" uuid NOT NULL,
  "payload_fingerprint" char(64) NOT NULL,
  "full_name" text NOT NULL,
  "email" text NOT NULL,
  "phone" text,
  "business_name" text,
  "client_type" text NOT NULL,
  "service_category" text NOT NULL,
  "service_details" jsonb NOT NULL,
  "project_description" text NOT NULL,
  "expected_outcome" text NOT NULL,
  "budget_range" text,
  "expected_timeline" text,
  "reference_links" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "status" text DEFAULT 'new' NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "enquiries_full_name_length" CHECK (char_length("full_name") BETWEEN 2 AND 120),
  CONSTRAINT "enquiries_email_length" CHECK (char_length("email") BETWEEN 3 AND 320),
  CONSTRAINT "enquiries_email_normalized" CHECK ("email" = lower("email")),
  CONSTRAINT "enquiries_phone_length" CHECK ("phone" IS NULL OR char_length("phone") BETWEEN 7 AND 40),
  CONSTRAINT "enquiries_business_name_length" CHECK ("business_name" IS NULL OR char_length("business_name") BETWEEN 1 AND 160),
  CONSTRAINT "enquiries_client_type" CHECK ("client_type" IN ('individual', 'creator', 'business', 'startup', 'other')),
  CONSTRAINT "enquiries_service_category" CHECK ("service_category" IN ('ai-video', 'creative-production', 'web-development', 'business-automation', 'custom-project')),
  CONSTRAINT "enquiries_service_details_object" CHECK (jsonb_typeof("service_details") = 'object'),
  CONSTRAINT "enquiries_project_description_length" CHECK (char_length("project_description") BETWEEN 20 AND 5000),
  CONSTRAINT "enquiries_expected_outcome_length" CHECK (char_length("expected_outcome") BETWEEN 8 AND 2000),
  CONSTRAINT "enquiries_budget_range" CHECK ("budget_range" IS NULL OR "budget_range" IN ('under-500', '500-1500', '1500-5000', '5000-plus', 'not-sure')),
  CONSTRAINT "enquiries_expected_timeline" CHECK ("expected_timeline" IS NULL OR "expected_timeline" IN ('asap', 'within-1-month', '1-3-months', 'flexible', 'not-sure')),
  CONSTRAINT "enquiries_reference_links_array" CHECK (jsonb_typeof("reference_links") = 'array'),
  CONSTRAINT "enquiries_status_length" CHECK (char_length("status") BETWEEN 1 AND 32),
  CONSTRAINT "enquiries_reference_number_unique" UNIQUE ("reference_number"),
  CONSTRAINT "enquiries_idempotency_key_unique" UNIQUE ("idempotency_key")
);
--> statement-breakpoint

CREATE INDEX IF NOT EXISTS "enquiries_service_created_idx" ON "enquiries" ("service_category", "created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "enquiries_status_created_idx" ON "enquiries" ("status", "created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "enquiries_email_created_idx" ON "enquiries" ("email", "created_at");
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS "enquiry_rate_limits" (
  "subject_hash" char(64) PRIMARY KEY,
  "window_started_at" timestamptz DEFAULT now() NOT NULL,
  "attempts" integer DEFAULT 1 NOT NULL,
  "expires_at" timestamptz NOT NULL,
  CONSTRAINT "enquiry_rate_limits_attempts_positive" CHECK ("attempts" > 0)
);
--> statement-breakpoint

CREATE INDEX IF NOT EXISTS "enquiry_rate_limits_expires_idx" ON "enquiry_rate_limits" ("expires_at");
--> statement-breakpoint

CREATE OR REPLACE FUNCTION public.set_enquiry_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
--> statement-breakpoint

CREATE TRIGGER enquiries_updated_at
BEFORE UPDATE ON public.enquiries
FOR EACH ROW
EXECUTE FUNCTION public.set_enquiry_updated_at();