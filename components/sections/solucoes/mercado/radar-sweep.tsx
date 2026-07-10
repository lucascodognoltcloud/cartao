"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Building2, Target, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const NODES = [
  { x: 30, y: 22 },
  { x: 68, y: 15 },
  { x: 78, y: 55 },
  { x: 45, y: 70 },
  { x: 20, y: 60 },
  { x: 58, y: 42 },
];

const INSIGHTS = [
  { icon: Building2, title: "CNAE 4711-3/02 em alta", desc: "Supermercados de vizinhança — potencial de TPV +18% na região Sul." },
  { icon: Target, title: "3 novas oportunidades", desc: "Estabelecimentos elegíveis para aquisição na carteira atual." },
  { icon: TrendingUp, title: "Ponto de atenção", desc: "Queda de 6% no ticket médio — regional Nordeste, últimos 14 dias." },
];

export function RadarSweep() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-ink py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-white/45">
            // Radar de oportunidades
          </span>
          <h2 className="text-h2 font-semibold tracking-tight text-white">
            A IA varre a operação{" "}
            <span className="text-white/50">continuamente.</span>
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full border border-white/10 bg-white/[0.02]">
            <div className="absolute inset-6 rounded-full border border-white/5" aria-hidden />
            <div className="absolute inset-14 rounded-full border border-white/5" aria-hidden />

            {NODES.map((n, i) => (
              <span
                key={i}
                className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                aria-hidden
              />
            ))}

            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  `conic-gradient(from 0deg, transparent 0deg, transparent 300deg, color-mix(in oklab, var(--color-accent) 45%, transparent) 340deg, transparent 360deg)`,
              }}
              animate={reduce ? undefined : { rotate: 360 }}
              transition={
                reduce
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "linear" }
              }
              aria-hidden
            />
          </div>

          <Stagger className="flex flex-col gap-4" gap={0.15}>
            {INSIGHTS.map((insight) => (
              <StaggerItem key={insight.title}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-accent">
                    <insight.icon className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {insight.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">
                      {insight.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
