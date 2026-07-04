import Link from "next/link";
import GlowOrb from "@/components/ui/GlowOrb";
import HeroChart from "./HeroChart";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <GlowOrb className="-top-32 right-[-10%] h-[34rem] w-[34rem]" />
      <GlowOrb
        color="accent"
        slow
        className="bottom-[-30%] left-[-12%] h-[28rem] w-[28rem]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          Análise quantitativa de fundos
        </p>

        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Escolha fundos com matemática, não com achismo.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          A Quantifik ranqueia fundos de investimento em ações cruzando risco,
          consistência e desempenho — Sharpe, Sortino, volatilidade e drawdown
          — com metodologia aberta e transparente.
        </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/metodologia"
              className="btn-glow btn-sheen rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-95"
            >
              Conhecer a metodologia
            </Link>
            <Link
              href="/ferramentas"
              className="btn-sheen btn-sheen-soft rounded-lg border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-surface"
            >
              Ver ferramentas
            </Link>
          </div>

          <p className="mt-8 text-sm text-muted">
            Dados de fontes públicas · Metodologia transparente · Independente
          </p>
        </div>

        <HeroChart />
      </div>
    </section>
  );
}
