import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";

import { LedgerHero } from "@/components/sections/solucoes/registradora/ledger-hero";
import { SealedEntries } from "@/components/sections/solucoes/registradora/sealed-entries";
import { LiensLocks } from "@/components/sections/solucoes/registradora/liens-locks";

export const metadata: Metadata = {
  title: "Registradora de Recebíveis — LTCard",
  description:
    "Opere em conformidade com o Banco Central, integrando-se às registradoras de recebíveis (como a CERC) para registrar, consultar e gerenciar a agenda de recebíveis.",
  alternates: { canonical: "/solucoes/registradora" },
};

function LedgerCta() {
  return (
    <section className="bg-ink py-24 text-white sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Recebíveis registrados, do jeito certo.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Conformidade com o Banco Central e integração nativa com a CERC,
            desde o primeiro registro.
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

export default function RegistradoraPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <LedgerHero />
        <SealedEntries />
        <LiensLocks />
        <LedgerCta />
      </main>
      <Footer />
    </>
  );
}
