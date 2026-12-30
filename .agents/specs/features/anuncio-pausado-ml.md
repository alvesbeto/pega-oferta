---
type: Spec
title: "Anúncio pausado no Mercado Livre"
description: "REGRA DE ROTEAMENTO: Leia ao implementar anuncio-pausado-ml. Não carregue para outro módulo."
tags: [spec, feature]
---

# Feature: anúncio pausado no Mercado Livre

## Objetivo

Quando o sistema abre a página do Mercado Livre e o anúncio está pausado, a oferta é inválida: não usa foto dessa página (nem de “Produtos relacionados”) e descarta o anúncio.

## Escopo

Cruza `afiliado` (Chrome do Mercado Livre), `coleta` (foto, parser, fila de pendências) e `esteira` (oferta `descartada` sai do fluxo de envio).

Arquivos previstos: `src/lib/mercado-livre.ts`, `src/lib/scraper-og.ts`, `src/lib/parser.ts`, `src/lib/coletor.ts`, `src/lib/fila-foto.ts`, `src/lib/fila-foto-job.ts`, `src/lib/automacao.ts`. Função pura de detecção no estilo do repositório, testável sem Chrome.

Não muda: modo teste, `LOJAS_OFICIAIS`, trava de tag, preço em reais, middleware, login do Mercado Livre, foto pública `/i/[id]` de oferta já `enviada`.

## Contratos

- Página inválida: o HTML ou o texto visível contém `Anúncio pausado` (com ou sem acento). Vale para a URL de produto que ainda abre.
- Foto dessa página não vale. `og:image`, galeria e cards de “Produtos relacionados” não entram em `imagem_url`.
- Oferta ainda não `enviada` (`nova`, `aprovada` ou `pendente_foto`) vira `descartada`. Não fica em Pendências e não entra em fila de envio.
- Oferta já `enviada` não volta atrás.
- Página que não abre continua o comportamento atual: sem foto fica `pendente_foto`; na fila de foto, permanece pendente.
- Detecção na coleta, no parser, no monitor, no `POST` de ofertas e no relógio de 180 s da fila de foto, sempre que a página do Mercado Livre for lida (HTTP ou Chrome logado).
- Sem coluna nova. Status continua `descartada`.

## Critérios

- Página de produto com “Anúncio pausado”: oferta `descartada`, `imagem_url` não recebe foto de produto relacionado.
- Página de produto ativa com foto: segue o fluxo atual (`nova` / `aprovada`, ou `pendente_foto` se a foto faltar).
- Fila de foto: anúncio pausado descarta; não ativa.
- Modo teste, tag e loja oficial iguais aos de hoje.

## Verificação

`npm test` na função pura que reconhece o aviso. `npm run typecheck`. Chrome real do Mercado Livre não entra no `npm test`.

## Fora

- Outros avisos do Mercado Livre (“Anúncio finalizado”, “Publicação pausada”) até a pessoa pedir.
- Varredura periódica de todas as ofertas ativas só para achar anúncio pausado.
- Shopee, Amazon e AliExpress.
