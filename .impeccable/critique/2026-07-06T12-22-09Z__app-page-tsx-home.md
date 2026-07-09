---
target: home (app/page.tsx)
total_score: 24
p0_count: 2
p1_count: 2
timestamp: 2026-07-06T12-22-09Z
slug: app-page-tsx-home
---
Method: dual-agent (A: a51e7a8dd908cbb3b · B: a02667436092b2726)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Live-data signals work well (TPV CountUp, `animate-ping` dots, eq-bars), but the pinned Audience scroll section gives no progress cue. |
| 2 | Match Between System and Real World | 3 | Domain language (TPV, EDI, CERC, pré-compliance) fits the stated audience, but no acronym is ever expanded inline. |
| 3 | User Control and Freedom | 3 | No traps found; mobile menu and dropdowns behave. Minor: no escape signal during the pinned scroll section. |
| 4 | Consistency and Standards | 1 | `ai-expansion.tsx` fully breaks the one-accent rule with a bespoke blue palette; border-radius swings from 12px to 44px against a documented 16px ceiling. |
| 5 | Error Prevention | 3 | No forms/destructive actions on this page to break. |
| 6 | Recognition Rather Than Recall | 2 | 9-item "Soluções" mega-dropdown is ungrouped and hover-only; jargon has no inline glossary. |
| 7 | Flexibility and Efficiency of Use | 2 | No skip-to-content link despite a long scroll under a fixed header. |
| 8 | Aesthetic and Minimalist Design | 2 | Real craft exists but is undercut by the blue-palette break, dead commented code, and glass/ghost-card stacking. |
| 9 | Help Recognize/Diagnose/Recover from Errors | 3 | N/A — no error states to evaluate on this page. |
| 10 | Help and Documentation | 2 | Suporte/Blog exist in nav, no contextual help for jargon-heavy sections. |
| **Total** | | **24/40** | **Acceptable band (20–27): significant improvements needed before users are happy.** |

## Anti-Patterns Verdict

**Start here.** Does this look AI-generated? — Yes, with specific, nameable tells.

**LLM assessment (Assessment A):**
- **Glassmorphism + ghost-card, doubled.** `components/sections/hero.tsx:144` (`FloatingCard`) and `components/sections/financial-flow.tsx:172` (literally commented `/* card glass */`) both combine a 1px border + ≥16px-blur shadow + `backdrop-blur-2xl backdrop-saturate-150` — the exact banned combo, on the two most prominent floating-UI moments (first hero impression, flagship product-flow animation).
- **Eyebrow-before-every-section cadence.** `components/ui/eyebrow.tsx` used in 8 of 11 body sections — formalized in DESIGN.md as a system component, but the near-universal cadence is still the "AI grammar" the ban describes.
- **Numbered scaffolding one tier deeper.** `white-label.tsx:78-80` renders giant ghost numerals (01–04) behind 4 unordered cards where order carries no information.
- **Identical card grids, twice.** `reconciliation.tsx` (`BENEFITS`) and `ecosystem.tsx` (`INTEGRATIONS`) both render the same icon-only `FeatureCard` grid with no description, three sections apart.
- **Over-rounded surfaces beyond the system's own ceiling.** DESIGN.md caps cards at `rounded-2xl` (16px); code hits 28–44px in `commercial.tsx`, `compliance.tsx`, `ai-expansion.tsx`, `financial-flow.tsx`, `page.tsx` — squarely in the "codex tell" range named in SKILL.md.
- **Off-brand palette break.** `ai-expansion.tsx` abandons the single-teal-accent rule for a full bespoke blue palette (`#a8d6ec`, `#2e90cc`, `#36a6e0`, `#4cb5e8`, `#1f6ea1`) not present anywhere in `globals.css` tokens — the most visually obvious "different generation pass" tell on the page.
- Not found: gradient text, sketchy SVGs, stripe backgrounds, decorative grid overlays, side-stripe borders.

**Deterministic scan (Assessment B):** `detect.mjs --json` against all 15 home-page source files → **exit code 0, zero findings.** No false positives to flag (nothing was flagged at all).

