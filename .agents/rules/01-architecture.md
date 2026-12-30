---
type: Rule
title: "Onde colocar código"
description: "REGRA DE ROTEAMENTO: Leia antes de criar arquivo em src/, servicos/ ou scripts/. O desenho longo está em constitution/architecture.md."
tags: [architecture]
---

# Onde colocar código

Um processo Next e um processo WhatsApp. Os dois falam por HTTP local com o segredo interno. O SQLite é um arquivo em `dados/`.

| Intenção | Caminho |
| --- | --- |
| Regra de oferta, link, fila, cupom | `src/lib/<assunto>.ts` |
| HTTP do painel ou da API | `src/app/api/<recurso>/route.ts` |
| Página do painel | `src/app/(painel)/<rota>/page.tsx` |
| Página pública (entrar, instalar, termos, vitrine) | `src/app/<rota>/page.tsx` |
| Componente de tela | `src/components/<tela>.tsx` ou `src/components/<area>/` |
| Chrome do painel | `src/components/layout/` |
| Timer dentro do Next | `src/instrumentation-node.ts` |
| Subir web + WhatsApp + coletor | `scripts/tudo.mjs` |
| Sessão Baileys e QR | `servicos/whatsapp/src/index.ts` |
| Teste de função pura | `tests/<assunto>.test.mjs` |

Não crie `src/domain`, `src/application` nem `src/infrastructure`. A fronteira que existe é `route.ts` fino e `src/lib` com a regra.

## Direção

- `src/app` importa `src/lib`. `src/lib` não importa `src/app` nem `src/components`.
- `servicos/whatsapp` não importa `src/`. Ele chama o painel por HTTP.
- `scripts/tudo.mjs` só sobe processos e chama `POST /api/fontes/coletar`.
- Cliente (`"use client"`) não abre `node:sqlite`.

## Três relógios que já existem

Não duplique estes loops.

| Relógio | Onde | Intervalo |
| --- | --- | --- |
| Coleta das fontes | `scripts/tudo.mjs` | 20 s |
| Piloto automático | `src/instrumentation-node.ts` | 30 s |
| Rodada de envios | `src/instrumentation-node.ts` | 20 s |
| Religar link sem loja | `src/instrumentation-node.ts` | 60 s |
