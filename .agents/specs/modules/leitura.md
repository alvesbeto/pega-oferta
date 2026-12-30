---
type: Spec
title: "Leitura da oferta — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar preço, cupom no texto, nota ou nicho. Estas funções não abrem banco."
tags: [spec, leitura]
---

# Spec: Leitura da oferta — V1

## Objetivo

Dado o texto de uma mensagem, sair preço do produto, preço antigo, cupom de verdade, título e nichos. Frete, parcela, mínimo e cashback não viram preço.

## Invariantes

- `extrairPrecos` é o contrato coberto por `tests/preco.test.mjs`. Caso novo entra nessa tabela antes de mudar a regex.
- “Frete grátis / incluso por R$ X” é preço. “Frete R$ X” ou frete com até 12 palavras no meio, na mesma linha, não é.
- Parcela (`10x de`), mínimo de compra e cashback não são o preço.
- `pareceCodigoCupom` rejeita palavra solta (“abaixo”, “exclusivo”).
- `notaOferta` devolve 0–100. Níveis de rede usam 60 (boas) e 80 (bombas) em `regras-redes.ts`.
- Nicho novo é um item de `NICHOS` com id estável. Oferta já classificada ganha nicho novo só pela migração em `grupos.ts` (`reclassificarNichosNovosUmaVez`), que não tira nicho antigo.

## Arquivos

`src/lib/preco.ts`, `parser.ts`, `nota-oferta.ts`, `nichos.ts`.

## Verificação

`npm test` — `preco.test.mjs` e `nota-e-nichos.test.mjs`.

## Fora

Chamar loja, gravar oferta, decidir se o grupo recebe. Isso é `coleta` e `esteira`.
