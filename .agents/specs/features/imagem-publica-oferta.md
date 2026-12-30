---
type: Spec
title: "Foto e página pública da oferta"
description: "REGRA DE ROTEAMENTO: Leia ao mudar /i, /o, vitrine pública ou prévia de imagem sem login."
tags: [spec, feature, painel, rastreio]
---

# Feature: foto e página pública da oferta

## Objetivo

Visitante abre o link da oferta (`/o/[id]`) e vê foto, preço e cupom **sem** cookie do painel. A foto vem por `GET /i/[id]`, fora da `/api` autenticada.

## Escopo

- Módulos: `painel` (vitrine), `rastreio` (clique em `/ir`).
- `src/lib/imagem-oferta-publica.ts`, rotas `/i/[id]`, `/o/[id]`, vitrine e `/bio`.
- Não muda middleware: rotas ficam em `src/app`, não em `/api`.

## Contratos

| Rota | Quem | Regra |
| --- | --- | --- |
| `GET /i/[id]` | Qualquer visitante | Só oferta `status = enviada`, `exemplo = 0`, com `imagem_url` https. Proxy com `fetchSeguro`. 404 se não couber. |
| `GET /o/[id]` | Qualquer visitante | Mesma visibilidade. `og:image` aponta para `/i/[id]`. CTA usa `/ir/[id]`. |
| `id` | Formato | `[a-z]+_[a-f0-9]{10}` (mesmo de `gerarId`) |

Superfícies públicas **não** usam `img src` em URL da loja quando a oferta já está publicada: usam `/i/[id]` para evitar bloqueio de hotlink e dependência de `/api`.

## Critérios

- Oferta `nova` / `aprovada` não abre em `/o` nem `/i` (404).
- Painel continua exigindo login em `/api/*`.
- Modo teste, tags e preço em reais inalterados.

## Verificação

- `npm test` — `tests/imagem-publica.test.mjs`
- `npm run typecheck`
- Com `npm run dev`: vitrine sem login, foto carrega; `/o/<id enviada>` abre; `/i/<id>` devolve imagem.

## Fora

- Cache em disco da foto.
- Página pública para oferta ainda não disparada.