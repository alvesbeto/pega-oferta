---
type: Spec
title: "Afiliado — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar detecção de loja, tag ou troca de link. Envio para grupo está em esteira.md."
tags: [spec, afiliado]
---

# Spec: Afiliado — V1

## Objetivo

O link que sai para o grupo é da loja oficial e carrega a tag da marca do operador, não a de quem postou a fonte.

## Invariantes

- `LOJAS_OFICIAIS`: `amazon`, `mercadolivre`, `shopee`, `aliexpress`. Domínio parecido (`amazon.zz`) não conta; a lista de host é fixa em `afiliado.ts`.
- `awin` tem tag e entra no rastreio. Não está em `LOJAS_OFICIAIS`, então a esteira não trata Awin como loja de grupo.
- Tag do Mercado Livre inválida (vitrine colada no campo) é recusada por `erroTagMercadoLivre`. Formato aceito: `usuario:ID` ou URL do gerador com `matt_word` e `matt_tool`.
- Encurtador e link de outro afiliado são abertos até a página do produto e regravados com a tag da marca (`linkDaLojaComTag` no coletor).
- Shopee com AppID e secret usa a API. Sem credencial, o produto segue pelo caminho que já existia.
- Foto do Mercado Livre abre Chrome com perfil em `dados/mercado-livre/`. O login é da pessoa, uma vez. A janela de login e o Playwright usam o mesmo cofre de cookie (`--password-store=basic` / `--use-mock-keychain` fora do Windows). Sessão válida exige o cookie `ssid` no perfil; só existir `Local State` não conta.
- Se o Next reinicia e o Chrome do Playwright (`--remote-debugging-pipe`) continua no perfil, a próxima consulta encerra esse processo órfão e abre de novo. A janela de login não é morta. Com o perfil ainda em uso, o Playwright não tenta uma segunda abertura. Um captcha no meio do caminho não trava as próximas leituras: a página do produto, quando abre, volta o Chrome para pronto.
- O mesmo Chrome abre catálogo (`/p/MLB`), anúncio (`MLB-`) e família (`/up/MLBU`), inclusive no parser de “Colar oferta”. Encurtador `meli.la` não abre direto: primeiro vira a URL do produto. Página “Segurança — Mercado Livre” não vira título nem foto.
- Segredo de API volta mascarado para o navegador.

## Arquivos

`src/lib/afiliado.ts`, `shopee-api.ts`, `mercado-livre.ts`, `mercado-livre-sessao.ts`, `navegador-local.ts`, rotas `src/app/api/afiliados/` e `src/app/api/marcas/`.

## Verificação

`npm run typecheck`. Caso de tag ou domínio: teste em `tests/` no estilo de `seguranca.test.mjs` se a função for pura. Chamada real à Shopee ou ao Chrome não entra no `npm test`.

## Fora

Nova loja no grupo. Isso muda `LOJAS_OFICIAIS` e a esteira juntos, com spec de feature.
