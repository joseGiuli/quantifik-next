import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Quem Somos",
  description:
    "A Quantifik nasceu da convicção de que investir não precisa ser uma atividade baseada em achismos. Transformamos dados em conhecimento com análise quantitativa.",
};

export default function QuemSomosPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="Quem Somos"
        title="Números no lugar de achismos."
      />

      <div className="mt-8 space-y-6 text-base leading-relaxed text-muted">
        <p>
          A Quantifik nasceu da convicção de que investir não precisa ser uma
          atividade baseada em achismos, promessas ou recomendações sem
          fundamento. Nosso objetivo é transformar dados em conhecimento,
          oferecendo análises quantitativas que ajudam investidores a
          identificar oportunidades de forma mais objetiva, consistente e
          alinhada aos seus objetivos financeiros.
        </p>
        <p>
          Utilizamos métodos estatísticos, indicadores de desempenho e modelos
          quantitativos para avaliar investimentos sob diferentes perspectivas.
          Em vez de focar apenas em retornos passados, analisamos também
          métricas de risco, consistência e desempenho, proporcionando uma
          visão mais completa de cada alternativa de investimento.
        </p>
        <p>
          Nossa missão é democratizar o acesso a ferramentas e análises que
          tradicionalmente estavam restritas a profissionais do mercado
          financeiro. Por meio da combinação entre análise de dados,
          estatística e pesquisa financeira, transformamos informações
          complexas em informações acessíveis para investidores de todos os
          níveis de experiência.
        </p>
        <p>
          Acreditamos que decisões fundamentadas em dados têm maior potencial
          de gerar resultados sustentáveis no longo prazo. Por isso, nosso
          compromisso é fornecer informações transparentes, independentes e
          fundamentadas, ajudando investidores a construir patrimônio com mais
          confiança e segurança.
        </p>
      </div>

      <blockquote className="mt-10 border-l-2 border-accent pl-6">
        <p className="text-lg font-medium leading-relaxed">
          Na Quantifik, números não são apenas estatísticas: são instrumentos
          para tomar decisões melhores.
        </p>
      </blockquote>
    </section>
  );
}
