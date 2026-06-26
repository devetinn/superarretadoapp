# Decisão de Stack — Super Arretado Atacarejo

> Decisão tomada por @dev (Dex) a pedido do usuário ("decida por mim").
> Status: Proposta (sujeita a validação @architect/@po).

## Decisão: React + Vite (JavaScript)

| Item | Escolha |
|---|---|
| Framework UI | React 18 |
| Build/Dev server | Vite |
| Linguagem | JavaScript (JSX) — sem TypeScript nesta fase para reduzir atrito |
| Estilo | CSS Modules / CSS puro (sem framework pesado) |
| Estado | React state/context (carrinho) — sem Redux |
| Dados | `src/data/catalogo.js` derivado de `docs/reference/catalogo-produtos.md` |
| Backend | Nenhum nesta fase (catálogo estático, demo) |
| Persistência | `localStorage` para o carrinho |

## Justificativa

1. **Reuso de componentes** — 28 produtos em 9 categorias viram um único `ProductCard`
   reutilizado; filtro por categoria e grid se beneficiam de componentização.
2. **Estado de carrinho** — adicionar/remover/quantidade é naturalmente mais limpo em
   React do que manipulação manual de DOM em JS puro.
3. **Demo rápida** — `npm run dev` sobe com HMR; build estático (`npm run build`) gera
   pasta `dist/` que abre em qualquer hospedagem ou localmente.
4. **Evolução** — caminho claro para adicionar backend/checkout depois sem reescrever.

## Trade-offs aceitos

- **Requer Node.js 18+ e npm** instalados no Windows (não abre por duplo-clique como
  HTML puro). Se a prioridade for "abrir sem instalar nada", o fallback é HTML+CSS+JS
  vanilla — registrar como decisão alternativa caso o usuário prefira.
- **Sem TypeScript** nesta fase: menos segurança de tipos, mais velocidade de demo.

## Alternativas consideradas

| Opção | Por que não (nesta fase) |
|---|---|
| HTML + CSS + JS puro | Carrinho/filtro ficam verbosos; pouco reuso. Bom só se exigir zero-build. |
| Next.js | SSR/rotas desnecessários para vitrine estática de demo; mais setup. |
