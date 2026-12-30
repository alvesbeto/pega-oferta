---
type: Spec
title: "Fila de foto pendente"
description: "REGRA DE ROTEAMENTO: Leia ao implementar fila-foto-pendente. Não carregue para outro módulo."
tags: [spec, feature]
---

# Feature: fila de foto pendente

## Objetivo

Oferta sem foto fica numa fila de pendências, tenta de novo a cada 3 minutos e só vira produto ativo depois de recuperar a foto e confirmar que a promoção ainda vale. Sem foto, ela não entra em nenhuma fila de envio.

## Escopo

Cruza `coleta`, `esteira`, `persistencia`, `operacao`, `redes`, `api-v1` e `painel`.

Arquivos previstos: `src/lib/db.ts`, `src/lib/coletor.ts`, `src/lib/parser.ts`, `src/lib/scraper-og.ts`, `src/lib/grupos.ts`, `src/lib/disparador.ts`, `src/lib/regras-redes-canais.ts`, `src/instrumentation-node.ts`, `src/app/api/ofertas/`, `src/app/api/v1/disparar/route.ts`, `src/app/(painel)/ofertas/page.tsx`, `src/app/(painel)/layout.tsx`. Função nova em `src/lib/` no estilo do repositório (ex.: `fila-foto.ts`).

Não muda: modo teste, `LOJAS_OFICIAIS`, trava de tag, preço em reais, middleware, foto pública `/i/[id]` de oferta já `enviada`.

## Contratos

- Status novo em `ofertas.status`: `pendente_foto`. Continua valendo `nova` | `aprovada` | `enviada` | `descartada`.
- Foto válida: `imagem_url` começa com `https://`. Vazio ou outro esquema conta como sem foto.
- Na coleta, no parser, no monitor e no `POST /api/ofertas` / `POST /api/v1/ofertas`: se a foto não vier, grava `pendente_foto` em vez de `nova`/`aprovada`.
- Oferta `pendente_foto` não entra em `grupo_esteira` (`triarGrupo`), não entra na prévia/fila de redes, não dispara no painel, não dispara em `/api/v1/disparar`. Resposta de disparo: `{ erro }` em português, HTTP 422.
- Relógio novo em `src/instrumentation-node.ts`: a cada 3 minutos percorre `pendente_foto`. Não duplica o coletor de 20 s nem os timers que já existem.
- Cada tentativa: busca de novo a foto pelo mesmo caminho da loja (página, Chrome do Mercado Livre, API Shopee). Sem foto, permanece na fila.
- Com foto: sincroniza o produto na página da loja (preço, preço antigo, título se a página trouxer). Promoção válida = página ainda é do produto, preço > 0, e o preço atual não ficou acima do preço gravado. Cupom sozinho, sem preço, continua válido se a página abrir.
- Promoção inválida: `descartada` com motivo curto (página sumiu, preço subiu, sem preço). Não ativa.
- Promoção válida e foto ok: grava a foto e o preço sincronizado; status volta ao fluxo atual (`aprovada` se a operação aprova sozinha, senão `nova`); aí a esteira pode triar.
- `expirarOfertasAntigas` trata `pendente_foto` como `nova`/`aprovada`.
- Na primeira subida, oferta `nova` ou `aprovada` sem foto https e ainda não enviada passa a `pendente_foto` e sai de `grupo_esteira` se estiver em `fila` com `manual = 0`.
- Painel: filtro **Pendências** em `/ofertas`. Contador do menu soma `pendente_foto` junto de `nova`/`aprovada`. Lista **todas** não mistura pendência com oferta ativa; o filtro próprio mostra a fila.
- Datas ISO. Id `gerarId`. Sem coluna de segredo.

## Critérios

- Coleta sem foto: linha `pendente_foto`, zero linhas `fila` em `grupo_esteira` para essa oferta.
- Oferta `pendente_foto` some da esteira, da fila de redes e do disparo manual/API.
- Relógio de 3 min: sem foto, continua pendente; com foto e promoção válida, vira ativa; com foto e preço maior, vira `descartada`.
- Modo teste, tag e loja oficial iguais aos de hoje depois que a oferta ativa.
- Oferta já `enviada` não volta para a fila de foto.

## Verificação

`npm run typecheck`. Função pura de “foto válida / promoção ainda vale”: `npm test`. Tela: `npm run dev`, filtro Pendências, oferta sem foto fora da esteira. Envio: modo teste ligado.

## Fora

- Conferir se o arquivo da imagem responde 200 depois que a URL já foi gravada.
- App oficial do Mercado Livre / OAuth para foto.
- Fila de foto para cupom do radar.
- Teto de tentativas além da expiração por horas.

## Plano

1. `src/lib/fila-foto.ts`: `fotoOfertaValida`, `statusInicialDaOferta`, `promocaoAindaValida`. Teste em `tests/fila-foto.test.mjs`.
2. `src/lib/db.ts`: tipo `pendente_foto`; `expirarOfertasAntigas` inclui esse status; migração de `nova`/`aprovada` sem foto https.
3. Gravar `pendente_foto` em `src/lib/coletor.ts`, `src/lib/automacao.ts`, `src/app/api/ofertas/route.ts`, `src/app/api/v1/ofertas/route.ts`.
4. Bloquear envio: `src/lib/grupos.ts` (`triarGrupo` e listas da fila), `src/lib/regras-redes-canais.ts`, `src/lib/disparador.ts`, `PATCH` em `src/app/api/ofertas/[id]/route.ts`.
5. Retry: `atualizarFilaFotos` em `src/lib/fila-foto-job.ts` (foto pelo caminho da loja + `extrairMetadadosUrl`); timer 180 s em `src/instrumentation-node.ts`. Página que não abre fica na fila; página que abre e promoção inválida descarta. Funções puras ficam em `fila-foto.ts` para o `npm test` não puxar o Chrome do Mercado Livre.
6. Painel: `GET /api/ofertas` filtro e contagem; `/ofertas` botão Pendências; contador em `src/app/(painel)/layout.tsx`.
7. Specs: `coleta.md`, `esteira.md`, `operacao.md`, `painel.md`, `PRODUCT.md`, `TECH.md`, `data.md`, `modules.md`.

## Tarefas

1. Funções puras + teste — `npm test`
2. Persistência e inserts — `npm run typecheck`
3. Bloqueio de filas e disparo — `npm run typecheck`
4. Relógio e sync — `npm run typecheck`
5. Tela Ofertas — `npm run typecheck` e clique no filtro Pendências
