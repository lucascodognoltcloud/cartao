import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const REGIONS = [
  { name: "Sudeste", pct: 96 },
  { name: "Sul", pct: 88 },
  { name: "Norte", pct: 83 },
  { name: "Nordeste", pct: 79 },
  { name: "Centro-Oeste", pct: 71 },
];

const BENEFITS = [
  "Crescimento previsível",
  "Visão por vendedor, equipe e gestor",
  "Metas e ranking em tempo real",
  "Gestão de carteira e TPV",
  "Performance por região",
];

export function TerritoryGoals() {
  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeIn>
              <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
                // Impacto na operação
              </span>
              <h2 className="text-h2 font-semibold tracking-tight text-ink">
                Metas por nível, do vendedor ao gestor.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">
                Vendas convertidas em crescimento mensurável.
              </Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Performance por região
              </p>
              <Stagger className="space-y-5" gap={0.06}>
                {REGIONS.map((r) => (
                  <StaggerItem key={r.name}>
                    <div className="flex items-center gap-4">
                      <span className="w-28 shrink-0 text-sm text-ink-soft">
                        {r.name}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${r.pct}%` }}
                        />
                      </div>
                      <span className="w-10 shrink-0 text-right text-sm font-semibold tabular-nums text-ink">
                        {r.pct}%
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
