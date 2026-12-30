---
type: Spec
title: "Outras redes — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar Buffer, texto por rede, arte ou regra de nota. A fila do WhatsApp está em esteira.md."
tags: [spec, redes]
---

# Spec: Outras redes — V1

## Objetivo

A oferta que passa na regra vira post no Buffer: story no Instagram, texto nas outras redes da lista.

## Invariantes

- Redes publicáveis: `REDES_BUFFER` em `src/lib/buffer.ts` (Instagram story, X, Threads, Bluesky, Mastodon, Facebook, LinkedIn). TikTok, YouTube e Pinterest não entram por aqui.
- Destino na esteira usa jid `buffer:<id>` (`PREFIXO_BUFFER`).
- Chave de API volta mascarada. Várias contas. A chave antiga única (`buffer_chave`) migra na leitura.
- `RegrasRedes`: nível `tudo` (nota 0), `boas` (60), `bombas` (80) ou `personalizado`. Também nicho, loja oficial, desconto, preço, limite do dia, horário e dias sem repetir.
- `textoParaRede` adapta a legenda. Coberto por `tests/texto-redes.test.mjs`.
- Story do Instagram não leva link clicável no post; o clique chega pela bio (`rastreio`).
- Arte usa Sharp / `arte-story.tsx`. Não troque a foto do produto pela arte do grupo no envio de canal que pede foto de produto.
- Prévia das regras e exemplos da arte ignoram oferta `pendente_foto`. Sem foto a oferta não entra na fila do canal Buffer.

## Arquivos

`src/lib/buffer.ts`, `texto-redes.ts`, `regras-redes.ts`, `regras-redes-canais.ts`, `arte-story.tsx`, `src/components/redes/`, `/redes`, `/fila/redes`.

## Verificação

`npm test` para texto. Publicação real só com conta Buffer de teste; não grave a chave na spec.

## Fora

API não oficial de rede social. Vídeo.
