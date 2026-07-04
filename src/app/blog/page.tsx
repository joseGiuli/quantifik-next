import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Insights</h1>
      <p className="mt-4 text-muted">
        Conteúdo em construção — em breve nesta página.
      </p>
    </section>
  );
}