import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Quantifik: sugestões, dúvidas e oportunidades de parceria.",
};

export default function ContatoPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="Contato"
        title="Fale com a gente."
        lead="Estamos sempre abertos a sugestões, dúvidas e oportunidades de parceria."
      />

      {/* Formulário desenhado, mas desativado: falta definir o e-mail oficial
          e o serviço de envio (ver pendências no PLANO-DO-SITE.md) */}
      <form className="mt-10 space-y-5" aria-label="Formulário de contato">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium">
              Nome
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              disabled
              placeholder="Seu nome"
              className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm placeholder:text-muted/60 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              E-mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              disabled
              placeholder="voce@exemplo.com"
              className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm placeholder:text-muted/60 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>
        <div>
          <label htmlFor="mensagem" className="block text-sm font-medium">
            Mensagem
          </label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows={5}
            disabled
            placeholder="Como podemos ajudar?"
            className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm placeholder:text-muted/60 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>
        <button
          type="button"
          disabled
          className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          Enviar mensagem
        </button>
        <p className="text-sm text-muted">
          O formulário estará disponível em breve, junto com o nosso e-mail
          oficial de contato.
        </p>
      </form>
    </section>
  );
}
