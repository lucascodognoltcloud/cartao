import { ScrollText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn } from "@/components/motion";

const BENEFITS = [
  "Decisões orientadas por dados",
  "Visão operacional e gerencial",
  "Relatórios sob demanda",
  "Auditoria de ponta a ponta",
  "Transparência por operação",
];

const LOG = [
  "09:41:02  relatório 'fechamento_mensal' gerado (PDF)",
  "09:38:47  dashboard 'gerencial' filtrado por unidade_sp",
  "09:35:10  export 'transacoes_2026-07' concluído",
  "09:31:55  alerta de meta disparado — regional Sul",
];

export function AuditLog() {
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
                Da métrica ao relatório, sem esforço manual.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">A operação inteira em uma visão só.</Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-line bg-ink text-white">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <ScrollText className="h-3.5 w-3.5 text-white/40" aria-hidden />
                <span className="font-[family-name:var(--font-data-mono)] text-[11px] text-white/40">
                  activity.log
                </span>
              </div>
              <div className="space-y-2.5 p-5 font-[family-name:var(--font-data-mono)] text-[12.5px] leading-relaxed">
                {LOG.map((line) => (
                  <p key={line} className="text-white/60">
                    <span className="text-white/30">{line.slice(0, 8)}</span>
                    {line.slice(8)}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
