---
type: Spec
title: "Coleta — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar fonte, RSS, Telegram público ou foto da página. A fila do grupo está em esteira.md."
tags: [spec, coleta]
---

# Spec: Coleta — V1

## Objetivo

Fonte ativa vira oferta nova, com a tag do operador, sem duplicar na janela configurada.

## Invariantes

- `scripts/tudo.mjs` chama `GET /api/fontes/coletar?automatico=1` a cada 20 s com o segredo interno. Esse GET responde na hora (`aceito` ou `pulado`) e a coleta roda em segundo plano no painel (log `[coletor-20s]` no processo web). Não segure a conexão HTTP até o fim da coleta — isso gera `ECONNRESET` no Next. Não crie outro loop de coleta. A tela continua usando `POST` e espera o resultado.
- `jaExisteRecente` barra a mesma oferta dentro da janela (`janela_dedup_horas`).
- Canal `t.me` ou `@canal` é lido pela prévia pública (`telegram-publico.ts`). Sem login de Telegram. Primeira leitura não puxa post antigo além da janela que o código já aplica. Grupo e canal privado não têm esse caminho.
- Fonte de agregador de terceiro respeita `fontesTerceirosLiberadas()` em `termos.ts`.
- Feed de notícia listado em `grupos.ts` (`FEEDS_DE_NOTICIA`) foi desligado uma vez porque não traz link de loja. Não reative esses hosts no seed.
- `religarLinksSemLoja` (60 s) tenta de novo oferta que caiu por encurtador ou vitrine e devolve para a esteira.
- Foto vem de `scraper-og` (Amazon, AliExpress), API Shopee ou Chrome do Mercado Livre. Se a página do navegador vier sem título útil e sem foto, a leitura tenta de novo com a prévia que a loja já entrega ao WhatsApp (a Shopee omite `og:title` e `og:image` no Chrome). Na Amazon, `/dp/` às vezes devolve só o nome da loja; a leitura tenta `/gp/aw/d/`. RSS, Telegram e o parser de colar oferta usam o mesmo Chrome do Mercado Livre, também em `/up/MLBU`. Título ou foto da parede “Segurança — Mercado Livre” não valem. Sem foto `https://`, a oferta nasce `pendente_foto` e não entra na esteira. Captcha ou parede no lugar da página do produto não descarta a pendência.
- Relógio de 180 s em `instrumentation-node.ts` chama `atualizarFilaFotos`: tenta a foto de novo, sincroniza o produto e só ativa se a promoção ainda vale. Página que não abre fica na fila.
- Busca HTTP de página passa por `fetchSeguro`.

## Arquivos

`src/lib/coletor.ts`, `telegram-publico.ts`, `scraper-og.ts`, `religar-links.ts`, `fila-foto.ts`, `fila-foto-job.ts`, `src/app/api/fontes/`.

## Verificação

`npm test` para `telegram-publico.test.mjs`. Coleta de verdade: `npm run tudo` e a tela Fontes, com modo teste ligado se houver disparo no meio.

## Fora

Login em canal privado de Telegram. Browser de propósito geral além do Mercado Livre.
