/**
 * Gráfico-assinatura do hero: curva de retorno de um fundo bem ranqueado
 * sobreposta à média da categoria — a comparação que a plataforma entrega.
 * SVG estático (sem lib de gráficos na fase institucional).
 */
export default function HeroChart() {
  return (
    <div className="relative rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      {/* Legenda */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-1 pb-4 text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-primary" aria-hidden="true" />
          Fundo nº 1 do ranking
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-muted/50" aria-hidden="true" />
          Média da categoria
        </span>
      </div>

      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label="Gráfico de linhas comparando o retorno acumulado de um fundo bem ranqueado com a média da categoria"
        className="w-full"
      >
        {/* Grade de fundo */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="640" height="400" fill="url(#grid)" />

        {/* Média da categoria */}
        <path
          d="M0 330 L40 322 L80 330 L120 310 L160 320 L200 302 L240 312 L280 296 L320 306 L360 288 L400 298 L440 282 L480 292 L520 276 L560 286 L600 270 L640 274"
          fill="none"
          stroke="var(--muted)"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="chart-line"
        />

        {/* Fundo bem ranqueado */}
        <path
          d="M0 320 L40 300 L80 312 L120 276 L160 288 L200 248 L240 262 L280 224 L320 240 L360 196 L400 210 L440 168 L480 182 L520 140 L560 152 L600 108 L640 96"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="chart-line chart-line-delayed"
        />

        {/* Marcador dourado: posição no ranking Quantifik */}
        <circle cx="600" cy="108" r="6" fill="var(--accent)" />
        <circle
          cx="600"
          cy="108"
          r="11"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
      </svg>

      <p className="px-1 pt-3 text-[11px] text-muted">Dados ilustrativos</p>

      {/* Métricas flutuantes — dourado marca o dado quantitativo */}
      <div className="pointer-events-none absolute left-6 top-16 rounded-lg border border-border bg-background px-3 py-2 shadow-sm sm:left-10 sm:top-20">
        <p className="text-[10px] uppercase tracking-wider text-muted">Sharpe</p>
        <p className="tnum text-sm font-semibold text-accent">1,86</p>
      </div>
      <div className="pointer-events-none absolute bottom-10 right-6 rounded-lg border border-border bg-background px-3 py-2 shadow-sm sm:right-10">
        <p className="text-[10px] uppercase tracking-wider text-muted">
          Ranking Quantifik
        </p>
        <p className="tnum text-sm font-semibold text-accent">nº 1 · FIA</p>
      </div>
    </div>
  );
}
