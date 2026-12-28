import Link from "next/link";
import { Icon } from "./icon";

export function Callout({
  title = "Have a project in mind?",
  copy = "Tell us what you are imagining. We will start with the brief.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="callout page-shell">
      <div className="callout-glow" aria-hidden="true" />
      <span className="eyebrow">YOUR NEXT IDEA STARTS HERE</span>
      <h2>{title}</h2>
      <p>{copy}</p>
      <Link href="/start-project" className="button button--light">
        Let’s create something <Icon name="arrow" size={17} />
      </Link>
    </section>
  );
}
