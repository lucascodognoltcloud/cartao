"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion";

const MAX_DAYS = 30;

/**
 * Progresso de scroll escopado à própria seção (0 quando o topo entra pela
 * base da viewport, 1 quando a base sai pelo topo) — não ligado ao scroll
 * absoluto da página. Move o chip de "recebível" da marca futura até "HOJE"
 * e deriva o contador de dias do mesmo valor, sem timer paralelo.
 */
export function TimelineSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const [days, setDays] = useState(MAX_DAYS);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedRef.current) {
      setDays(0);
      chipRef.current?.style.setProperty("--p", "1");
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const p = Math.min(Math.max((vh - rect.top) / total, 0), 1);
      chipRef.current?.style.setProperty("--p", p.toFixed(4));
      setDays(Math.round((1 - p) * MAX_DAYS));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="bg-background py-20 sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
            // Da venda ao caixa
          </span>
          <h2 className="text-h2 font-semibold tracking-tight text-ink">
            Role a página. Veja o prazo{" "}
            <span className="text-muted">encolher.</span>
          </h2>
        </FadeIn>

        <div ref={trackRef} className="relative mt-16 py-10">
          <div className="relative h-px w-full bg-line-strong">
            <span className="absolute -top-8 left-0 font-mono text-xs uppercase tracking-widest text-faint">
              Venda a prazo
            </span>
            <span className="absolute -top-8 right-0 font-mono text-xs uppercase tracking-widest text-accent">
              Hoje
            </span>
            <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-line-strong" />
            <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent" />

            <div
              ref={chipRef}
              className="absolute top-1/2 left-[calc(var(--p,0)*100%)] flex -translate-x-full -translate-y-1/2 items-center gap-2 rounded-full border border-line bg-background py-2 pl-3 pr-4 shadow-soft transition-[left] duration-100"
              style={{ "--p": 0 } as React.CSSProperties}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="text-sm font-semibold text-ink">
                Recebível antecipado
              </span>
            </div>
          </div>

          <p className="mt-16 text-center">
            <span className="text-5xl font-semibold tabular-nums text-ink sm:text-6xl">
              {days}
            </span>
            <span className="ml-2 text-lg text-muted">
              {days === 1 ? "dia até o caixa" : "dias até o caixa"}
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}
