import type { Metadata } from "next";
import { Callout } from "@/components/callout";
import { ConceptArt } from "@/components/concept-art";
import { capabilityConcepts } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore Seenovyn capability concepts across creative production and AI solutions.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero page-shell portfolio-hero">
        <span className="eyebrow">CAPABILITY CONCEPTS · NOT CLIENT WORK</span>
        <h1>Possibilities, made visible.</h1>
        <p>
          An editorial look at what Seenovyn can create. These illustrative concepts demonstrate creative directions; they are not completed projects or client commissions.
        </p>
      </section>

      <section className="section page-shell portfolio-section">
        <div className="portfolio-notice">
          <span className="notice-mark">✳</span>
          <p>
            <strong>Concept artwork only.</strong> No client work or case studies are shown on this page yet. Genuine projects can be added as verified material becomes available.
          </p>
        </div>
        <div className="portfolio-grid">
          {capabilityConcepts.map((item, index) => (
            <article className="concept-card portfolio-card" key={item.variant}>
              <ConceptArt variant={item.variant} />
              <span className="concept-tag">ILLUSTRATIVE CONCEPT · 0{index + 1}</span>
              <div className="concept-card-copy">
                <span className="eyebrow">{item.category}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Callout title="Let’s create something." copy="Bring a real brief, a rough idea, or a problem you want to solve." />
    </>
  );
}