**Where the two disagree — this is the important part.** The detector's clean pass does **not** mean the page is clean; its rule set catches universal, generic AI-slop patterns (gradient text, stripe backgrounds, sketchy SVGs) but has no visibility into *project-specific* DESIGN.md rules — the single-accent discipline, the 16px radius ceiling, dead commented-out JSX — because those require reading DESIGN.md and the component tree together, which only the design review does. It's also worth flagging upstream that the detector missed the two real, textbook ghost-card/glassmorphism instances Assessment A found by file:line — that combination is explicitly in the detector's own domain and still returned clean, a likely false-negative gap rather than a sign those instances don't matter.

**Visual overlays:** Not available. No browser automation tool (Playwright/Chrome DevTools/etc.) was exposed in this session, so the live-server injection and `[Human]` overlay tab could not run. Both assessments worked from source code only — this is a source-level critique, not a rendered-page critique. Confirm real-browser contrast, spacing, and animation timing before treating minor visual details as settled.

## Overall Impression

The page's best ideas are genuinely good and rare — live operational signals instead of feature claims, thorough reduced-motion coverage, an asymmetric Differentials grid that avoids the identical-card trap. But the execution is inconsistent in exactly the way a compliance-literate B2B buyer would notice: one section (`AiExpansion`) breaks the color system entirely, the page's lead pillar (`WhiteLabel`) ships with no heading, and the last thing a careful visitor touches (footer legal links) is a dead placeholder. The single biggest opportunity: enforce the design system's own named rules (One Signal, Response-Only, 16px radius ceiling) against the code that already exists, rather than writing new sections — most of what's broken is a consistency problem, not a missing-feature problem.

## What's Working

1. **Live operational signals are built, not just claimed.** CountUp TPV ticker, `animate-ping` "tempo real" dots, `.eq-bar` equalizers, and the `.risk-drop` chip animation in `globals.css` are the literal expression of PRODUCT.md's "mostrar, não afirmar" principle in CSS, not copy.
2. **Motion discipline is unusually thorough.** Nearly every custom animation ships its own `prefers-reduced-motion` fallback, and `audience.tsx` independently detects both reduced-motion *and* mobile breakpoint to swap the scroll-jacked flip cards for a static grid — matches the DESIGN.md accessibility commitment in code.
3. **Where the system is followed, it works.** `differentials.tsx`'s asymmetric grid and `compliance.tsx`'s transaction→analysis→decision stepper visualize the actual product mechanic instead of describing it — this is the page at its best.

## Priority Issues

**[P0] `AiExpansion` breaks the site's single-accent rule with a full alternate blue palette**
- **What:** `components/sections/ai-expansion.tsx` hardcodes blues throughout — SVG gradient stops, a `Pill` override bypassing `tone="accent"`, a headline span, a console UI — none present in `globals.css` tokens.
- **Why it matters:** DESIGN.md names this "The One Signal Rule" / "The Registry Split Rule" as hard constraints. This section violates both, and it's the single most jarring inconsistency on the page for a buyer evaluating operational discipline.
- **Fix:** Recolor to existing tokens (teal accent; dark console tied to `--color-ink`/`--color-monolith-soft`, not bespoke hex).
- **Suggested command:** `$impeccable quieter`

**[P0] `WhiteLabel` ships with its heading commented out — the page's lead pillar has no framing copy**
- **What:** `components/sections/white-label.tsx:37-55` (the entire `SectionHeading` block) is dead, commented-out JSX. What renders is a raw `<img>` (not even `next/image`) then a 4-card grid with zero explanatory copy.
- **Why it matters:** "White Label" is pillar #1 named in the Hero. The one section meant to sell it is the least-explained section on the page, landing right after the best-choreographed moment (Audience reveal).
- **Fix:** Restore/rewrite the heading, or redesign the section intentionally — either way, delete dead commented-out production JSX.
- **Suggested command:** `$impeccable polish`

**[P1] Glassmorphism + ghost-card stacking on the two most visible floating-UI moments**
- **What:** `hero.tsx:144` and `financial-flow.tsx:172` both combine a 1px border, ≥16px-blur shadow, and `backdrop-blur-2xl backdrop-saturate-150` on the same element.
- **Why it matters:** This is the "ghost-card" + "glassmorphism as default" ban, doubled, in the first hero impression and the flagship product-flow animation.
- **Fix:** Pick one materiality — solid card with `shadow-soft`, or committed glass with one clean shadow — never both blur+shadow+border together.
- **Suggested command:** `$impeccable polish`

