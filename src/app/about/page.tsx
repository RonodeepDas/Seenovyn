import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/callout";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Seenovyn's creative technology and AI solutions approach.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-shell about-hero">
        <span className="eyebrow">ABOUT SEENOVYN</span>
        <h1>Good technology should make a good idea go further.</h1>
        <p>
          Seenovyn is a creative technology and AI solutions studio serving businesses, startups, individual creators, and entrepreneurs.
        </p>
      </section>

      <section className="about-statement">
        <div className="page-shell about-statement-inner">
          <span className="statement-mark">“</span>
          <p>Get seen. Grow with AI.</p>
          <span className="eyebrow">THE SEENOVYN IDEA</span>
        </div>
      </section>

      <section className="section page-shell about-approach">
        <div className="about-approach-intro">
          <SectionHeading
            eyebrow="HOW WE APPROACH A BRIEF"
            title="Start with the outcome. Choose the right tools."
          />
          <p>
            Every project begins with what you are trying to communicate, create, or improve. From there, the creative direction and technology should serve the work—not the other way around.
          </p>
        </div>
        <div className="about-principles">
          {[
            ["01", "Understand the need", "Get clear on the idea, audience, constraints, and what a useful result means to you."],
            ["02", "Explore the direction", "Consider the right mix of visual craft, digital design, and AI-enabled tools for the brief."],
            ["03", "Make it purposeful", "Shape a considered solution without adding complexity that does not help."],
          ].map(([number, title, text]) => (
            <article className="principle-card" key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <Icon name="arrow" size={17} />
            </article>
          ))}
        </div>
      </section>

      <section className="about-services-strip">
        <div className="page-shell about-services-inner">
          <span>VIDEO</span><span>VISUALS</span><span>DIGITAL</span><span>AI SOLUTIONS</span>
        </div>
      </section>
      <section className="section page-shell about-bottom">
        <h2>Have a question or an idea?</h2>
        <Link className="text-link" href="/start-project">
          Start a conversation <Icon name="arrow" size={17} />
        </Link>
      </section>
      <Callout />
    </>
  );
}