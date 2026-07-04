import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Ao acessar e utilizar a plataforma Quantifik, o usuário concorda com os presentes Termos de Uso.",
};

export default function TermosDeUsoPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader eyebrow="Legal" title="Termos de Uso" />

      <div className="mt-8 space-y-6 text-base leading-relaxed text-muted">
        <p>
          Ao acessar e utilizar a plataforma Quantifik, o usuário concorda com
          os presentes Termos de Uso.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Uso da plataforma
        </h2>
        <p>
          O usuário compromete-se a utilizar a plataforma de forma lícita e em
          conformidade com a legislação aplicável.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Propriedade intelectual
        </h2>
        <p>
          Todo o conteúdo disponibilizado pela Quantifik, incluindo textos,
          gráficos, metodologias, indicadores, marcas e elementos visuais, é
          protegido pelas leis de propriedade intelectual.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Limitação de responsabilidade
        </h2>
        <p>
          A Quantifik não se responsabiliza por decisões de investimento
          tomadas pelos usuários com base nas informações disponibilizadas na
          plataforma.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Alterações
        </h2>
        <p>
          A Quantifik poderá alterar estes Termos de Uso a qualquer momento,
          sendo recomendada a consulta periódica desta página.
        </p>
      </div>
    </section>
  );
}
