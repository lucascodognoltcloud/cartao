import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { BridgeHero } from "@/components/sections/solucoes/recebiveis/bridge-hero";
import { TimelineSlider } from "@/components/sections/solucoes/recebiveis/timeline-slider";
import { RulesLimits } from "@/components/sections/solucoes/recebiveis/rules-limits";

export const metadata: Metadata = {
  title: "Antecipação de Recebíveis — LTCard",
  description:
    "Gerencie a antecipação das vendas de cartão e ofereça liquidez aos seus estabelecimentos, com regras, taxas e limites sob o controle da sua operação.",
  alternates: { canonical: "/solucoes/antecipacao-de-recebiveis" },
};

function BridgeCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ofereça liquidez sem esperar o prazo.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Antecipação de recebíveis com regras, taxas e limites definidos
            por você, do pedido ao repasse.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contato" variant="onDark" size="lg">
              Solicitar Demonstração
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </Button>
            <Button
              href="/contato"
              size="lg"
              className="border border-white/20 bg-transparent text-white hover:bg-white/10"
            >
              Falar com Especialista
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

export default function AntecipacaoDeRecebiveisPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <BridgeHero />
        <TimelineSlider />
        <RulesLimits />
        <BridgeCta />
      </main>
      <Footer />
    </>
  );
}
