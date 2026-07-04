import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "A Quantifik respeita a privacidade dos seus usuários e se compromete a proteger seus dados pessoais.",
};

export default function PoliticaPrivacidadePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader eyebrow="Legal" title="Política de Privacidade" />

      <div className="mt-8 space-y-6 text-base leading-relaxed text-muted">
        <p>
          A Quantifik respeita a privacidade dos seus usuários e se compromete
          a proteger seus dados pessoais.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Dados coletados
        </h2>
        <p>
          Podemos coletar informações fornecidas pelo usuário, tais como:
          nome; endereço de e-mail; informações de acesso à plataforma; dados
          de navegação e utilização do site.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Uso das informações
        </h2>
        <p>
          Os dados coletados podem ser utilizados para: melhorar a experiência
          do usuário; disponibilizar funcionalidades da plataforma; enviar
          comunicações relacionadas aos serviços; e garantir a segurança do
          sistema.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Compartilhamento de dados
        </h2>
        <p>
          A Quantifik não comercializa dados pessoais de seus usuários. O
          compartilhamento poderá ocorrer apenas quando exigido por lei ou
          necessário para a prestação dos serviços.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">
          Segurança
        </h2>
        <p>
          Adotamos medidas técnicas e administrativas adequadas para proteger
          os dados contra acessos não autorizados, alterações ou divulgação
          indevida.
        </p>
      </div>
    </section>
  );
}
