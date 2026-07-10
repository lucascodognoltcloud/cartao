import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { LeaderboardHero } from "@/components/sections/solucoes/comercial/leaderboard-hero";
import { RankingClimb } from "@/components/sections/solucoes/comercial/ranking-climb";
import { TerritoryGoals } from "@/components/sections/solucoes/comercial/territory-goals";

export const metadata: Metadata = {
  title: "Gestão Comercial — LTCard",
  description:
    "Estruture sua área comercial com gestor, vendedor, consultor, regional e unidade interna, e acompanhe metas e desempenho em tempo real.",
  alternates: { canonical: "/solucoes/gestao-comercial" },
};

function LeaderboardCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Coloque o seu time comercial no placar.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Metas, ranking e performance por região — tudo em tempo real,
            desde o primeiro dia.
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

export default function GestaoComercialPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <LeaderboardHero />
        <RankingClimb />
        <TerritoryGoals />
        <LeaderboardCta />
      </main>
      <Footer />
    </>
  );
}
