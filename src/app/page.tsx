import Link from "next/link";
import { Callout } from "@/components/callout";
import { ConceptArt } from "@/components/concept-art";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import { serviceCategories } from "@/lib/services";
import { capabilityConcepts } from "@/lib/portfolio";

export default function HomePage() {
  return (
    <>
      <section className="hero page-shell">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> CREATIVE TECHNOLOGY · AI SOLUTIONS</span>
          <h1>Make your next idea <span>impossible to ignore.</span></h1>
          <p className="hero-lede">
            From cinematic content to practical AI, we help turn ambitious ideas into experiences people can see, use, and remember.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary" href="/start-project">
              Start a project <Icon name="arrow" size={18} />
            </Link>
            <Link className="text-link" href="/portfolio">
              Explore capabilities <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-line" />
            <span>For businesses, startups, creators & entrepreneurs</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract Seenovyn creative technology concept">
          <div className="hero-visual-orbit hero-visual-orbit--one" />
          <div className="hero-visual-orbit hero-visual-orbit--two" />
          <div className="hero-visual-core">
            <span className="hero-core-spark">✦</span>
            <span className="hero-core-letter">S</span>
          </div>
          <div className="hero-visual-label hero-visual-label--top">IDEAS, IN MOTION</div>
          <div className="hero-visual-label hero-visual-label--bottom">CREATIVE × TECHNOLOGY</div>
          <div className="hero-visual-index">01 <span>/ 05</span></div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="page-shell intro-strip-inner">
          <span>BUILT AROUND YOUR BRIEF</span>
          <span className="intro-strip-mark">✳</span>
          <span>CREATIVE BY DESIGN</span>
          <span className="intro-strip-mark">✳</span>
          <span>AI WITH PURPOSE</span>
        </div>
      </section>

      <section className="section page-shell home-services">
        <div className="section-topline">
          <SectionHeading
            eyebrow="WHAT WE CAN MAKE"
            title="Creative thinking. Practical technology."
            copy="A flexible mix of creative production and AI solutions, shaped around what you need."
          />
          <Link className="text-link section-more" href="/services">
            All services <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="service-grid">
          {serviceCategories.slice(0, 4).map((service, index) => (
            <Link
              className="service-card"
              href={`/start-project?service=${service.id}`}
              key={service.id}
            >
              <div className="service-card-top">
                <span className="service-index">0{index + 1}</span>
                <span className="icon-bubble"><Icon name={service.icon} size={21} /></span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <span className="card-arrow"><Icon name="arrow" size={17} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section concept-preview">
        <div className="page-shell">
          <div className="section-topline">
            <SectionHeading
              eyebrow="THE CREATIVE POSSIBILITIES"
              title="A glimpse of what could be."
              copy="Illustrative concept artwork, made to show creative directions—not client projects."
            />
            <Link className="text-link section-more" href="/portfolio">
              See all concepts <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="concept-preview-grid">
            {capabilityConcepts.slice(0, 3).map((item) => (
              <article className="concept-card concept-card--preview" key={item.variant}>
                <ConceptArt variant={item.variant} />
                <span className="concept-tag">CAPABILITY CONCEPT</span>
                <div className="concept-card-copy">
                  <span className="eyebrow">{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <p className="concept-disclaimer">Concepts shown are illustrative explorations, not completed client work.</p>
        </div>
      </section>

      <section className="section approach-section page-shell">
        <div className="approach-copy">
          <span className="eyebrow">A GOOD PLACE TO BEGIN</span>
          <h2>Start with the thing you want to change.</h2>
          <p>
            A clearer brand story. Content that feels more considered. A website that makes the next step obvious. A business process that could work better.
          </p>
          <Link className="text-link" href="/about">
            How we think about it <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="approach-list">
          {["Tell us what you are working toward", "Explore a direction together", "Shape a solution around the brief"].map((item, index) => (
            <div className="approach-list-item" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
              <Icon name="arrow" size={16} />
            </div>
          ))}
        </div>
      </section>

      <Callout />
    </>
  );
}