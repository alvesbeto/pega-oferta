---
type: Spec
title: "Painel — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar menu, tema, visão geral ou vitrine. Regra de negócio fica na spec do módulo dono."
tags: [spec, painel]
---

# Spec: Painel — V1

## Objetivo

O operador vê o estado do motor (fontes, WhatsApp, fila, VIP, monitores) e chega em cada módulo pelo menu. A vitrine é a cara pública das ofertas.

## Invariantes

- Casca em `src/app/(painel)/layout.tsx` e `src/components/layout/`. Tema claro/escuro em `tema.tsx`, classe no documento, sem cor de marca cravada no componente se o token CSS já existe (`--sec-*`, `--tinta`).
- Menu recolhido persiste em `localStorage` `pega-oferta:menu`. Atalho Ctrl/Cmd+B.
- Pedágio (`/pedagio`) persiste em `localStorage` `pega-oferta:pedagio`. São 4 itens. Não vira tabela.
- Contadores do menu vêm do layout: ofertas `nova`/`aprovada`/`pendente_foto`, VIP com match, monitores `alvo_atingido`. Não recalcule com outra regra na sidebar.
- Em `/ofertas`, o filtro **Pendências** lista `pendente_foto`. A lista **Todas** não mistura essa fila com oferta ativa.
- Página do painel que lê banco é Server Component com `dynamic = "force-dynamic"`. Interação (tema, gaveta, formulário) é client no componente filho.
- Vitrine em `src/app/vitrine/page.tsx` é pública. O link do menu abre fora do chrome logado (`externo` na sidebar).
- Visitante sem sessão: foto em `GET /i/[id]`, página da oferta em `GET /o/[id]` (só `enviada`). Ver [features/imagem-publica-oferta.md](../features/imagem-publica-oferta.md).
- Textos da interface em português, com acento, no tom das labels atuais (“Visão geral”, “Esteira & Fila”).

## Arquivos

`src/components/layout/`, `src/app/(painel)/layout.tsx`, `src/app/(painel)/page.tsx`, `src/app/globals.css`, `src/app/vitrine/`.

## Verificação

`npm run dev`. Percorra a tela alterada no desktop e, se o menu ou a vitrine mudou, numa largura estreita. `npm run typecheck`.

## Fora

Design system FinqUI. Esta UI não consome `@finqia/finqui`.