**[P1] Footer legal links are dead placeholders on a compliance-sensitive B2B product**
- **What:** `footer.tsx:73-81` — "Privacidade", "Termos", and "LGPD" all resolve to `href="#"`.
- **Why it matters:** PRODUCT.md's first design principle is "Confiança antes de conversão." This audience is explicitly compliance-literate; LGPD is a real purchase criterion. Dead legal links at the final touchpoint undermine the one thing the site is trying hardest to establish.
- **Fix:** Link real policy pages, or omit until they exist rather than faking them.
- **Suggested command:** `$impeccable harden`

**[P2] Border-radius values routinely exceed the design system's own 16px card ceiling**
- **What:** `commercial.tsx`, `compliance.tsx`, `ai-expansion.tsx`, `financial-flow.tsx`, `page.tsx` all hit 28–44px against DESIGN.md's stated "nunca acima disso" 16px ceiling.
- **Why it matters:** Several sit exactly in the range SKILL.md names as a Codex over-rounding tell, contradicting a rule the project's own design system wrote down.
- **Fix:** Cap large-surface radii at 24–28px max; reserve full-pill for buttons/chips only.
- **Suggested command:** `$impeccable polish`

## Persona Red Flags

**Jordan (confused first-timer)**
- No inline expansion anywhere for TPV, EDI, or CERC — Jordan needs prior domain knowledge to parse Reconciliation or Ecosystem.
- Lands on the unexplained `WhiteLabel` screenshot with no heading.
- The 9-item "Soluções" mega-menu is invisible until hover, with no visible signal it exists.
- If Jordan checks the privacy policy before filling the contact form, the footer sends them nowhere.

**Riley (stress tester)**
- `FinancialFlow`'s entire 9-node feature-callout cascade is tied to `video.currentTime` via hardcoded timestamps — if autoplay is blocked or throttled, every product-capability callout never appears, with no static fallback.
- The `Ecosystem` marquee is explicitly commented "placeholders — troque por logos reais" — an unfinished trust-proof section shipping as if final.
- Resizing across the 1024px breakpoint mid-scroll in `Audience` is a plausible spot for the pinned-track/static-grid modes to disagree (not confirmed live).

**Casey (distracted mobile)**
- Hero `FloatingCard` labels shrink to ~8px on small screens, stacked with glass blur over a busy photo, competing with the headline in the first viewport.
- The primary CTA is only reachable via the hamburger overlay on mobile — two taps instead of a persistent one-tap action, despite a `fixed` header.
- Credit due: `Audience`'s mobile fallback to a static grid correctly protects Casey from the heavy scroll-jacked flip.

**Project-specific — "Marina," Diretora de Operações/Compliance avaliando fornecedores de infraestrutura de pagamento**
- The `Ecosystem` placeholder logos directly contradict the "prova é o dado ao vivo" promise she's here to evaluate.
- The `AiExpansion` off-brand blue section reads as inconsistent execution rigor — the wrong signal for someone deciding whether to bet her operation on this platform.
- The dead `LGPD` footer link is the worst-timed failure for her specifically, since data-governance compliance is a literal purchase criterion.
- The unexplained `WhiteLabel` section means the one capability she came to evaluate first is the least-explained section on the page.

## Minor Observations

- `hero.tsx` — `PILLARS` lists both "White Label" and "Estrutura White Label" as near-duplicate entries in the same list.
- `cta.tsx` — second button uses ad-hoc inline classes instead of the existing `Button` variant system, bypassing its own API.
- `reconciliation.tsx` / `ecosystem.tsx` — both use `FeatureCard` without its `description` prop while other sections pass full descriptions; inconsistent usage of the same component.
- `ai-expansion.tsx` — `text-white/25` on a `#0d1726` background for a "detectado" label is very low-contrast, likely under the 4.5:1 bar DESIGN.md itself sets.
- `ai-expansion.tsx` — hardcodes colors on the `Pill` component instead of using its built-in `tone="accent"` — bypasses the token system at the code level, not just visually.

## Questions to Consider

1. If the rest of the site enforces one teal accent as a hard, named rule, what made an exception feel necessary for `AiExpansion` — and if a compliance-minded buyer notices, do they conclude the platform underneath is equally inconsistent?
2. "Estrutura White Label" is the first pillar named in the Hero — why does it ship with its explanatory copy commented out? Does the page still make the sale without it?
3. The Ecosystem section is the proof that "we integrate with the infrastructure you depend on" — with CERC/registradoras/banks still placeholder text pills, is shipping it now the higher-conversion move versus finishing the integrations first?
