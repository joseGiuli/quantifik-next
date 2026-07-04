interface MetricaCardProps {
  nome: string;
  valorExemplo: string;
  descricao: string;
}

export default function MetricaCard({
  nome,
  valorExemplo,
  descricao,
}: MetricaCardProps) {
  return (
    <div className="card-glow card-glow-accent rounded-2xl border border-border bg-background p-6">
      <p className="tnum text-2xl font-semibold text-accent">{valorExemplo}</p>
      <p className="mt-2 font-medium">{nome}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{descricao}</p>
    </div>
  );
}
