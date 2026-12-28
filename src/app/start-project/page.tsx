import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { serviceCategories } from "@/lib/services";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Share your project idea with Seenovyn through a short, guided enquiry.",
};

export default async function StartProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const initialService =
    typeof service === "string"
      ? serviceCategories.find((item) => item.id === service)?.id
      : undefined;

  return (
    <section className="section page-shell start-project-page">
      <div className="form-page-intro">
        <span className="eyebrow">START A PROJECT</span>
        <h1>Tell us what you have in mind.</h1>
        <p>A few thoughtful questions help us understand your idea and what could make it work.</p>
      </div>
      <EnquiryForm initialService={initialService} />
    </section>
  );
}