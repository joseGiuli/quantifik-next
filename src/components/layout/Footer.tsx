import Link from "next/link";

const institucional = [
  { href: "/metodologia", label: "Metodologia" },
  { href: "/ferramentas", label: "Ferramentas" },
  { href: "/blog", label: "Insights" },
  { href: "/quem-somos", label: "Quem Somos" },
];

const legal = [
  { href: "/faq", label: "FAQ" },
  { href: "/aviso-legal", label: "Aviso Legal" },
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
  { href: "/contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="max-w-xs">
            <p className="font-display text-lg font-semibold tracking-tight">
              Quanti<span className="text-primary">fik</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Análise quantitativa de fundos de investimento. Números no lugar
              de achismos.
            </p>
          </div>

          <nav aria-label="Institucional">
            <p className="text-sm font-semibold">Plataforma</p>
            <ul className="mt-3 space-y-2">
              {institucional.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <p className="text-sm font-semibold">Legal</p>
            <ul className="mt-3 space-y-2">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted">
            As informações disponibilizadas pela Quantifik possuem caráter
            exclusivamente informativo e educacional e não constituem
            recomendação de compra, venda ou manutenção de qualquer ativo
            financeiro. Rentabilidade passada não é garantia de resultados
            futuros.
          </p>
          <p className="mt-4 text-xs text-muted">
            © {new Date().getFullYear()} Quantifik. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
