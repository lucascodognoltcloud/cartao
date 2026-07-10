import { Lightbulb } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn } from "@/components/motion";

const BENEFITS = [
  "Expansão orientada por dados",
  "Identificação de oportunidades",
  "Pontos de atenção da operação",
  "Priorização de aquisição",
  "Crescimento de TPV",
];

export function InsightCards() {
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
                Dados de mercado e operação viram estratégia.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">
                Dados de mercado e operação viram estratégia.
              </Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <Lightbulb className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Insight acionável
              </p>
              <p className="text-sm leading-relaxed text-ink-soft">
                “Estabelecimentos do segmento <strong>CNAE 5611-2/01</strong>{" "}
                na regional Sudeste apresentam potencial de TPV 23% acima da
                média da carteira — priorize aquisição nesse segmento nas
                próximas 2 semanas.”
              </p>
              <p className="mt-4 font-mono text-xs text-faint">
                gerado automaticamente · modelo de expansão comercial
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
