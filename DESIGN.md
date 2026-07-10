---
name: LTCard
description: Plataforma de operações de pagamento — subadquirente, fintech e White Label
colors:
  accent: "#0e7361"
  accent-strong: "#0a5749"
  accent-soft: "#eaf3f0"
  background: "#ffffff"
  surface: "#f6f7f9"
  surface-2: "#eef1f4"
  ink: "#0e1726"
  ink-soft: "#26303f"
  muted: "#56606f"
  faint: "#646d7c"
  line: "#e5e8ec"
  line-strong: "#d4d9e0"
  monolith: "#0a0a0a"
  monolith-soft: "#141414"
  canvas-bright: "#fdfdfc"
  accent-neon: "#00ff66"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.125rem, 5.2vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.875rem, 3.2vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.18em"
rounded:
  full: "9999px"
  lg: "16px"
  md: "12px"
spacing:
  gutter: "clamp(1.5rem, 5vw, 5rem)"
  section-y: "clamp(5rem, 8vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
  button-accent-hover:
    backgroundColor: "{colors.accent-strong}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  card-default:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
    padding: "24px"
  pill:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
---

# Design System: LTCard

## 1. Overview

**Creative North Star: "A Sala de Controle Silenciosa" (The Quiet Control Room)**

O sistema fala pouco e mostra muito: uma superfície neutra grafite/branco que
só levanta a voz através de um único acento — o Teal Institucional — e de
sinais operacionais ao vivo (TPV em contagem, feeds de conciliação,
equalizadores de monitoramento, um chip de risco "caindo" no filtro de
compliance). A confiança não é declarada em texto grande; é demonstrada em
dado. Este é um sistema de infraestrutura B2B, não um app de consumo:
densidade de informação é aceitável quando a hierarquia tipográfica e o
espaçamento seguem claros.

O sistema rejeita explicitamente a estética de fintech de consumo (roxo,
gradientes vibrantes, tom lúdico), os clichês de "AI slop" em SaaS genérico
(gradiente em texto, cards idênticos, eyebrows numerados em toda seção,
glassmorphism decorativo) e o visual burocrático de banco tradicional (azul
corporativo pesado, ícones datados). Existe um segundo registro, mais
dramático — o "Monolith", reservado à seção institucional — que empresta
peso e escala ao discurso da marca através de um near-black absoluto e um
único acento neon; ele nunca vaza para o resto do site, onde a disciplina de
"um acento só" permanece a regra.

**Key Characteristics:**
- Neutros grafite/branco como superfície; um único acento teal como sinal
- Dado ao vivo (contadores, feeds, equalizadores) no lugar de alegações genéricas
- Tipografia display com caráter (Bricolage Grotesque) sobre corpo neutro (Inter)
- Sombras suaves e raras, nunca decorativas
- Motion como comunicação de estado, sempre com fallback para reduced-motion
- Um segundo registro "Monolith" (near-black + neon), só na seção institucional

## 2. Colors

Paleta restrita por design: neutros carregam quase toda a superfície, e um
único acento é responsável por toda a "cor" do sistema.

### Primary
- **Teal Institucional** (`#0e7361`): o único acento vivo do sistema. Marca
  CTAs primários de conversão, ícones de destaque, seleção de texto, e o
  traço da Eyebrow. Aparece em ≤10% de qualquer tela — sua raridade é o que
  o torna um sinal, não decoração.
- **Teal Institucional (hover/strong)** (`#0a5749`): estado de hover/active
  do acento; nunca usado como cor de repouso.
- **Teal Institucional (soft)** (`#eaf3f0`): fundo de tintura para chips de
  ícone, pills de destaque e badges "accent" — nunca o acento sólido em
  áreas grandes.

### Tertiary (Monolith — institucional apenas)
- **Monolith Near-Black** (`#0a0a0a`): fundo do hero institucional
  (`MonolithHero`), a única superfície verdadeiramente escura do site.
- **Monolith Soft** (`#141414`): superfície secundária dentro do registro
  Monolith (cards, divisores).
- **Verde-Neon de Sinal** (`#00ff66`): acento exclusivo do registro
  Monolith — CTA principal do hero institucional e glow de spotlight sob
  cursor. Nunca aparece fora dessa seção; misturar com o Teal Institucional
  do resto do site quebraria a regra de um acento por registro.
- **Canvas Bright** (`#fdfdfc`): branco quase puro usado como contraponto
  claro dentro de composições do registro Monolith.

### Signal/Alert (Monitoramento de Risco — apenas chips/badges)
- **Risco Âmbar** (`amber-400`/`amber-500` do Tailwind, ou equivalente):
  acento de alerta usado exclusivamente em chips, badges e no elemento
  `.risk-drop` da página `/solucoes/monitoramento-de-risco`. Não é uma cor
  de marca — é a convenção semântica reconhecida de "risco/atenção",
  isolada do registro padrão. **Nunca em CTAs ou botões**, que continuam
  teal/ink como em qualquer outra página; nunca fora dessa página.

