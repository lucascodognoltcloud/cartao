import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { SignalHero } from "@/components/sections/solucoes/mercado/signal-hero";
import { RadarSweep } from "@/components/sections/solucoes/mercado/radar-sweep";
import { InsightCards } from "@/components/sections/solucoes/mercado/insight-cards";

// "The Data Register" (DESIGN.md) — mesmo par de fonte mono de
// /solucoes/dashboards-e-relatorios (registro deliberadamente compartilhado
// entre as duas páginas "de dados"). Carregada localmente, nunca em
// app/layout.tsx.
const dataMono = JetBrains_Mono({
  variable: "--font-data-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inteligência de Mercado e Operação — LTCard",
  description:
    "Use IA para análise de mercado por segmento e análise operacional, identificando oportunidades de expansão e pontos de atenção da sua operação.",
  alternates: { canonical: "/solucoes/inteligencia-de-mercado" },
};

function SignalCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Deixe a IA encontrar a próxima oportunidade.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Análise de mercado e de operação, cruzadas continuamente para
            apontar onde crescer.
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

export default function InteligenciaDeMercadoPage() {
  return (
    <>
      <Header dark />
      <main className={`flex-1 ${dataMono.variable}`}>
        <SignalHero />
        <RadarSweep />
        <InsightCards />
        <SignalCta />
      </main>
      <Footer />
    </>
  );
}
