import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description:
    "As informações disponibilizadas pela Quantifik possuem caráter exclusivamente informativo e educacional.",
};

export default function AvisoLegalPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader eyebrow="Legal" title="Aviso Legal" />

      <div className="mt-8 space-y-6 text-base leading-relaxed text-muted">
        <p>
          As informações disponibilizadas pela Quantifik possuem caráter
          exclusivamente informativo e educacional.
        </p>
        <p>
          Nenhum conteúdo presente na plataforma deve ser interpretado como
          recomendação de investimento, oferta de compra ou venda de ativos
          financeiros, consultoria financeira, análise de valores mobiliários
          ou qualquer outra atividade regulada pelos órgãos competentes.
        </p>
        <p>
          Os investimentos envolvem riscos, incluindo a possibilidade de perda
          parcial ou total do capital investido. O usuário é o único
          responsável por suas decisões de investimento.
        </p>
        <p>
          A Quantifik não garante rentabilidade, desempenho futuro ou
          adequação de qualquer investimento ao perfil de determinado usuário.
        </p>
      </div>
    </section>
  );
}
