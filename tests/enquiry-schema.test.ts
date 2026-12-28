import assert from "node:assert/strict";
import test from "node:test";
import { enquirySchema } from "../src/lib/enquiries/schema";

const validEnquiry = {
  idempotencyKey: "70ddbc5d-44c4-4ef4-8e14-79ec8c59d86f",
  fullName: "Avery Client",
  email: "  AVERY@example.com ",
  clientType: "creator",
  serviceCategory: "ai-video",
  serviceDetails: {
    deliverable: "short-form",
    sourceMaterial: "footage-ready",
  },
  projectDescription: "I would like to plan and edit a short launch video.",
  expectedOutcome: "A clear, engaging short video.",
};

test("normalizes email and permits optional fields to be omitted", () => {
  const result = enquirySchema.safeParse(validEnquiry);

  assert.equal(result.success, true);
  if (!result.success) return;
  assert.equal(result.data.email, "avery@example.com");
  assert.equal(result.data.phone, undefined);
  assert.deepEqual(result.data.referenceLinks, []);
});

test("rejects required text shorter than its trimmed minimum", () => {
  for (const [field, value] of [
    ["fullName", " A "],
    ["projectDescription", "Too short."],
    ["expectedOutcome", "Brief"],
  ] as const) {
    const result = enquirySchema.safeParse({ ...validEnquiry, [field]: value });

    assert.equal(result.success, false);
    if (!result.success) {
      assert.ok(result.error.issues.some((issue) => issue.path[0] === field));
    }
  }
});

test("treats blank optional values as omitted", () => {
  const result = enquirySchema.safeParse({
    ...validEnquiry,
    phone: "",
    businessName: "",
    budgetRange: "",
    expectedTimeline: "",
  });

  assert.equal(result.success, true);
  if (!result.success) return;
  assert.equal(result.data.phone, undefined);
  assert.equal(result.data.businessName, undefined);
  assert.equal(result.data.budgetRange, undefined);
  assert.equal(result.data.expectedTimeline, undefined);
});

test("rejects service details that do not match the selected category", () => {
  const result = enquirySchema.safeParse({
    ...validEnquiry,
    serviceDetails: { websiteGoal: "new-website" },
  });

  assert.equal(result.success, false);
});

test("rejects non-HTTP reference URLs", () => {
  const result = enquirySchema.safeParse({
    ...validEnquiry,
    referenceLinks: ["javascript:alert(1)"],
  });

  assert.equal(result.success, false);
});

test("rejects unknown service-specific fields", () => {
  const result = enquirySchema.safeParse({
    ...validEnquiry,
    serviceDetails: {
      deliverable: "short-form",
      sourceMaterial: "footage-ready",
      internalNote: "unexpected",
    },
  });

  assert.equal(result.success, false);
});