interface GlowOrbProps {
  color?: "primary" | "accent";
  /** Posição e tamanho via classes (ex: "-top-24 right-0 h-96 w-96") */
  className?: string;
  /** Respiração mais lenta e defasada, para orbes que convivem na mesma section */
  slow?: boolean;
}

/**
 * Orbe de luz difusa para o fundo das sections.
 * A section pai precisa de `relative isolate overflow-hidden`.
 */
export default function GlowOrb({
  color = "primary",
  className = "",
  slow = false,
}: GlowOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={`glow-orb -z-10 ${slow ? "glow-orb-slow" : ""} ${
        color === "accent" ? "bg-accent" : "bg-primary"
      } ${className}`}
    />
  );
}
