"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiries/schema";
import { serviceCategories, type ServiceCategory } from "@/lib/services";
import { Icon } from "./icon";

type FormState = {
  serviceCategory: ServiceCategory | "";
  serviceDetails: Record<string, string | string[]>;
  projectDescription: string;
  expectedOutcome: string;
  budgetRange: string;
  expectedTimeline: string;
  referenceLinks: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  clientType: string;
};

const blankForm: FormState = {
  serviceCategory: "",
  serviceDetails: {},
  projectDescription: "",
  expectedOutcome: "",
  budgetRange: "",
  expectedTimeline: "",
  referenceLinks: "",
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  clientType: "",
};

const responseSchema = z.object({
  referenceNumber: z.string().optional(),
  error: z.string().optional(),
});

const steps = ["Choose a service", "Project details", "About you", "Review"];
const clientTypeLabels: Record<string, string> = {
  individual: "Individual",
  creator: "Creator",
  business: "Business",
  startup: "Startup",
  other: "Other",
};

function populatedSummary(entries: Array<[string, string]>): Array<[string, string]> {
  return entries.filter(([, value]) => Boolean(value));
}

function isHttpUrl(value: string): boolean {
  if (value.length > 2048) return false;
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function DetailSelect({
  label,
  value,
  onChange,
  options,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<[string, string]>;
  error?: string;
}) {
  return (
    <label className="form-field">
      <span>{label} <span className="required-mark">*</span></span>
      <select value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error}>
        <option value="">Choose an option</option>
        {options.map(([optionValue, optionLabel]) => (
          <option value={optionValue} key={optionValue}>{optionLabel}</option>
        ))}
      </select>
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  );
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="form-field">
      <span className="field-label">
        {label} {required ? <span className="required-mark">*</span> : <span className="optional-mark">Optional</span>}
      </span>
      {hint ? <span className="field-hint">{hint}</span> : null}
      {children}
      {error ? <span className="field-error" role="alert">{error}</span> : null}
    </label>
  );
}

