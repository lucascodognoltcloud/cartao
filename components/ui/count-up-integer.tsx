"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Contador animado para números simples (não-moeda) — sobe de 0 até `to`
 * no load (easeOutCubic), com `prefix`/`suffix` opcionais (%, x, etc).
 * Fork de `CountUp` sem formatação BRL. Usa algarismos tabulares e
 * respeita prefers-reduced-motion (mostra o valor final sem animar).
 */
export function CountUpInteger({
  to,
  durationMs = 1400,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      setValue(to);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setValue(Math.round(to * eased));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [to, durationMs]);

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
