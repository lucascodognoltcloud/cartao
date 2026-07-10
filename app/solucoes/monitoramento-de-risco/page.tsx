import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { WatchHero } from "@/components/sections/solucoes/risco/watch-hero";
import { BlockedTray } from "@/components/sections/solucoes/risco/blocked-tray";
import { AlertFeed } from "@/components/sections/solucoes/risco/alert-feed";

export const metadata: Metadata = {
  title: "Monitoramento de Risco — LTCard",
  description:
    "Monitore continuamente o comportamento transacional para detectar operações fora do padrão e apoiar sua equipe de risco e compliance.",
  alternates: { canonical: "/solucoes/monitoramento-de-risco" },
};

function WatchCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Monitore o risco antes que ele vire prejuízo.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Detecção contínua de comportamento fora do padrão, com alertas
            em tempo real para sua equipe de compliance.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contato" variant="accent" size="lg">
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

export default function MonitoramentoDeRiscoPage() {
  return (
    <>
      <Header dark />
      <main className="flex-1">
        <WatchHero />
        <BlockedTray />
        <AlertFeed />
        <WatchCta />
      </main>
      <Footer />
    </>
  );
}
