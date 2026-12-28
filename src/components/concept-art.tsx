const labels: Record<string, string> = {
  video: "FRAME / 01",
  visuals: "LIGHT STUDY",
  graphics: "FORM / COLOR",
  motion: "MOTION / 01",
  website: "DIGITAL / 01",
  workflow: "FLOW / 01",
};

export function ConceptArt({ variant }: { variant: string }) {
  return (
    <div className={`concept-art concept-art--${variant}`} aria-hidden="true">
      <div className="concept-art-topline">
        <span>SEENOVYN</span>
        <span>{labels[variant] ?? "CONCEPT"}</span>
      </div>
      <div className="concept-art-shape concept-art-shape--one" />
      <div className="concept-art-shape concept-art-shape--two" />
      <div className="concept-art-shape concept-art-shape--three" />
      {variant === "website" ? (
        <div className="concept-interface">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      ) : null}
      {variant === "workflow" ? (
        <div className="concept-flow">
          <span />
          <span />
          <span />
        </div>
      ) : null}
      <div className="concept-art-caption">{labels[variant] ?? "CAPABILITY CONCEPT"}</div>
    </div>
  );
}
