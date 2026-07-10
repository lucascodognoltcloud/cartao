import { SearchCheck, AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn } from "@/components/motion";

const BENEFITS = [
  "Redução de divergências e perdas financeiras",
  "Auditoria financeira simplificada",
  "Monitoramento de repasses em tempo real",
  "Fechamento contábil mais rápido",
  "Visão consolidada multiadquirente",
];

export function DiscrepancyAlerts() {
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
                Divergências identificadas antes de virarem prejuízo.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">
                Menos divergências, mais previsibilidade no seu fluxo de caixa.
              </Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <SearchCheck className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Detecção de inconsistências
              </p>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-background p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <AlertTriangle className="h-4 w-4" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    MDR divergente detectado
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Venda #48221 — cobrança de 2,3% no repasse vs. 1,99%
                    contratado.
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-3 rounded-xl border border-line bg-background p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <AlertTriangle className="h-4 w-4" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Repasse pendente
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Lote 2026-07-08 — 3 transações sem retorno bancário.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
