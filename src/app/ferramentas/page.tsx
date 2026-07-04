import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Ferramentas",
  description:
    "O presente e o futuro da Quantifik: busca de fundos com métricas, ranking quantitativo, comparador de ativos e o que vem por aí.",
};

const presente = [
  {
    nome: "Busca de fundos",
    descricao:
      "Pesquise cada FIA e veja suas métricas: Sharpe, Sortino, Beta, volatilidade, desvio padrão, drawdown e posição no ranking Quantifik.",
  },
  {
    nome: "Ranking Quantifik",
    descricao:
      "Fundos ordenados por pontuação quantitativa que combina risco, consistência e desempenho — não apenas retorno passado.",
  },
  {
    nome: "Comparador de ativos",
    descricao:
      "Selecione dois ou mais fundos e compare métricas lado a lado, com gráficos de retorno sobrepostos e drawdown de cada um.",
  },
];

const futuro = [
  {
    nome: "Simulador de carteira",
    descricao: "Monte uma carteira e simule seu comportamento histórico.",
  },
  {
    nome: "Calculadora de risco",
    descricao: "Meça o risco agregado das suas posições.",
  },
  {
    nome: "Backtest",
    descricao: "Teste estratégias contra dados históricos reais.",
  },
  {
    nome: "Filtros avançados",
    descricao: "Encontre fundos por combinações finas de métricas.",
  },
];

export default function FerramentasPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="Ferramentas"
        title="O presente e o futuro da Quantifik."
        lead="O que estará disponível no lançamento do beta — e o que vem depois."
      />

      <h2 className="mt-12 flex items-center gap-3 text-xl font-semibold">
        Disponível no beta
        <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
          Em desenvolvimento
        </span>
      </h2>
      <div className="mt-5 space-y-4">
        {presente.map((f) => (
          <div
            key={f.nome}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <p className="font-medium">{f.nome}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {f.descricao}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 flex items-center gap-3 text-xl font-semibold">
        No roadmap
        <span className="rounded-full border border-accent px-2.5 py-0.5 text-xs font-medium text-accent">
          Em breve
        </span>
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {futuro.map((f) => (
          <div
            key={f.nome}
            className="rounded-xl border border-dashed border-border p-5"
          >
            <p className="font-medium">{f.nome}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {f.descricao}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
