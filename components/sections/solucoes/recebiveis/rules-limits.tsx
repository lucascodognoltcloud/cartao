import { Percent, SlidersHorizontal, Route, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const BENEFITS = [
  "Liquidez para os estabelecimentos",
  "Nova fonte de receita para a operação",
  "Regras e taxas sob seu controle",
  "Agenda de recebíveis integrada",
  "Rastreabilidade até o repasse",
];

const CONTROLS = [
  { icon: Percent, label: "Taxa de antecipação", value: "1,8% a.m." },
  { icon: SlidersHorizontal, label: "Limite por estabelecimento", value: "R$ 250 mil" },
  { icon: Route, label: "Rastreabilidade", value: "Pedido → repasse" },
  { icon: ShieldCheck, label: "Dentro das regras", value: "100% auditável" },
];

export function RulesLimits() {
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
                Regras e taxas sob o seu controle.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">
                Liquidez para o estabelecimento, receita para a sua operação.
              </Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2" gap={0.06}>
              {CONTROLS.map((c) => (
                <StaggerItem key={c.label}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-background p-6">
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-accent">
                      <c.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                    </span>
                    <p className="text-xs uppercase tracking-wide text-faint">
                      {c.label}
                    </p>
                    <p className="mt-1 text-lg font-semibold tabular-nums text-ink">
                      {c.value}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
