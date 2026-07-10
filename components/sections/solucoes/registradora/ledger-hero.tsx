import { ArrowRight, Database } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { FadeIn } from "@/components/motion";

export function LedgerHero() {
  return (
    <section className="relative overflow-hidden bg-surface pt-32 pb-20 sm:pt-36 lg:pb-28">
      <div className="blueprint-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_25%,transparent_75%)]" aria-hidden />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-xl">
            <FadeIn>
              <span className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <Database className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Recebíveis
              </span>
              <h1 className="font-display text-[clamp(2.125rem,4.4vw,4rem)] font-semibold leading-[1.07] tracking-[-0.02em] text-ink">
                Registro e gestão de{" "}
                <span className="text-accent">recebíveis de cartão</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Opere em conformidade com a regulação do Banco Central,
                integrando-se às registradoras de recebíveis (como a CERC)
                para registrar, consultar e gerenciar a agenda de
                recebíveis.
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
              kind="svg"
              ratio="4/3"
              label="Agenda de recebíveis / registradoras"
              className="shadow-lift"
            />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
