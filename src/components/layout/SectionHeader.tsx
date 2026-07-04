interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <header className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent ${
          centered ? "justify-center" : ""
        }`}
      >
        {!centered && <span className="h-px w-8 bg-accent" aria-hidden="true" />}
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>
      )}
    </header>
  );
}