### Neutral
- **Background** (`#ffffff`): fundo padrão de página.
- **Surface** (`#f6f7f9`): fundo de seções alternadas e hover states sutis.
- **Surface 2** (`#eef1f4`): segunda camada de superfície (ex.: shimmer de
  skeleton, hover mais forte).
- **Ink** (`#0e1726`): texto principal e fundo de seções `tone="ink"`
  (footer, blocos de contraste total).
- **Ink Soft** (`#26303f`): texto secundário de maior peso, hover de botão
  primário.
- **Muted** (`#56606f`): corpo de texto secundário (leads, descrições).
- **Faint** (`#646d7c`): texto terciário, placeholders.
- **Line** (`#e5e8ec`): bordas padrão, divisores.
- **Line Strong** (`#d4d9e0`): bordas em estado de hover/destaque.

### Named Rules
**The One Signal Rule.** O Teal Institucional é a única cor viva no
registro padrão do site; se uma tela parece "colorida", o acento está sendo
usado demais. **The Registry Split Rule.** Teal Institucional, Verde-Neon
de Sinal e Risco Âmbar nunca coexistem na mesma composição — cada um
pertence a um registro (padrão / Monolith institucional / Signal-Alert),
nunca a dois ao mesmo tempo. Páginas de solução individuais **não** ganham
cor própria por padrão; qualquer exceção precisa estar documentada aqui
por nome, como o Risco Âmbar acima — nunca um hex solto introduzido ad-hoc
numa seção.

## 3. Typography

**Display Font:** Bricolage Grotesque (com fallback Inter, ui-sans-serif)
**Body Font:** Inter (com fallback ui-sans-serif, system-ui)

**Character:** Um grotesco geométrico com mais caráter (Bricolage) reservado
só para títulos, sobre um corpo neutro e altamente legível (Inter) — contraste
de peso, não de família concorrente.

### Hierarchy
- **Display** (600, `clamp(2.125rem, 5.2vw, 4.5rem)`, line-height 1.07,
  letter-spacing -0.02em): H1 de hero; usa `text-wrap: balance`.
- **Headline** (600, `clamp(1.875rem, 3.2vw, 2.75rem)`, line-height 1.14,
  letter-spacing -0.015em): H2 de seção (`SectionHeading`).
- **Body / Lead** (400, `1rem`–`1.125rem`, line-height 1.6): parágrafos de
  introdução de seção e corpo geral; usa `text-wrap: pretty`. Teto de
  65–75ch por linha.
- **Label** (500, `0.75rem`, letter-spacing 0.18em, uppercase): Eyebrow
  acima de H2 e labels de Pill — sempre acompanhado de um traço de 24px na
  cor do acento (ou branco/60% no registro `onDark`).

### Named Rules
**The Display-Once Rule.** Bricolage Grotesque aparece só em h1/h2; todo o
resto (labels, corpo, UI) fica em Inter — a fonte de caráter nunca vira
fonte de trabalho.

**The Data Register (exceção documentada).** JetBrains Mono, carregada
localmente (via `next/font/google` dentro do arquivo da própria página, não
em `app/layout.tsx`) e aplicada só ao `<main>` de exatamente duas páginas:
`/solucoes/dashboards-e-relatorios` e `/solucoes/inteligencia-de-mercado`.
Reservada só para exibição de números/dados (KPIs, séries, timestamps) —
nunca para título, corpo ou navegação. É uma exceção deliberada e limitada
a essas duas páginas; nenhuma outra página deve carregar uma fonte própria
sem passar por essa mesma decisão documentada aqui.

## 4. Elevation

O sistema é majoritariamente flat; sombra aparece apenas como resposta a
hover/destaque, nunca como decoração de repouso. A exceção é o registro
Monolith, onde a elevação vira glow colorido (verde-neon) em vez de sombra
neutra — o "brilho" ali comunica energia/sinal, não profundidade física.

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgba(14,23,38,.04), 0 8px 24px -12px rgba(14,23,38,.12)`):
  elevação padrão de cards e botões em repouso/hover leve.
- **Lift** (`0 1px 2px rgba(14,23,38,.05), 0 18px 48px -20px rgba(14,23,38,.22)`):
  hover de botões primários e cards em destaque (`HoverLift`).
- **Monolith Glow** (`0 0 20px rgba(0,255,102,.3)`): exclusivo do CTA
  principal do hero institucional; substitui sombra neutra por brilho de
  acento.

### Named Rules
**The Response-Only Rule.** Nenhuma superfície carrega sombra em repouso por
padrão; sombra é sempre uma resposta a estado (hover, foco, destaque ativo).

## 5. Components

Sensação geral pretendida: **confiante e comedido** — superfícies calmas,
sem excesso de sombra ou cor; a confiança vem da precisão dos detalhes, não
do volume visual.

### Buttons
- **Shape:** pill (`border-radius: 9999px`), nunca cantos retos ou levemente
  arredondados.
- **Primary:** fundo `ink` (`#0e1726`), texto branco, `shadow-soft` em
  repouso → `shadow-lift` no hover, fundo muda para `ink-soft`.
