import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

type Tint = "accent" | "risk";

const CLUSTERS: { title: string; tint: Tint; slugs: string[] }[] = [
  {
    title: "Estrutura & Acesso",
    tint: "accent",
    slugs: ["estrutura-white-label", "controle-de-acesso"],
  },
  {
    title: "Operação Financeira",
    tint: "accent",
    slugs: [
      "gestao-comercial",
      "antecipacao-de-recebiveis",
      "conciliacao",
      "registradora",
    ],
  },
  {
    title: "Inteligência & Risco",
    tint: "risk",
    slugs: [
      "dashboards-e-relatorios",
      "inteligencia-de-mercado",
      "monitoramento-de-risco",
    ],
  },
];

const TINT_CLASSES: Record<Tint, { border: string; chipBg: string; chipText: string; arrow: string }> = {
  accent: {
    border: "group-hover:border-l-accent group-focus-visible:border-l-accent",
    chipBg: "group-hover:bg-accent-soft group-focus-visible:bg-accent-soft",
    chipText: "group-hover:text-accent group-focus-visible:text-accent",
    arrow: "group-hover:text-accent group-focus-visible:text-accent",
  },
  risk: {
    border: "group-hover:border-l-amber-400 group-focus-visible:border-l-amber-400",
    chipBg: "group-hover:bg-amber-400/15 group-focus-visible:bg-amber-400/15",
    chipText: "group-hover:text-amber-500 group-focus-visible:text-amber-500",
    arrow: "group-hover:text-amber-500 group-focus-visible:text-amber-500",
  },
};

export function DirectoryList() {
  return (
    <div className="space-y-14">
      {CLUSTERS.map((cluster) => {
        const tint = TINT_CLASSES[cluster.tint];
        const items = cluster.slugs
          .map((slug) => solutions.find((s) => s.slug === slug))
          .filter((s): s is (typeof solutions)[number] => Boolean(s));

        return (
          <FadeIn key={cluster.title}>
            <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
              // {cluster.title}
            </span>
            <Stagger
              className="divide-y divide-line overflow-hidden rounded-2xl border border-line"
              gap={0.06}
            >
              {items.map((s) => {
                const Icon = s.features[0].icon;
                return (
                  <StaggerItem key={s.slug}>
                    <Link
                      href={`/solucoes/${s.slug}`}
                      className={cn(
                        "group flex items-center gap-4 border-l-2 border-l-transparent bg-background px-5 py-5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset sm:px-7",
                        tint.border
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-ink-soft transition-colors duration-300",
                          tint.chipBg,
                          tint.chipText
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-semibold text-ink transition-transform duration-300 group-hover:translate-x-1">
                          {s.navLabel}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-sm text-muted">
                          {s.lead}
                        </p>
                      </div>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:translate-x-0.5",
                          tint.arrow
                        )}
                        aria-hidden
                      />
                    </Link>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </FadeIn>
        );
      })}
    </div>
  );
}
