import { Lock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { Pill } from "@/components/ui/pill";
import { FadeIn } from "@/components/motion";

const BENEFITS = [
  "Conformidade com o Banco Central",
  "Acesso a crédito via recebíveis",
  "Gestão de garantias e onerações",
  "Transparência na agenda de recebíveis",
  "Integração com a CERC",
];

export function LiensLocks() {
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
                Travas e onerações sob controle total.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-8">
              <CheckList items={BENEFITS} columns={1} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Pill tone="accent">
                Recebíveis registrados, gerenciados e prontos para crescer.
              </Pill>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint">
                <Lock className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
                Onerações ativas
              </p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-ink-soft">Garantia — contrato #2291</span>
                  <span className="font-mono text-xs text-accent">Ativa</span>
                </li>
                <li className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-ink-soft">Garantia — contrato #2304</span>
                  <span className="font-mono text-xs text-accent">Ativa</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-ink-soft">Garantia — contrato #2318</span>
                  <span className="font-mono text-xs text-faint">Liberada</span>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
