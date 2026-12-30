---
type: Spec
title: "Cupons — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar o radar de cupom, a arte ou o relato público. Extração de código no texto está em leitura.md."
tags: [spec, cupons]
---

# Spec: Cupons — V1

## Objetivo

O operador guarda cupom por loja, gera arte e a vitrine deixa o visitante dizer que o cupom falhou, sem login e sem um clique triplo expirar o código.

## Invariantes

- Tabela `cupons`: status `ativo`, `acabando`, `expirado`.
- `POST /api/cupons/:id/reportar` é pública (middleware). Identidade é `cf-connecting-ip`, senão o último item de `x-forwarded-for`, senão `x-real-ip`. O primeiro item do `x-forwarded-for` não conta.
- A mesma pessoa e o mesmo cupom contam uma vez por dia, na memória do processo. 2 relatos → `acabando`. 3 → `expirado`.
- Cupom capturado de mensagem usa `pareceCodigoCupom` (`leitura`). Frase não vira código.
- `POST /api/cupons/status-auto`: se a mensagem não traz código, só altera o cupom mais recente da loja (últimas 6 h) quando o texto cita cupom e a loja. “Esgotou” de produto, sem isso, não expira cupom.
- Disparo de cupom respeita modo teste.

## Arquivos

`src/lib/cupom-arte.ts`, `cupom-padrao-server.ts`, `src/app/api/cupons/`, `src/app/(painel)/cupons/`.

## Verificação

`npm run typecheck`. Relato: dois POST seguidos do mesmo IP devolvem `ja_reportado` no segundo, com o servidor no ar.

## Fora

Cupom de loja fora da lista que a arte já conhece, sem spec.