- **Accent:** fundo `accent` (`#0e7361`) → `accent-strong` no hover; reservado
  para o CTA de maior prioridade de conversão de cada tela.
- **Outline:** fundo `background`, borda `line-strong`, hover troca borda
  para `ink` e fundo para `surface`.
- **Ghost:** sem fundo/borda; hover aplica `surface`.
- **onDark:** fundo branco sólido sobre seções escuras (`tone="ink"`).
- **Focus:** anel de foco 2px na cor do acento com offset de 2px em todas
  as variantes — nunca omitido.

### Chips / Pills
- **Style:** pill com borda 1px; tom `default` usa `line`/`background`, tom
  `accent` usa `accent-soft`/`accent/20`, tom `onDark` usa branco a 6-15% de
  opacidade.
- **Eyebrow:** label uppercase + traço de 24px na cor do acento (ou
  branco/30% em `onDark`); sempre antecede um H2, nunca decorativo isolado.

### Cards / Containers
- **Corner Style:** `rounded-2xl` (16px) para cards de conteúdo
  (`FeatureCard`, cards de login); `rounded-xl` (12px) para chips de ícone
  internos.
- **Background:** `background` com borda `line`; hover troca borda para
  `line-strong` e fundo para `surface`, com `shadow-soft` sutil.
- **Shadow Strategy:** ver Elevation — flat em repouso, `shadow-soft` só no
  hover.
- **Spotlight (signature):** `SpotlightCard` acende um glow radial na cor do
  acento (`rgba(14,115,97,.16)`) seguindo o cursor via CSS vars `--mx`/`--my`
  atualizadas sem re-render — usado nos cards mais importantes da página.
- **Internal Padding:** 24px (`p-6`) como padrão.

### Inputs / Fields
- **Style:** borda `line`, fundo `background`, `rounded-xl` (12px).
- **Focus:** borda muda para `accent`, anel de foco `accent/20`.
- **Placeholder:** cor `faint` — deve manter 4.5:1 de contraste, não usar o
  cinza mais claro disponível "por elegância".

### Navigation
- **Style:** header fixo (`fixed inset-x-0 top-0`); transparente no topo,
  ganha `background/80` + `backdrop-blur-xl` + borda inferior `line` ao
  rolar (`scrolled` state).
- **Items:** pill de texto (`rounded-full px-3 py-2`), cor `muted` por
  padrão → `ink` quando ativo ou hover, fundo `surface` no hover.
- **Mobile:** menu overlay full-screen, trava o scroll do body enquanto
  aberto (`Menu`/`X` do lucide-react).

### Monolith Hero (signature, institucional apenas)
Tratamento dramático reservado à seção institucional: fundo `#0a0a0a`,
H1 em Bricolage Grotesque com `clamp(2.25rem, 8vw, 7rem)` e letter-spacing
-0.04em, CTA em Verde-Neon de Sinal com `Monolith Glow`, labels em fonte
mono uppercase tracking widest. Só existe nesta seção — não é o vocabulário
padrão do site.

## 6. Do's and Don'ts

### Do:
- **Do** manter o Teal Institucional (`#0e7361`) como único acento do
  registro padrão, usado em ≤10% de qualquer tela.
- **Do** usar pill (`rounded-full`) em todo botão e chip; `rounded-2xl`
  (16px) em cards, nunca acima disso.
- **Do** mostrar dado ao vivo (contadores, feeds, equalizadores) em vez de
  apenas declarar recursos em texto.
- **Do** manter sombra como resposta a hover/foco, nunca em repouso
  (`shadow-soft` → `shadow-lift`).
- **Do** fornecer alternativa `prefers-reduced-motion` (crossfade ou estado
  instantâneo) para toda animação, sem exceção.
- **Do** manter Verde-Neon de Sinal e o tratamento Monolith isolados na
  seção institucional — nunca misturar com o Teal Institucional do resto do
  site.

### Don't:
- **Don't** usar paleta de fintech de consumo (roxo, gradientes vibrantes,
  tom lúdico) — a LTCard vende infraestrutura B2B, não um app de carteira.
- **Don't** usar clichês de "AI slop": gradiente em texto (`background-clip:
  text` com gradiente), cards idênticos repetidos, eyebrows numerados
  (01/02/03) em toda seção, glassmorphism decorativo.
- **Don't** usar visual de banco tradicional engessado: azul corporativo
  pesado, ícones datados, tom burocrático sem energia técnica.
- **Don't** usar `border-left`/`border-right` colorido como stripe decorativo
  em cards ou alertas.
- **Don't** deixar texto `muted`/`faint` abaixo de 4.5:1 de contraste contra
  `background`/`surface` — nunca sacrificar legibilidade "por elegância".
- **Don't** aplicar sombra e borda decorativa ao mesmo tempo em um elemento
  parado; escolha uma resposta de estado, não as duas como decoração.
