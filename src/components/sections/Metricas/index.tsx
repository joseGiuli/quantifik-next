import SectionHeader from "@/components/layout/SectionHeader";
import GlowOrb from "@/components/ui/GlowOrb";
import MetricaCard from "./MetricaCard";

const metricas = [
  {
    nome: "Índice de Sharpe",
    valorExemplo: "1,86",
    descricao: "Quanto retorno o fundo entrega por unidade de risco assumido.",
  },
  {
    nome: "Índice de Sortino",
    valorExemplo: "2,41",
    descricao: "Como o Sharpe, mas penaliza apenas as oscilações negativas.",
  },
  {
    nome: "Beta",
    valorExemplo: "0,87",
    descricao: "O quanto o fundo acompanha os movimentos do mercado.",
  },
  {
    nome: "Volatilidade",
    valorExemplo: "14,2%",
    descricao: "A intensidade das oscilações dos retornos ao longo do tempo.",
  },
  {
    nome: "Desvio padrão",
    valorExemplo: "3,1%",
    descricao: "A dispersão dos retornos em relação à média histórica.",
  },
  {
    nome: "Drawdown máximo",
    valorExemplo: "−9,1%",
    descricao: "A maior queda acumulada entre um topo e um fundo da série.",
  },
];

export default function Metricas() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-surface">
      <GlowOrb
        color="accent"
        className="right-[-8%] top-[-20%] h-[26rem] w-[26rem]"
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeader
          eyebrow="As métricas"
          title="O vocabulário quantitativo, sem mistério."
          lead="Cada fundo é avaliado por um conjunto de indicadores consagrados na literatura financeira. Estes são os principais:"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {metricas.map((m) => (
            <MetricaCard key={m.nome} {...m} />
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Valores ilustrativos. Na plataforma, cada fundo exibe suas métricas
          reais, calculadas sobre a série histórica.
        </p>
      </div>
    </section>
  );
}
