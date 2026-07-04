import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Metodologia",
  description:
    "Como os rankings da Quantifik são calculados: métricas utilizadas, tratamento dos dados, limitações e fontes.",
};

const metricas = [
  {
    nome: "Índice de Sharpe",
    descricao: "Retorno obtido por unidade de risco total assumido.",
  },
  {
    nome: "Índice de Sortino",
    descricao: "Variação do Sharpe que penaliza apenas a volatilidade negativa.",
  },
  {
    nome: "Beta",
    descricao: "Sensibilidade do fundo em relação ao mercado.",
  },
  {
    nome: "Volatilidade",
    descricao: "Intensidade das oscilações dos retornos ao longo do tempo.",
  },
  {
    nome: "Desvio padrão",
    descricao: "Dispersão dos retornos em relação à média histórica.",
  },
  {
    nome: "Drawdown",
    descricao: "Maior queda acumulada entre um topo e um fundo da série.",
  },
];

export default function MetodologiaPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="Metodologia"
        title="Transparência em cada número."
        lead="Acreditamos que um ranking só tem valor se você puder entender como ele foi construído. Esta página explica o que medimos, como tratamos os dados e quais são as limitações."
      />

      <div className="mt-10 space-y-6 text-base leading-relaxed text-muted">
        <h2 className="pt-2 text-xl font-semibold text-foreground">
          Como os rankings são calculados
        </h2>
        <p>
          O ranking Quantifik é gerado por modelos quantitativos que avaliam
          cada fundo sob múltiplas perspectivas — risco, consistência e
          desempenho — em vez de ordenar apenas pelo retorno passado. As
          métricas são combinadas em uma pontuação objetiva, aplicada
          igualmente a todos os fundos da mesma categoria.
        </p>
        <p className="rounded-lg border border-border bg-surface px-4 py-3 text-sm">
          A descrição detalhada do modelo de pontuação será publicada nesta
          página junto com o lançamento do beta.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Quais métricas utilizamos
        </h2>
        <ul className="space-y-3">
          {metricas.map((m) => (
            <li
              key={m.nome}
              className="rounded-lg border border-border bg-surface px-4 py-3"
            >
              <span className="font-medium text-foreground">{m.nome}</span>
              <span className="text-muted"> — {m.descricao}</span>
            </li>
          ))}
        </ul>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Como os dados são tratados
        </h2>
        <p>
          As séries históricas passam por processos de limpeza e padronização
          antes do cálculo das métricas, e os dados são atualizados
          periodicamente conforme a disponibilidade das fontes utilizadas pela
          plataforma.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          De onde vêm os dados
        </h2>
        <p>
          Utilizamos dados de fontes públicas do mercado financeiro
          brasileiro. As fontes específicas de cada conjunto de dados serão
          listadas nesta página.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Limitações da metodologia
        </h2>
        <p>
          Nenhum modelo quantitativo prevê o futuro: desempenho passado não
          constitui garantia de resultados futuros. As análises da Quantifik
          têm caráter exclusivamente informativo e educacional e não
          constituem recomendação de investimento.
        </p>
      </div>
    </section>
  );
}
