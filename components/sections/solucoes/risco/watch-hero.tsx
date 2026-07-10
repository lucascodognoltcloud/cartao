import { ArrowRight, ShieldAlert } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { FadeIn } from "@/components/motion";

export function WatchHero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-20 text-white sm:pt-36 lg:pb-28">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]" aria-hidden />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-xl">
            <FadeIn>
              <span className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/45">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-400" strokeWidth={2} aria-hidden />
                Risco e Compliance
              </span>
              <h1 className="font-display text-[clamp(2.125rem,4.4vw,4rem)] font-semibold leading-[1.07] tracking-[-0.02em] text-white">
                Monitoramento de risco e{" "}
                <span className="text-accent">pré-compliance</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/60">
                Monitore continuamente o comportamento transacional para
                detectar operações fora do padrão e apoiar sua equipe de
                risco e compliance.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contato" variant="accent" size="lg">
                  Solicitar Demonstração
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </Button>
                <Button
                  href="/contato"
                  size="lg"
                  className="border border-white/15 bg-transparent text-white hover:bg-white/5"
                >
                  Falar com Especialista
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <MediaPlaceholder
              kind="animation"
              tone="onDark"
              ratio="4/3"
              label="Monitoramento / alertas de risco"
            />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
