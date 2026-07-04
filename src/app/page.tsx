import Hero from "@/components/sections/Hero";
import ProblemaSolucao from "@/components/sections/ProblemaSolucao";
import Metricas from "@/components/sections/Metricas";
import Ferramentas from "@/components/sections/Ferramentas";
import FerramentasFuturas from "@/components/sections/FerramentasFuturas";
import MetodologiaTeaser from "@/components/sections/MetodologiaTeaser";
import CtaFinal from "@/components/sections/CtaFinal";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemaSolucao />
      <Metricas />
      <Ferramentas />
      <FerramentasFuturas />
      <MetodologiaTeaser />
      <CtaFinal />
    </>
  );
}
