import { Bell, Gauge } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn } from "@/components/motion";

const BENEFITS = [
  "Detecção precoce de risco",
  "Apoio ao time de compliance",
  "Alertas em tempo real",
  "Monitoramento contínuo",
  "Mais segurança para a operação",
];

export function AlertFeed() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeIn>
              <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
                // Impacto na operação
              </span>
              <h2 className="text-h2 font-semibold tracking-tight text-ink">
                Risco identificado antes de virar problema.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">
                Risco identificado antes de virar problema.
              </Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <Bell className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Alertas recentes
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
                  <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" strokeWidth={2} aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Variação brusca de TPV
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Estabelecimento #3021 — alta de 340% em 2h.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-line bg-background p-4">
                  <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-faint" strokeWidth={2} aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Perfil transacional revisado
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Estabelecimento #2984 — dentro do padrão esperado.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
