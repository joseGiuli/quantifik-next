import Link from "next/link";
import SectionHeader from "@/components/layout/SectionHeader";

function GlyphBusca() {
  return (
    <svg viewBox="0 0 80 48" aria-hidden="true" className="h-12 w-20">
      <path
        d="M4 38 L16 30 L28 34 L40 22 L52 26"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="58"
        cy="18"
        r="9"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="2.5"
      />
      <line
        x1="65"
        y1="25"
        x2="74"
        y2="34"
        stroke="var(--muted)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GlyphRanking() {
  return (
    <svg viewBox="0 0 80 48" aria-hidden="true" className="h-12 w-20">
      <rect x="4" y="8" width="44" height="7" rx="3.5" fill="var(--accent)" />
      <rect x="4" y="21" width="34" height="7" rx="3.5" fill="var(--primary)" opacity="0.7" />
      <rect x="4" y="34" width="24" height="7" rx="3.5" fill="var(--muted)" opacity="0.5" />
      <text
        x="56"
        y="15"
        fill="var(--accent)"
        fontSize="11"
        fontWeight="600"
        fontFamily="inherit"
      >
        nº 1
      </text>
    </svg>
  );
}

function GlyphComparador() {
  return (
    <svg viewBox="0 0 80 48" aria-hidden="true" className="h-12 w-20">
      <path
        d="M4 40 L20 32 L36 36 L52 20 L76 12"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 42 L20 40 L36 42 L52 34 L76 32"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
    </svg>
  );
}

const ferramentas = [
  {
    nome: "Busca de fundos",
    descricao:
      "Pesquise cada FIA e veja Sharpe, Sortino, Beta, volatilidade, drawdown e a posição no ranking Quantifik.",
    glyph: <GlyphBusca />,
  },
  {
    nome: "Ranking Quantifik",
    descricao:
      "Fundos ordenados por uma pontuação que combina risco, consistência e desempenho — não só retorno passado.",
    glyph: <GlyphRanking />,
  },
  {
    nome: "Comparador de ativos",
    descricao:
      "Dois ou mais fundos no mesmo gráfico: retornos sobrepostos, drawdown e métricas lado a lado.",
    glyph: <GlyphComparador />,
  },
];

export default function Ferramentas() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeader
          eyebrow="No lançamento do beta"
          title="Três ferramentas, um objetivo: decidir com dados."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ferramentas.map((f) => (
            <div
              key={f.nome}
              className="card-glow rounded-2xl border border-border bg-surface p-6"
            >
              {f.glyph}
              <p className="mt-4 font-medium">{f.nome}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {f.descricao}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/ferramentas"
          className="mt-8 inline-block text-sm font-medium text-primary hover:underline"
        >
          Conhecer todas as ferramentas →
        </Link>
      </div>
    </section>
  );
}
