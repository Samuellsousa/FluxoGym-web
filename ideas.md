# GymManager — Propostas de Design

## Contexto
Sistema de gestão de academia (SaaS multitenant) com painel administrativo, site público e módulos de alunos, financeiro, turmas e controle de acesso.

---

<response>
<probability>0.08</probability>
<idea>

## Opção A: "Industrial Precision" — Brutalismo Funcional

**Design Movement:** Brutalismo Digital com influências de interfaces industriais (Figma, Linear, Vercel)

**Core Principles:**
1. Contraste máximo: preto profundo, branco puro e um único acento laranja-elétrico
2. Tipografia pesada como elemento estrutural — títulos em peso 900, corpo em 400
3. Bordas explícitas e sombras duras (box-shadow sem blur) em vez de cards arredondados
4. Densidade de informação alta com hierarquia clara por tamanho e peso

**Color Philosophy:**
- Background: `#0A0A0A` (quase preto)
- Surface: `#141414`
- Accent: `#FF5500` (laranja-elétrico — energia, força, academia)
- Text: `#F0F0F0` / `#888888`
- Danger: `#FF2D2D`
- Success: `#00FF88`

**Layout Paradigm:**
- Sidebar fixa de 240px com ícones grandes e labels em caixa alta
- Conteúdo principal em grid assimétrico (70/30 ou 60/40)
- Tabelas com linhas densas, sem padding excessivo
- Cabeçalhos de seção com linha horizontal espessa como separador

**Signature Elements:**
1. Borda esquerda colorida (4px solid accent) em cards de status crítico
2. Badges de status com fundo sólido e texto em caixa alta (ATIVO, BLOQUEADO)
3. Gráficos com estética de terminal (barras sólidas, sem gradiente)

**Interaction Philosophy:**
- Hover: inversão de cor (bg accent, text black)
- Transições rápidas (100ms) — sem animações longas
- Feedback imediato e explícito (toasts com bordas coloridas)

**Animation:**
- Entrada de páginas: slide-left 150ms ease-out
- Modais: scale de 0.95 para 1 em 120ms
- Sem animações decorativas — apenas funcionais

**Typography System:**
- Display: `Space Grotesk` 900 (títulos, métricas grandes)
- Body: `IBM Plex Mono` 400 (tabelas, dados)
- UI: `Space Grotesk` 500 (labels, botões)

</idea>
</response>

---

<response>
<probability>0.07</probability>
<idea>

## Opção B: "Clean Authority" — Minimalismo Corporativo Premium

**Design Movement:** Swiss Design / Minimalismo Funcional (inspirado em Stripe, Notion, Linear light)

**Core Principles:**
1. Espaço em branco generoso como elemento de design principal
2. Hierarquia tipográfica rigorosa — 5 níveis distintos de tamanho/peso
3. Cor como sinal semântico — apenas para estados e ações, não decoração
4. Consistência absoluta: espaçamento em múltiplos de 8px

**Color Philosophy:**
- Background: `#FAFAFA`
- Surface: `#FFFFFF`
- Primary: `#1A1A2E` (azul-marinho escuro — autoridade, confiança)
- Accent: `#2563EB` (azul elétrico — ações, links)
- Muted: `#6B7280`
- Border: `#E5E7EB`

**Layout Paradigm:**
- Sidebar colapsável com navegação hierárquica
- Conteúdo em coluna única com max-width de 1200px
- Cards com sombra suave (0 1px 3px rgba(0,0,0,0.1))
- Formulários em duas colunas com labels acima dos campos

**Signature Elements:**
1. Avatar/iniciais coloridas por hash do nome (identidade visual por aluno)
2. Status pills com cores semânticas e ícone pequeno
3. Breadcrumbs em todas as páginas internas

**Interaction Philosophy:**
- Hover: elevação de sombra (shadow-md)
- Focus: ring azul de 2px
- Loading: skeleton screens em vez de spinners

**Animation:**
- Fade-in de 200ms para conteúdo de página
- Accordion suave de 300ms
- Sem animações de entrada agressivas

**Typography System:**
- Display: `Plus Jakarta Sans` 700/800
- Body: `Plus Jakarta Sans` 400/500
- Mono: `JetBrains Mono` (para IDs, CPFs, valores)

</idea>
</response>

---

<response>
<probability>0.06</probability>
<idea>

## Opção C: "Kinetic Energy" — Dashboard Esportivo Moderno

**Design Movement:** Sports Tech UI / Neomorfismo Escuro (inspirado em Nike Training, Garmin Connect, Whoop)

**Core Principles:**
1. Dark mode como padrão — energia e foco visual
2. Gradientes sutis de cor para indicar vitalidade e progresso
3. Métricas em destaque absoluto — números grandes, contexto pequeno
4. Assimetria intencional — layouts que "respiram" de forma dinâmica

**Color Philosophy:**
- Background: `#0F1117`
- Surface: `#1A1D27`
- Primary Gradient: `#6366F1` → `#8B5CF6` (índigo para violeta — tecnologia esportiva)
- Accent: `#10B981` (verde-esmeralda — saúde, progresso)
- Warning: `#F59E0B`
- Text: `#E2E8F0` / `#94A3B8`

**Layout Paradigm:**
- Sidebar escura com ícones com glow no estado ativo
- Dashboard com grid de métricas em destaque (KPI cards grandes)
- Gráficos com gradiente de área e linhas suaves
- Seções com separação por variação de luminosidade do background

**Signature Elements:**
1. Progress rings animados para metas (frequência, adimplência)
2. Spark lines inline nas tabelas de alunos
3. Badges com gradiente e brilho sutil (glassmorphism leve)

**Interaction Philosophy:**
- Hover: glow colorido no elemento (box-shadow com cor do accent)
- Transições médias (200-300ms) com easing suave
- Micro-animações em números (count-up ao carregar)

**Animation:**
- Entrada de dashboard: stagger de cards (50ms entre cada)
- Gráficos: draw animation de 600ms
- Sidebar: slide suave de 250ms

**Typography System:**
- Display: `Outfit` 800/900 (métricas, títulos)
- Body: `Outfit` 400/500
- Tabular: `Outfit` com font-variant-numeric: tabular-nums

</idea>
</response>
