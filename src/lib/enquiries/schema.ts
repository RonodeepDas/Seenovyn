import { z } from "zod";

const cleanText = (max: number, min = 0) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((value) => !/[\u0000-\u001f\u007f]/.test(value), "Remove control characters.");

const optionalText = (max: number) =>
  z.union([cleanText(max), z.literal("")]).optional().transform((value) => value || undefined);

const referenceUrl = z
  .string()
  .trim()
  .max(2048)
  .url()
  .refine((value) => {
    try {
      return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  });

const common = {
  idempotencyKey: z.string().uuid(),
  fullName: cleanText(120, 2),
  email: z.string().trim().email().max(320).transform((value) => value.toLowerCase()),
  phone: optionalText(40).refine(
    (value) => value === undefined || /^\+?[0-9\s().-]{7,40}$/.test(value),
    "Enter a valid phone number.",
  ),
  businessName: optionalText(160),
  clientType: z.enum(["individual", "creator", "business", "startup", "other"]),
  projectDescription: cleanText(5000, 20),
  expectedOutcome: cleanText(2000, 8),
  budgetRange: z
    .enum(["under-500", "500-1500", "1500-5000", "5000-plus", "not-sure"])
    .optional()
    .or(z.literal("").transform(() => undefined)),
  expectedTimeline: z
    .enum(["asap", "within-1-month", "1-3-months", "flexible", "not-sure"])
    .optional()
    .or(z.literal("").transform(() => undefined)),
  referenceLinks: z.array(referenceUrl).max(5).default([]),
  website: z.string().max(0).optional(),
};

export const enquirySchema = z.discriminatedUnion("serviceCategory", [
  z.object({
    ...common,
    serviceCategory: z.literal("ai-video"),
    serviceDetails: z
      .object({
        deliverable: z.enum(["short-form", "long-form", "advertisement", "other"]),
        sourceMaterial: z.enum(["footage-ready", "images-ready", "need-creation", "not-sure"]),
        platforms: optionalText(200),
      })
      .strict(),
  }),
  z.object({
    ...common,
    serviceCategory: z.literal("creative-production"),
    serviceDetails: z
      .object({
        creativeTypes: z
          .array(z.enum(["realistic-visuals", "graphic-design", "motion-graphics", "advertising"]))
          .min(1)
          .max(4),
        visualDirection: optionalText(500),
      })
      .strict(),
  }),
  z.object({
    ...common,
    serviceCategory: z.literal("web-development"),
    serviceDetails: z
      .object({
        websiteGoal: z.enum(["new-website", "redesign", "landing-page", "online-store", "other"]),
        existingWebsite: z.union([referenceUrl, z.literal("")]).optional(),
      })
      .strict(),
  }),
  z.object({
    ...common,
    serviceCategory: z.literal("business-automation"),
    serviceDetails: z
      .object({
        processToImprove: cleanText(1000, 10),
        currentTools: optionalText(500),
      })
      .strict(),
  }),
  z.object({
    ...common,
    serviceCategory: z.literal("custom-project"),
    serviceDetails: z
      .object({
        projectFocus: cleanText(1000, 10),
      })
      .strict(),
  }),
]);

export type EnquiryInput = z.infer<typeof enquirySchema>;