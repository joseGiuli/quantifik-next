import Link from "next/link";
import GlowOrb from "@/components/ui/GlowOrb";

export default function CtaFinal() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border">
      <GlowOrb className="left-1/2 top-[-30%] h-[26rem] w-[40rem] -translate-x-1/2" />
      <GlowOrb
        color="accent"
        slow
        className="bottom-[-40%] right-[-8%] h-[24rem] w-[24rem]"
      />
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:py-28">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Invista com dados, não com achismos.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
          O beta da Quantifik está chegando. Entre na lista e seja avisado no
          lançamento.
        </p>
        <Link
          href="/contato"
          className="btn-glow mt-8 inline-block rounded-lg bg-primary px-8 py-4 text-sm font-medium text-primary-foreground hover:opacity-95"
        >
          Entrar na lista beta
        </Link>
        <p className="mt-6 text-xs text-muted">
          Gratuito no beta · Sem recomendação de investimento · Conteúdo
          educacional
        </p>
      </div>
    </section>
  );
}
