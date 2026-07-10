import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { MatchHero } from "@/components/sections/solucoes/conciliacao/match-hero";
import { StreamConvergence } from "@/components/sections/solucoes/conciliacao/stream-convergence";
import { DiscrepancyAlerts } from "@/components/sections/solucoes/conciliacao/discrepancy-alerts";

export const metadata: Metadata = {
  title: "Conciliação — LTCard",
  description:
    "Concilie vendas, taxas e repasses com precisão, cruzando informações de captura, arquivos de liquidação (EDI) e extratos bancários em uma única plataforma.",
  alternates: { canonical: "/solucoes/conciliacao" },
};

function MatchCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Pare de conciliar na planilha.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Captura, EDI e extrato bancário cruzados automaticamente, com
            divergências sinalizadas antes de virarem prejuízo.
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

export default function ConciliacaoPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <MatchHero />
        <StreamConvergence />
        <DiscrepancyAlerts />
        <MatchCta />
      </main>
      <Footer />
    </>
  );
}
