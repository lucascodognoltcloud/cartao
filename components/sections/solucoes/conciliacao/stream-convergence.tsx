"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion";
import { cn } from "@/lib/utils";

const STREAMS = [
  { label: "Captura", x: 60 },
  { label: "EDI", x: 300 },
  { label: "Banco", x: 540 },
];

const MATCHES = [
  "Venda #48213 — R$ 1.240,00",
  "Venda #48214 — R$ 389,90",
  "Venda #48215 — R$ 2.115,40",
  "Venda #48216 — R$ 76,00",
];

export function StreamConvergence() {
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
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
            // Três fontes, um resultado
          </span>
          <h2 className="text-h2 font-semibold tracking-tight text-ink">
            Captura, EDI e banco — cruzados{" "}
            <span className="text-muted">automaticamente.</span>
          </h2>
        </FadeIn>

        <div ref={ref} className="mt-14 overflow-hidden rounded-2xl border border-line bg-background">
          <svg
            viewBox="0 0 600 160"
            className="h-40 w-full"
            preserveAspectRatio="none"
            aria-hidden
          >
            {STREAMS.map((s) => (
              <g key={s.label}>
                <path
                  d={`M ${s.x} 0 C ${s.x} 90, 300 90, 300 150`}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="flow-dash opacity-70"
                />
                <text
                  x={s.x}
                  y={18}
                  textAnchor="middle"
                  className="font-mono text-[10px] uppercase tracking-widest"
                  fill="var(--color-faint)"
                >
                  {s.label}
                </text>
              </g>
            ))}
            <circle cx={300} cy={150} r={5} fill="var(--color-accent)" />
          </svg>

          <ul className="divide-y divide-line border-t border-line">
            {MATCHES.map((m, i) => (
              <li
                key={m}
                className="flex items-center justify-between gap-4 px-6 py-4 sm:px-8"
              >
                <span className="text-sm text-ink-soft">{m}</span>
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition-transform duration-500 ease-out",
                    revealed ? "scale-100" : "scale-0"
                  )}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
