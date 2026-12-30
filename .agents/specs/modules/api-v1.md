---
type: Spec
title: "API v1 — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar /api/v1 ou api_tokens. A sessão do painel está em sessao.md."
tags: [spec, api-v1]
---

# Spec: API v1 — V1

## Objetivo

Extensão, n8n ou outro processo chama oferta, cupom, disparo, grupo e status com token, sem o cookie do painel.

## Invariantes

- Token criado por `criarTokenApi`: prefixo `po_live_`, id `tok_...`. A listagem não devolve a coluna `token`; devolve `prefixo` como `token_preview`.
- Escopos padrão: `ofertas,cupons,disparar,grupos`.
- `PEGA_OFERTA_API_KEY` também autentica, se estiver definida no ambiente.
- Middleware libera `/api/v1` com Bearer válido antes da checagem de Origin, porque o token não vai sozinho no navegador.
- Sem token e sem cookie, a resposta 401 pede `Authorization: Bearer po_live_...`.
- `POST /api/v1/disparar` com `oferta_id` e `destinos` passa pela mesma conferência de link e tag do painel, e pelas travas. `ignorar_travas: true` equivale ao clique manual. Modo teste continua sem envio real.
- `POST /api/v1/ofertas` sem foto `https://` grava `pendente_foto`. Disparo de oferta sem foto responde HTTP 422 com `{ erro }` em português.
- Revogar é `DELETE` da linha. Não há lixeira.

## Arquivos

`src/lib/api-tokens.ts`, `src/app/api/v1/*/route.ts`, `src/app/api/tokens/route.ts`.

## Verificação

`npm run typecheck`. Chamada sem Bearer em `/api/v1/status` devolve 401. Não cole o token na spec nem no teste commitado.

## Fora

OAuth para terceiro. Escopo fino por campo de oferta.
