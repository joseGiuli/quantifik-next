import SectionHeader from "@/components/layout/SectionHeader";

const jeitoComum = [
  "Escolher o fundo pelo retorno dos últimos 12 meses",
  "Seguir recomendação de influencer sem fundamento",
  "Ignorar risco, volatilidade e consistência",
  "Confiar em rankings que não explicam o cálculo",
];

const jeitoQuantifik = [
  "Risco, consistência e desempenho avaliados em conjunto",
  "Pontuação objetiva, aplicada igualmente a todos os fundos",
  "Metodologia aberta: você sabe o que está sendo medido",
  "Comparação lado a lado, sem conflito de interesse",
];

function IconX() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0 text-muted"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0 text-primary"
    >
      <polyline points="4 12.5 10 18.5 20 6" />
    </svg>
  );
}

export default function ProblemaSolucao() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeader
          eyebrow="O problema"
          title="Retorno passado não conta a história toda."
          lead="A maioria das decisões de investimento ainda é tomada olhando um único número — e ignorando tudo o que ele esconde."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted">
              O jeito comum
            </p>
            <ul className="mt-6 space-y-4">
              {jeitoComum.map((item) => (
                <li key={item} className="flex gap-3 text-muted">
                  <IconX />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-glow rounded-2xl border border-primary/30 bg-surface p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              O jeito Quantifik
            </p>
            <ul className="mt-6 space-y-4">
              {jeitoQuantifik.map((item) => (
                <li key={item} className="flex gap-3">
                  <IconCheck />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
