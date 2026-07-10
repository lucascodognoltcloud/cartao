import { Filter, ShieldAlert } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BlockedCounter } from "@/components/ui/blocked-counter";
import { FadeIn } from "@/components/motion";

export function BlockedTray() {
  return (
    <section className="bg-ink py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <FadeIn className="max-w-lg">
            <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-white/45">
              // Filtro em tempo real
            </span>
            <h2 className="text-h2 font-semibold tracking-tight text-white">
              Operações fora do padrão,{" "}
              <span className="text-white/50">detidas na hora.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/60">
              Cada transação passa pelo filtro comportamental antes de
              seguir — o que foge do padrão é isolado imediatamente para
              revisão da sua equipe de compliance.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="relative mx-auto h-64 w-full max-w-xs rounded-2xl border border-white/10 bg-white/[0.02]">
              {/* Filtro */}
              <div className="absolute left-1/2 top-8 flex -translate-x-1/2 flex-col items-center gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/70">
                  <Filter className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">
                  Filtro comportamental
                </span>
              </div>

              {/* Chip caindo — reusa .risk-drop existente em globals.css */}
              <div className="risk-drop absolute left-1/2 top-8 flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-xs font-medium text-amber-300">
                <ShieldAlert className="h-3 w-3" strokeWidth={2.2} aria-hidden />
                Op. suspeita
              </div>

              {/* Bandeja de bloqueados */}
              <div className="absolute inset-x-6 bottom-6 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-4 text-center">
                <p className="text-2xl font-semibold tabular-nums text-amber-300">
                  <BlockedCounter start={126} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-amber-300/70">
                  bloqueados hoje
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
