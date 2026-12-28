import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/callout";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import { serviceCategories } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Seenovyn's creative production, website, and business AI capabilities.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero page-shell">
        <span className="eyebrow">WHAT WE DO</span>
        <h1>Creative work, with technology in the mix.</h1>
        <p>
          Six connected capabilities across visual production, digital experiences, and practical AI solutions.
        </p>
      </section>

      <section className="section page-shell services-detail">
        <SectionHeading
          eyebrow="CAPABILITIES"
          title="A starting point, not a fixed menu."
          copy="Choose the closest fit. We will ask only for the details that help us understand your project."
        />
        <div className="services-list">
          {serviceCategories.map((service, index) => (
            <article className="service-detail-card" key={service.id}>
              <span className="service-index">0{index + 1}</span>
              <div className="service-detail-icon"><Icon name={service.icon} size={24} /></div>
              <div className="service-detail-copy">
                <h2>{service.title}</h2>
                <p>{service.detail}</p>
              </div>
              <Link
                className="round-arrow"
                href={`/start-project?service=${service.id}`}
                aria-label={`Enquire about ${service.title}`}
              >
                <Icon name="arrow" size={18} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="service-capabilities-band">
        <div className="page-shell capability-band-inner">
          <div>
            <span className="eyebrow">CREATIVE PRODUCTION</span>
            <p>AI-generated realistic visuals · graphic design · motion graphics · advertising content</p>
          </div>
          <div>
            <span className="eyebrow">DIGITAL & AI</span>
            <p>Website design and development · business automation · custom AI-powered solutions</p>
          </div>
        </div>
      </section>
      <Callout title="Not sure which service fits?" copy="Describe the problem or idea. We can start there." />
    </>
  );
}