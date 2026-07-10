import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion";
import { GsapReveal } from "@/components/gsap-reveal";

const ENTRIES = [
  { ref: "CERC-2026-88213", date: "08/07/2026", status: "Registrado" },
  { ref: "CERC-2026-88214", date: "08/07/2026", status: "Registrado" },
  { ref: "CERC-2026-88215", date: "09/07/2026", status: "Onerado" },
  { ref: "CERC-2026-88216", date: "09/07/2026", status: "Registrado" },
];

export function SealedEntries() {
  return (
    <section className="relative bg-background py-20 sm:py-24 lg:py-28">
      <div className="blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden />
      <Container>
        <FadeIn className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-faint">
            // Registro de recebíveis
          </span>
          <h2 className="text-h2 font-semibold tracking-tight text-ink">
            Cada recebível, um registro{" "}
            <span className="text-muted">selado.</span>
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-4">
          {ENTRIES.map((entry) => (
            <GsapReveal key={entry.ref}>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-6 py-5 sm:px-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-sm font-medium text-ink">
                      {entry.ref}
                    </p>
                    <p className="text-xs text-faint">{entry.date}</p>
                  </div>
                </div>
                <span className="rounded-full border border-line-strong bg-background px-3 py-1 text-xs font-medium uppercase tracking-wide text-ink-soft">
                  {entry.status}
                </span>
              </div>
            </GsapReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