export function EnquiryForm({ initialService }: { initialService?: ServiceCategory }) {
  const [form, setForm] = useState<FormState>({
    ...blankForm,
    serviceCategory: initialService ?? "",
  });
  const [step, setStep] = useState(initialService ? 2 : 1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState<string | null>(null);
  const [successReference, setSuccessReference] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const selectedService = serviceCategories.find((service) => service.id === form.serviceCategory);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setIdempotencyKey(null);
    setErrors((current) => ({ ...current, [key]: "" }));
    setFormError("");
  }

  function detailValue(key: string): string {
    const value = form.serviceDetails[key];
    return typeof value === "string" ? value : "";
  }

  function updateDetail(key: string, value: string | string[]) {
    setForm((current) => ({
      ...current,
      serviceDetails: { ...current.serviceDetails, [key]: value },
    }));
    setIdempotencyKey(null);
    setErrors((current) => ({ ...current, [key]: "" }));
    setFormError("");
  }

  function validateStep(currentStep: number): boolean {
    const nextErrors: Record<string, string> = {};

    if (currentStep === 1 && !form.serviceCategory) {
      nextErrors.serviceCategory = "Choose the service closest to your project.";
    }

    if (currentStep === 2) {
      if (form.projectDescription.trim().length < 20) {
        nextErrors.projectDescription = "Add a little more detail (at least 20 characters).";
      }
      if (form.expectedOutcome.trim().length < 8) {
        nextErrors.expectedOutcome = "Tell us what a useful outcome would look like.";
      }
      if (form.serviceCategory === "ai-video") {
        if (!detailValue("deliverable")) nextErrors.deliverable = "Choose a video format.";
        if (!detailValue("sourceMaterial")) nextErrors.sourceMaterial = "Choose what material you have.";
      }
      if (form.serviceCategory === "creative-production") {
        const types = form.serviceDetails.creativeTypes;
        if (!Array.isArray(types) || types.length === 0) {
          nextErrors.creativeTypes = "Select at least one creative format.";
        }
      }
      if (form.serviceCategory === "web-development" && !detailValue("websiteGoal")) {
        nextErrors.websiteGoal = "Choose the website goal.";
      }
      if (
        form.serviceCategory === "business-automation" &&
        detailValue("processToImprove").trim().length < 10
      ) {
        nextErrors.processToImprove = "Describe the process in at least 10 characters.";
      }
      if (form.serviceCategory === "custom-project" && detailValue("projectFocus").trim().length < 10) {
        nextErrors.projectFocus = "Describe the project in at least 10 characters.";
      }
      const links = form.referenceLinks.split("\n").map((link) => link.trim()).filter(Boolean);
      if (links.length > 5 || links.some((link) => !isHttpUrl(link))) {
        nextErrors.referenceLinks = "Use up to five complete http:// or https:// links, one per line.";
      }
      if (
        form.serviceCategory === "web-development" &&
        detailValue("existingWebsite") &&
        !isHttpUrl(detailValue("existingWebsite"))
      ) {
        nextErrors.existingWebsite = "Enter a complete http:// or https:// URL.";
      }
    }

    if (currentStep === 3) {
      if (form.fullName.trim().length < 2) nextErrors.fullName = "Enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = "Enter a valid email address.";
      }
      if (!form.clientType) nextErrors.clientType = "Choose the option that best describes you.";
      if (form.phone && !/^\+?[0-9\s().-]{7,40}$/.test(form.phone.trim())) {
        nextErrors.phone = "Enter a valid phone or WhatsApp number.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function moveNext() {
    if (validateStep(step)) {
      setStep((current) => Math.min(current + 1, steps.length));
      setFormError("");
    }
  }

  function serviceDetails() {
    if (form.serviceCategory === "creative-production") {
      const selected = form.serviceDetails.creativeTypes;
      return {
        creativeTypes: Array.isArray(selected) ? selected : [],
        visualDirection: detailValue("visualDirection"),
      };
    }
    if (form.serviceCategory === "ai-video") {
      return {
        deliverable: detailValue("deliverable"),
        sourceMaterial: detailValue("sourceMaterial"),
        platforms: detailValue("platforms"),
      };
    }
    if (form.serviceCategory === "web-development") {
      return {
        websiteGoal: detailValue("websiteGoal"),
        existingWebsite: detailValue("existingWebsite"),
      };
    }
    if (form.serviceCategory === "business-automation") {
      return {
        processToImprove: detailValue("processToImprove"),
        currentTools: detailValue("currentTools"),
      };
    }
    return { projectFocus: detailValue("projectFocus") };
  }

  function serviceDetailSummary(): Array<[string, string]> {
    if (form.serviceCategory === "ai-video") {
      const deliverables: Record<string, string> = {
        "short-form": "Short-form video",
        "long-form": "Long-form video",
        advertisement: "Advertisement",
        other: "Something else",
      };
      const materials: Record<string, string> = {
        "footage-ready": "Footage ready",
        "images-ready": "Images ready",
        "need-creation": "Help creating source material",
        "not-sure": "Not sure yet",
      };
      return populatedSummary([
        ["Format", deliverables[detailValue("deliverable")] ?? ""],
        ["Source material", materials[detailValue("sourceMaterial")] ?? ""],
        ["Platforms", detailValue("platforms")],
      ]);
    }
    if (form.serviceCategory === "creative-production") {
      const types = form.serviceDetails.creativeTypes;
      const labels: Record<string, string> = {
        "realistic-visuals": "AI-generated realistic visuals",
        "graphic-design": "Graphic design",
        "motion-graphics": "Motion graphics",
        advertising: "Creative advertising",
      };
      return populatedSummary([
        ["Creative formats", Array.isArray(types) ? types.map((type) => labels[type] ?? type).join(", ") : ""],
        ["Visual direction", detailValue("visualDirection")],
      ]);
    }
    if (form.serviceCategory === "web-development") {
      const goals: Record<string, string> = {
        "new-website": "A new website",
        redesign: "Redesign an existing site",
        "landing-page": "A landing page",
        "online-store": "An online store",
        other: "Something else",
      };
      return populatedSummary([
        ["Website goal", goals[detailValue("websiteGoal")] ?? ""],
        ["Existing website", detailValue("existingWebsite")],
      ]);
    }
    if (form.serviceCategory === "business-automation") {
      return populatedSummary([
        ["Process to improve", detailValue("processToImprove")],
        ["Current tools", detailValue("currentTools")],
      ]);
    }
    return populatedSummary([["Project focus", detailValue("projectFocus")]]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step !== 4 || submitting) return;
    setFormError("");

    const key = idempotencyKey ?? crypto.randomUUID();
    setIdempotencyKey(key);
    const payload = {
      ...form,
      serviceDetails: serviceDetails(),
      phone: form.phone || undefined,
      businessName: form.businessName || undefined,
      budgetRange: form.budgetRange || undefined,
      expectedTimeline: form.expectedTimeline || undefined,
      referenceLinks: form.referenceLinks.split("\n").map((link) => link.trim()).filter(Boolean),
      idempotencyKey: key,
      website: honeypot,
    };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      setFormError("Please review your answers. Some details need attention before they can be sent.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = responseSchema.safeParse(await response.json());
      if (!result.success) {
        setFormError("We could not confirm the response. Your answers are still here; please try again.");
      } else if (!response.ok) {
        setFormError(result.data.error ?? "We could not save your enquiry. Please try again.");
      } else if (result.data.referenceNumber) {
        setSuccessReference(result.data.referenceNumber);
      } else {
        setFormError("We could not confirm your enquiry reference. Your answers are still here; please try again.");
      }
    } catch {
      setFormError("We could not reach the server. Your answers are still here; please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successReference) {
    return (
      <section className="enquiry-success" aria-live="polite">
        <span className="success-mark"><Icon name="check" size={30} /></span>
        <span className="eyebrow">ENQUIRY RECEIVED</span>
        <h2>Thanks for bringing us your idea.</h2>
        <p>Your enquiry has been saved. Keep this reference for follow-up.</p>
        <div className="reference-number">{successReference}</div>
        <Link className="text-link" href="/">Back to Seenovyn <Icon name="arrow" size={17} /></Link>
      </section>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <label className="honeypot" aria-hidden="true">
        Leave this field blank
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </label>

      <div className="form-progress" role="group" aria-label={`Step ${step} of ${steps.length}`}>
        <div className="progress-meta">
          <span>PROJECT ENQUIRY</span>
          <span>{String(step).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
        </div>
        <div className="progress-track"><span style={{ width: `${(step / steps.length) * 100}%` }} /></div>
        <div className="progress-labels">
          {steps.map((label, index) => (
            <span
              key={label}
              className={step === index + 1 ? "is-active" : step > index + 1 ? "is-complete" : ""}
              aria-current={step === index + 1 ? "step" : undefined}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {formError ? <div className="form-alert form-alert--error" role="alert">{formError}</div> : null}

      {step === 1 ? (
        <div className="form-step">
          <span className="eyebrow">01 — THE STARTING POINT</span>
          <h2>What are you looking to make?</h2>
          <p className="form-step-intro">Choose the closest fit. You can tell us more on the next step.</p>
          <div className="service-choice-grid">
            {serviceCategories.map((service) => (
              <button
                className={`service-choice${form.serviceCategory === service.id ? " is-selected" : ""}`}
                type="button"
                key={service.id}
                aria-pressed={form.serviceCategory === service.id}
                onClick={() => {
                  update("serviceCategory", service.id);
                  update("serviceDetails", {});
                }}
              >
                <span className="service-choice-icon"><Icon name={service.icon} size={21} /></span>
                <span className="service-choice-copy">
                  <strong>{service.title}</strong>
                  <span>{service.summary}</span>
                </span>
                <span className="choice-indicator"><Icon name="check" size={15} /></span>
              </button>
            ))}
          </div>
          {errors.serviceCategory ? <p className="field-error" role="alert">{errors.serviceCategory}</p> : null}
          <div className="form-actions form-actions--end">
            <button className="button button--primary" type="button" onClick={moveNext}>
              Continue <Icon name="arrow" size={17} />
            </button>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="form-step">
          <span className="eyebrow">02 — THE PROJECT</span>
          <h2>Let’s get into the details.</h2>
          {selectedService ? <p className="selected-service-note">For <strong>{selectedService.title}</strong></p> : null}

          {form.serviceCategory === "ai-video" ? (
            <div className="form-grid">
              <DetailSelect
                label="What are you looking to create?"
                value={detailValue("deliverable")}
                onChange={(value) => updateDetail("deliverable", value)}
                error={errors.deliverable}
                options={[
                  ["short-form", "Short-form video"],
                  ["long-form", "Long-form video"],
                  ["advertisement", "Advertisement"],
                  ["other", "Something else"],
                ]}
              />
              <DetailSelect
                label="What source material do you have?"
                value={detailValue("sourceMaterial")}
                onChange={(value) => updateDetail("sourceMaterial", value)}
                error={errors.sourceMaterial}
                options={[
                  ["footage-ready", "Footage ready"],
                  ["images-ready", "Images ready"],
                  ["need-creation", "I need help creating it"],
                  ["not-sure", "Not sure yet"],
                ]}
              />
              <Field label="Where will it be shared?" hint="For example: YouTube, Instagram, or a website.">
                <input value={detailValue("platforms")} onChange={(event) => updateDetail("platforms", event.target.value)} maxLength={200} />
              </Field>
            </div>
          ) : null}

          {form.serviceCategory === "creative-production" ? (
            <fieldset className="form-field checkbox-field">
              <legend className="field-label">What kind of creative assets do you need? <span className="required-mark">*</span></legend>
              <div className="checkbox-grid">
                {[
                  ["realistic-visuals", "AI-generated realistic visuals"],
                  ["graphic-design", "Graphic design"],
                  ["motion-graphics", "Motion graphics"],
                  ["advertising", "Creative advertising"],
                ].map(([value, label]) => {
                  const selected = form.serviceDetails.creativeTypes;
                  const checked = Array.isArray(selected) && selected.includes(value);
                  return (
                    <label className={`checkbox-option${checked ? " is-checked" : ""}`} key={value}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(event) => {
                          const current = Array.isArray(selected) ? selected : [];
                          updateDetail("creativeTypes", event.target.checked ? [...current, value] : current.filter((item) => item !== value));
                        }}
                      />
                      <span className="checkbox-box"><Icon name="check" size={13} /></span>
                      {label}
                    </label>
                  );
                })}
              </div>
              {errors.creativeTypes ? <span className="field-error" role="alert">{errors.creativeTypes}</span> : null}
              <Field label="Any visual direction in mind?" hint="A style, mood, or visual reference is helpful—but not required.">
                <input value={detailValue("visualDirection")} onChange={(event) => updateDetail("visualDirection", event.target.value)} maxLength={500} />
              </Field>
            </fieldset>
          ) : null}

          {form.serviceCategory === "web-development" ? (
            <div className="form-grid">
              <DetailSelect
                label="What is the website goal?"
                value={detailValue("websiteGoal")}
                onChange={(value) => updateDetail("websiteGoal", value)}
                error={errors.websiteGoal}
                options={[
                  ["new-website", "A new website"],
                  ["redesign", "Redesign an existing site"],
                  ["landing-page", "A landing page"],
                  ["online-store", "An online store"],
                  ["other", "Something else"],
                ]}
              />
              <Field label="Existing website" hint="If you have one, share its public URL." error={errors.existingWebsite}>
                <input type="url" value={detailValue("existingWebsite")} onChange={(event) => updateDetail("existingWebsite", event.target.value)} placeholder="https://" maxLength={2048} aria-invalid={!!errors.existingWebsite} />
              </Field>
            </div>
          ) : null}

          {form.serviceCategory === "business-automation" ? (
            <div className="form-grid">
              <Field label="Which process would you like to improve?" required error={errors.processToImprove} hint="Describe the repetitive task, bottleneck, or everyday business problem.">
                <textarea rows={3} value={detailValue("processToImprove")} onChange={(event) => updateDetail("processToImprove", event.target.value)} maxLength={1000} aria-invalid={!!errors.processToImprove} />
              </Field>
              <Field label="Tools you currently use" hint="Optional—for example, a spreadsheet or software you already rely on.">
                <input value={detailValue("currentTools")} onChange={(event) => updateDetail("currentTools", event.target.value)} maxLength={500} />
              </Field>
            </div>
          ) : null}

          {form.serviceCategory === "custom-project" ? (
            <Field label="What is the project focused on?" required error={errors.projectFocus} hint="Share the idea, challenge, or opportunity you want to explore.">
              <textarea rows={3} value={detailValue("projectFocus")} onChange={(event) => updateDetail("projectFocus", event.target.value)} maxLength={1000} aria-invalid={!!errors.projectFocus} />
            </Field>
          ) : null}

          <div className="form-grid form-grid--single">
            <Field label="Describe your project" required error={errors.projectDescription} hint="What are you hoping to create or improve?">
              <textarea
                rows={4}
                value={form.projectDescription}
                onChange={(event) => update("projectDescription", event.target.value)}
                maxLength={5000}
                placeholder="A few sentences is a great place to start."
                aria-invalid={!!errors.projectDescription}
              />
            </Field>
            <Field label="What would a good outcome look like?" required error={errors.expectedOutcome}>
              <textarea
                rows={3}
                value={form.expectedOutcome}
                onChange={(event) => update("expectedOutcome", event.target.value)}
                maxLength={2000}
                placeholder="What would you like this project to make possible?"
                aria-invalid={!!errors.expectedOutcome}
              />
            </Field>
          </div>

          <div className="form-grid form-grid--optional">
            <Field label="Budget range" hint="Optional—amounts use your local currency.">
              <select value={form.budgetRange} onChange={(event) => update("budgetRange", event.target.value)}>
                <option value="">Prefer not to say</option>
                <option value="under-500">Under 500</option>
                <option value="500-1500">500–1,500</option>
                <option value="1500-5000">1,500–5,000</option>
                <option value="5000-plus">5,000+</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </Field>
            <Field label="Expected timeline">
              <select value={form.expectedTimeline} onChange={(event) => update("expectedTimeline", event.target.value)}>
                <option value="">No preference</option>
                <option value="asap">As soon as possible</option>
                <option value="within-1-month">Within a month</option>
                <option value="1-3-months">1–3 months</option>
                <option value="flexible">Flexible</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </Field>
          </div>
          <Field label="Reference links" hint="Optional—add up to five public links, one per line. No file uploads." error={errors.referenceLinks}>
            <textarea
              rows={2}
              value={form.referenceLinks}
              onChange={(event) => update("referenceLinks", event.target.value)}
              placeholder={"https://example.com\nhttps://..."}
              maxLength={10245}
              aria-invalid={!!errors.referenceLinks}
            />
          </Field>

          <div className="form-actions">
            <button className="button button--outline" type="button" onClick={() => setStep(1)}>
              <Icon name="back" size={17} /> Back
            </button>
            <button className="button button--primary" type="button" onClick={moveNext}>
              Continue <Icon name="arrow" size={17} />
            </button>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="form-step">
          <span className="eyebrow">03 — ABOUT YOU</span>
          <h2>Who should we get back to?</h2>
          <p className="form-step-intro">Just the details needed to follow up about this project.</p>
          <div className="form-grid">
            <Field label="Full name" required error={errors.fullName}>
              <input autoComplete="name" value={form.fullName} onChange={(event) => update("fullName", event.target.value)} maxLength={120} aria-invalid={!!errors.fullName} />
            </Field>
            <Field label="Email address" required error={errors.email}>
              <input type="email" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} maxLength={320} aria-invalid={!!errors.email} />
            </Field>
            <Field label="Phone or WhatsApp number" hint="Optional—share it if you would prefer a call or message." error={errors.phone}>
              <input type="tel" autoComplete="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} maxLength={40} aria-invalid={!!errors.phone} />
            </Field>
            <Field label="Business or organization" hint="Optional.">
              <input autoComplete="organization" value={form.businessName} onChange={(event) => update("businessName", event.target.value)} maxLength={160} />
            </Field>
            <label className="form-field">
              <span>Which best describes you? <span className="required-mark">*</span></span>
              <select value={form.clientType} onChange={(event) => update("clientType", event.target.value)} aria-invalid={!!errors.clientType}>
                <option value="">Choose an option</option>
                <option value="individual">Individual</option>
                <option value="creator">Creator</option>
                <option value="business">Business</option>
                <option value="startup">Startup</option>
                <option value="other">Other</option>
              </select>
              {errors.clientType ? <span className="field-error">{errors.clientType}</span> : null}
            </label>
          </div>
          <p className="privacy-inline">We use these details only to understand and respond to your enquiry. <Link href="/privacy">Privacy notice</Link></p>
          <div className="form-actions">
            <button className="button button--outline" type="button" onClick={() => setStep(2)}>
              <Icon name="back" size={17} /> Back
            </button>
            <button className="button button--primary" type="button" onClick={moveNext}>
              Review enquiry <Icon name="arrow" size={17} />
            </button>
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="form-step">
          <span className="eyebrow">04 — YOUR REVIEW</span>
          <h2>Does this look right?</h2>
          <p className="form-step-intro">Your enquiry is not sent until you choose “Send enquiry”.</p>
          <div className="review-card">
            <div className="review-group">
              <div className="review-heading"><h3>Service</h3><button type="button" onClick={() => setStep(1)}>Edit</button></div>
              <p>{selectedService?.title ?? "Not selected"}</p>
              {serviceDetailSummary().map(([label, value]) => (
                <p className="review-secondary" key={label}><strong>{label}:</strong> {value}</p>
              ))}
            </div>
            <div className="review-group">
              <div className="review-heading"><h3>Project</h3><button type="button" onClick={() => setStep(2)}>Edit</button></div>
              <p className="review-preline">{form.projectDescription}</p>
              <p className="review-secondary"><strong>Outcome:</strong> {form.expectedOutcome}</p>
              {form.budgetRange ? <p className="review-secondary"><strong>Budget:</strong> {form.budgetRange.replaceAll("-", " ")}</p> : null}
              {form.expectedTimeline ? <p className="review-secondary"><strong>Timeline:</strong> {form.expectedTimeline.replaceAll("-", " ")}</p> : null}
              {form.referenceLinks.trim() ? <p className="review-secondary"><strong>Reference links:</strong> {form.referenceLinks}</p> : null}
            </div>
            <div className="review-group">
              <div className="review-heading"><h3>Your details</h3><button type="button" onClick={() => setStep(3)}>Edit</button></div>
              <p>{form.fullName} · {form.email} · {clientTypeLabels[form.clientType] ?? form.clientType}</p>
              {form.businessName ? <p className="review-secondary">{form.businessName}</p> : null}
              {form.phone ? <p className="review-secondary">{form.phone}</p> : null}
            </div>
          </div>
          <div className="form-actions">
            <button className="button button--outline" type="button" onClick={() => setStep(3)}>
              <Icon name="back" size={17} /> Back
            </button>
            <button className="button button--primary" type="submit" disabled={submitting}>
              {submitting ? "Sending…" : "Send enquiry"} <Icon name="arrow" size={17} />
            </button>
          </div>
          <p className="form-footnote">Your information is sent securely and stored in Seenovyn’s project enquiry database.</p>
        </div>
      ) : null}
    </form>
  );
}