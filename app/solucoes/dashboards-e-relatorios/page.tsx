import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { ConsoleHero } from "@/components/sections/solucoes/dashboards/console-hero";
import { LiveCharts } from "@/components/sections/solucoes/dashboards/live-charts";
import { AuditLog } from "@/components/sections/solucoes/dashboards/audit-log";

// "The Data Register" (DESIGN.md) — mono webfont reservado para numerais/dados
// nesta página e em /solucoes/inteligencia-de-mercado. Carregada localmente,
// nunca em app/layout.tsx.
const dataMono = JetBrains_Mono({
  variable: "--font-data-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dashboards e Relatórios — LTCard",
  description:
    "Acompanhe a operação com dashboards operacionais e gerenciais, relatórios detalhados e auditoria completa de ponta a ponta.",
  alternates: { canonical: "/solucoes/dashboards-e-relatorios" },
};

function ConsoleCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Veja a operação em tempo real.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Dashboards operacionais e gerenciais, relatórios sob demanda e
            auditoria de ponta a ponta.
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

export default function DashboardsERelatoriosPage() {
  return (
    <>
      <Header dark />
      <main className={`flex-1 ${dataMono.variable}`}>
        <ConsoleHero />
        <LiveCharts />
        <AuditLog />
        <ConsoleCta />
      </main>
      <Footer />
    </>
  );
}
