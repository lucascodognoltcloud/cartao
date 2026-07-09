<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Design Context

Full strategic and visual specs live in [`PRODUCT.md`](PRODUCT.md) and
[`DESIGN.md`](DESIGN.md) — read both before designing or touching UI code.

- **Register:** `brand` — LTCard is a marketing/institutional site (design
  IS the product), not app UI.
- **Who it's for:** decision-makers at subadquirentes, fintechs and White
  Label operations evaluating whether to run their payment operation on
  LTCard; the goal of every page is a qualified demo request.
- **Personality:** sóbrio e confiável, enterprise/B2B tone (ref.
  aditum.com.br) — never colorful consumer fintech, generic "AI slop" SaaS,
  or stiff legacy-bank visuals.
- **Visual system ("A Sala de Controle Silenciosa"):** neutral
  graphite/white surfaces, one live accent (`Teal Institucional #0e7361`,
  ≤10% of any screen), live operational data over generic claims, flat
  elevation that only reacts on hover/focus. A separate "Monolith"
  near-black + neon-green register exists only for the institutional hero —
  never mix it with the default accent.
