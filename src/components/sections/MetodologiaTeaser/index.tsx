import Link from "next/link";
import GlowOrb from "@/components/ui/GlowOrb";

export default function MetodologiaTeaser() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-surface">
      <GlowOrb className="left-1/2 top-1/2 h-[30rem] w-[46rem] -translate-x-1/2 -translate-y-1/2" />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Metodologia
          </p>
          <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            Um ranking só tem valor se você entende como ele é construído.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Publicamos como os rankings são calculados, quais métricas usamos,
            como tratamos os dados — e quais são as limitações. Transparência
            não é diferencial, é obrigação.
          </p>
          <Link
            href="/metodologia"
            className="mt-8 inline-block rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-primary"
          >
            Ler a metodologia completa
          </Link>
        </div>
      </div>
    </section>
  );
}
