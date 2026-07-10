"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CountUpInteger } from "@/components/ui/count-up-integer";
import { FadeIn } from "@/components/motion";
import { cn } from "@/lib/utils";

type Rep = { id: string; name: string; territory: string; goalPct: number };

/** Ordem inicial (embaralhada) — some para a ordem final por meta ao entrar em vista. */
const INITIAL: Rep[] = [
  { id: "b", name: "Camila R.", territory: "Sul", goalPct: 88 },
  { id: "d", name: "Rafael M.", territory: "Nordeste", goalPct: 79 },
  { id: "a", name: "Bruno T.", territory: "Sudeste", goalPct: 96 },
  { id: "e", name: "Juliana K.", territory: "Centro-Oeste", goalPct: 71 },
  { id: "c", name: "Diego S.", territory: "Norte", goalPct: 83 },
];

const SORTED = [...INITIAL].sort((a, b) => b.goalPct - a.goalPct);

export function RankingClimb() {
  const reduce = useReducedMotion();
  const [rows, setRows] = useState<Rep[]>(reduce ? SORTED : INITIAL);
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed) {
          setRevealed(true);
          setRows(SORTED);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, revealed]);

  return (
    <section className="bg-background py-20 sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
            // Ranking comercial
          </span>
          <h2 className="text-h2 font-semibold tracking-tight text-ink">
            Performance que sobe no placar,{" "}
            <span className="text-muted">em tempo real.</span>
          </h2>
        </FadeIn>

        <div
          ref={ref}
          className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface p-2 sm:p-3"
        >
          {rows.map((rep, i) => (
            <motion.div
              key={rep.id}
              layout
              transition={{
                duration: reduce ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "flex items-center gap-4 rounded-xl bg-background p-4 sm:p-5",
                i !== rows.length - 1 && "mb-2"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums",
                  i === 0
                    ? "bg-accent text-white"
                    : "bg-surface-2 text-ink-soft"
                )}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">
                  {rep.name}
                </p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <MapPin className="h-3 w-3" strokeWidth={2} aria-hidden />
                  {rep.territory}
                </p>
              </div>
              <div className="w-28 shrink-0 sm:w-40">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out"
                    style={{ width: revealed || reduce ? `${rep.goalPct}%` : "0%" }}
                  />
                </div>
              </div>
              <span className="w-14 shrink-0 text-right text-sm font-semibold tabular-nums text-ink">
                <CountUpInteger to={rep.goalPct} suffix="%" durationMs={1200} />
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
