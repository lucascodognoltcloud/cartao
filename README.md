# LTCard — Plataforma de Operações de Pagamento

Landing page de alta performance inspirada em [aditum.com.br](https://www.aditum.com.br/),
para uma plataforma que permite lançar e escalar operações de pagamento
(subadquirente, fintech, White Label).

## Stack

- **Next.js 16** (App Router) + **React 19** — geração estática (SSG)
- **Tailwind CSS v4** — design tokens em [`app/globals.css`](app/globals.css)
- **motion** (Framer Motion) — animações de entrada / scroll-reveal
- **lucide-react** — ícones (SVG)
- **TypeScript**

## Princípios de design

- Paleta **sóbria**, sem cores gritantes nem gradientes coloridos
  (neutros grafite/branco + 1 acento teal discreto)
- **100% responsivo** (mobile, tablet, desktop)
- Performance: fontes via `next/font`, página estática, JS de cliente
  isolado em pequenas "ilhas" (header, hero, wrappers de animação)
- Acessibilidade: respeita `prefers-reduced-motion`, foco visível, HTML semântico

## Rodando

```bash
npm install
npm run dev      # desenvolvimento  → http://localhost:3000
npm run build    # build de produção
npm start        # servir o build
```

## Estrutura

```
app/
  layout.tsx        # fontes, metadata/SEO, <html lang="pt-BR">
  globals.css       # design tokens (cores, tipografia, utilitários)
  page.tsx          # composição de todas as seções
components/
  layout/           # Header (menu mobile), Footer, Logo
  sections/         # uma seção por arquivo (hero, white-label, ...)
  ui/               # primitivos (Button, Section, Pill, CheckList, ...)
  motion.tsx        # FadeIn, Stagger, HoverLift (animações)
lib/utils.ts        # helper cn()
```

## Adicionar fotos, SVGs e animações

Os pontos de mídia já estão prontos como placeholders.
Veja **[ASSETS.md](ASSETS.md)** para o mapa de slots e como substituir.


PRODUCT.md e DESIGN.md foram gerados na raiz do projeto (e um sidecar .impeccable/design.json para o modo live já renderizar os componentes reais).

Resumo:

Register: brand — landing page institucional (LTCard), design É o produto
PRODUCT.md: usuários (decisores de subadquirentes/fintechs/white label), propósito (gerar demos qualificadas), personalidade (sóbrio/confiável, inspirado em aditum.com.br), anti-referências (fintech colorida, "AI slop", banco engessado), WCAG 2.1 AA
DESIGN.md: North Star "A Sala de Controle Silenciosa" — extraído do globals.css e dos componentes reais: paleta (Teal Institucional #0e7361 como único acento + registro secundário "Monolith" near-black/neon só na seção institucional), tipografia (Bricolage Grotesque + Inter), elevação (shadow-soft/shadow-lift, flat em repouso), componentes (Button, Pill, FeatureCard, SpotlightCard, Nav)
Princípios estratégicos que devem guiar os próximos trabalhos: confiança antes de conversão, mostrar dado ao vivo em vez de afirmar, um acento só, motion com propósito, densidade aceitável para público B2B/técnico.

Não fiz (fora do escopo pedido, mas disponível): configurar .impeccable/live/config.json para o modo $impeccable live — é praticamente gratuito rodar depois (App Router → app/layout.tsx, jsx), me avisa se quiser.

Próximos comandos sugeridos:

$impeccable critique home — revisão de UX com pontuação (o projeto nunca foi auditado)
$impeccable audit — checagem técnica de a11y/performance/responsivo
$impeccable live — iterar visualmente em uma seção específica no navegador

