---
type: Spec
title: "Rastreio — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar sub-id, link curto, /bio ou /ir. Tag da marca está em afiliado.md."
tags: [spec, rastreio]
---

# Spec: Rastreio — V1

## Objetivo

Cada destino (grupo ou rede) carrega identificação própria na loja, e o clique no link curto conta sem abrir URL que o visitante mandou.

## Invariantes

- `rastreio_destinos` guarda tag Amazon (`*-20`), `matt_word` / `matt_tool` do Mercado Livre e sub-id.
- `linkDoDestino` aplica o rastreio. Falha devolve o `url_afiliado` original, que continua na conta da marca.
- Amazon não passa por `encurtarSeLigado`. Lojas do link próprio: Shopee, AliExpress, Mercado Livre, Awin.
- `GET /l/[codigo]` redireciona só para `links_curtos.url`. Código fora de `[A-Za-z0-9]{4,16}` responde 404. `ping` responde `pega-ok` sem banco. Robô (`ehRobo`) não conta clique.
- `cliques.id` é inteiro autoincremento. Não troque por `gerarId`.
- `GET /ir/[id]` soma `ofertas.cliques` e redireciona para `url_afiliado`. Sem URL, vai para `/vitrine`.
- `GET /bio` lista ofertas enviadas ao Instagram (instância `instagram`) nos últimos 7 dias.
- Vendas da Shopee e da Awin voltam pela API e ligam no canal pelo sub-id (`vendas`). Valor e comissão em reais.

## Arquivos

`src/lib/rastreio.ts`, `rastreio-link.ts`, `link-proprio.ts`, rotas `/l`, `/ir`, `/bio`, `/api/rastreamento`.

## Verificação

`npm test` — `tests/rastreio.test.mjs`. Link curto: `GET /l/ping` com o servidor no ar.

## Fora

Pixel de anúncio. Comissão da Amazon pela API (o código separa por tag no link, não por um sync de venda da Amazon).
