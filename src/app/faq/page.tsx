import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Perguntas frequentes sobre a Quantifik: o que é a plataforma, como os ativos são avaliados e de onde vêm os dados.",
};

const perguntas = [
  {
    pergunta: "O que é a Quantifik?",
    resposta:
      "A Quantifik é uma plataforma de análise quantitativa que utiliza dados, estatística e métricas de desempenho para auxiliar investidores na avaliação de diferentes alternativas de investimento.",
  },
  {
    pergunta: "A Quantifik faz recomendações de investimento?",
    resposta:
      "Não. As informações disponibilizadas possuem caráter exclusivamente informativo e educacional, não constituindo recomendação de compra, venda ou manutenção de qualquer ativo financeiro.",
  },
  {
    pergunta: "Como os ativos são avaliados?",
    resposta:
      "A avaliação é realizada por meio de modelos quantitativos que consideram diferentes métricas, como risco, volatilidade, consistência e outros indicadores relevantes.",
  },
  {
    pergunta: "Os resultados passados garantem retornos futuros?",
    resposta:
      "Não. O desempenho passado não constitui garantia de resultados futuros.",
  },
  {
    pergunta: "Com que frequência os dados são atualizados?",
    resposta:
      "Os dados são atualizados periodicamente conforme a disponibilidade das fontes utilizadas pela plataforma.",
  },
  {
    pergunta: "A Quantifik é vinculada a alguma instituição financeira?",
    resposta:
      "Não. A Quantifik atua de forma independente e busca fornecer análises baseadas em critérios objetivos e transparentes.",
  },
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="FAQ"
        title="Perguntas frequentes"
        lead="As dúvidas mais comuns sobre a plataforma, a metodologia e os dados."
      />

      <div className="mt-10 divide-y divide-border border-y border-border">
        {perguntas.map((item) => (
          <details key={item.pergunta} className="group py-2">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-medium marker:hidden [&::-webkit-details-marker]:hidden">
              {item.pergunta}
              <span
                className="text-muted transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="pb-4 leading-relaxed text-muted">{item.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
