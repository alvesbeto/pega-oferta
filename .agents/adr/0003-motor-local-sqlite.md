---
type: Decision
title: "Motor local em SQLite"
description: "REGRA DE ROTEAMENTO: Leia antes de propor banco, camada ou unidade de dinheiro diferentes. Descreve o que o código já faz."
tags: [adr, architecture]
---

# ADR 0003 — Motor local, um SQLite, preço em reais

Status: aceito. Data: 2026-12-17.

## Contexto

O código em 1.4.1 não segue o template Laravel (DAO, centavos, UUID) nem o pacote FinqUI. Um agent que “corrija” isso quebra oferta, fila e teste de preço.

## Decisão

Manter o desenho que já está no repositório:

- Next.js em `127.0.0.1` mais processo Baileys. Orquestração em `scripts/tudo.mjs`.
- Um SQLite (`node:sqlite`) em `dados/pega-oferta.db`, migração aditiva dentro do `getDb*`.
- Regra em `src/lib`, HTTP em `src/app/api/**/route.ts`. Sem pasta Domain/Application/Infrastructure.
- Preço e comissão em reais (`number` / `REAL`), não em centavos.
- Id de negócio com `gerarId`, exceto `cliques.id`, que já é inteiro autoincremento.
- Domínio em português.
- Uma conta local. Sem multi-tenant.

Detalhe de stack: [constitution/architecture.md](../constitution/architecture.md). Vocabulário: [constitution/ontology.md](../constitution/ontology.md).

## Consequência

Trocar o banco, o processo ou a unidade de preço é ADR novo (0004+), não um refactor silencioso.

## Validação

Conferido em `package.json`, `src/lib/db.ts`, `src/lib/preco.ts`, `scripts/tudo.mjs` e `servicos/whatsapp/src/index.ts`. Nenhum código de produção foi alterado por este ADR.
