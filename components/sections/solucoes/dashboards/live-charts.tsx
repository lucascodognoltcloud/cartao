"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { CountUpInteger } from "@/components/ui/count-up-integer";
import { FadeIn } from "@/components/motion";
import { cn } from "@/lib/utils";

const BARS = [42, 68, 55, 81, 64, 90, 73];
const KPIS = [
  { label: "TPV hoje", value: 847, suffix: "k" },
  { label: "Taxa de aprovação", value: 96, suffix: "%" },
  { label: "Transações/min", value: 312, suffix: "" },
];

export function LiveCharts() {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-ink py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-white/45">
            // Painel ao vivo
          </span>
          <h2 className="text-h2 font-semibold tracking-tight text-white">
            Indicadores que se atualizam{" "}
            <span className="text-white/50">sozinhos.</span>
          </h2>
        </FadeIn>

        <div
          ref={ref}
          className="mt-14 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]"
        >
          {/* Bar chart */}
          <div className="flex h-48 items-end gap-3">
            {BARS.map((h, i) => (
              <div
                key={i}
                className="flex flex-1 flex-col items-center justify-end"
              >
                <div className="relative h-full w-full overflow-hidden rounded-t-md bg-white/[0.06]">
                  <div
                    className="absolute inset-x-0 bottom-0 bg-accent transition-[height] duration-700 ease-out"
                    style={{
                      height: revealed ? `${h}%` : "0%",
                      transitionDelay: `${i * 70}ms`,
                    }}
                  />
                </div>
                <span
                  className="mt-2 font-[family-name:var(--font-data-mono)] text-[10px] text-white/35"
                >
                  {String(9 + i).padStart(2, "0")}h
                </span>
              </div>
            ))}
          </div>

          {/* KPIs */}
          <div className="flex flex-col justify-center gap-6 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {KPIS.map((kpi, i) => (
              <div key={kpi.label} className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-white/40">
                    {kpi.label}
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-[family-name:var(--font-data-mono)] text-2xl font-medium tabular-nums text-white"
                    )}
                  >
                    {revealed ? (
                      <CountUpInteger to={kpi.value} suffix={kpi.suffix} durationMs={1200} />
                    ) : (
                      `0${kpi.suffix}`
                    )}
                  </p>
                </div>
                <span className="flex h-5 items-end gap-[3px]" aria-hidden>
                  {[0, 1, 2, 3].map((b) => (
                    <span
                      key={b}
                      className="eq-bar w-[3px] rounded-full bg-accent/70"
                      style={{ animationDelay: `${(i * 4 + b) * 0.12}s` }}
                    />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
