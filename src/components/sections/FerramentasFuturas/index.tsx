import SectionHeader from "@/components/layout/SectionHeader";

const roadmap = [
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

export default function FerramentasFuturas() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <SectionHeader
          eyebrow="No roadmap"
          title="E isso é só o começo."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((f) => (
            <div
              key={f.nome}
              className="card-glow card-glow-accent rounded-2xl border border-dashed border-border p-5"
            >
              <span className="rounded-full border border-accent px-2.5 py-0.5 text-xs font-medium text-accent">
                Em breve
              </span>
              <p className="mt-3 font-medium">{f.nome}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {f.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
