import { ArrowRight, HandCoins } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { FadeIn } from "@/components/motion";

export function BridgeHero() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-20 sm:pt-36 lg:pb-28">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent-soft/60 blur-3xl"
        aria-hidden
      />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-xl">
            <FadeIn>
              <span className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <HandCoins className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Antecipação
              </span>
              <h1 className="font-display text-[clamp(2.125rem,4.4vw,4rem)] font-semibold leading-[1.07] tracking-[-0.02em] text-ink">
                Transforme vendas futuras em{" "}
                <span className="text-accent">caixa hoje</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Gerencie a antecipação das vendas de cartão, oferecendo aos
                seus estabelecimentos a possibilidade de adiantar valores a
                receber dentro das regras da sua operação.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contato" variant="primary" size="lg">
                  Solicitar Demonstração
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </Button>
                <Button href="/contato" variant="outline" size="lg">
                  Falar com Especialista
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <MediaPlaceholder
              kind="animation"
              ratio="4/3"
              label="Antecipação / agenda de recebíveis"
              className="shadow-lift"
            />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
