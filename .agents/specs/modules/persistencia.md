---
type: Spec
title: "Persistência — V1"
description: "REGRA DE ROTEAMENTO: Leia ao criar tabela, coluna ou id. Não carregue para texto de oferta."
tags: [spec, persistencia]
---

# Spec: Persistência — V1

## Objetivo

Um SQLite em `dados/` guarda marca, oferta, fila e configuração. O processo sobe sozinho em máquina nova.

## Invariantes

- Um arquivo, aberto por `getDb()`. V3, V4, grupos, auth, tokens e rastreio acrescentam tabela nesse mesmo handle.
- Migração é aditiva: `CREATE TABLE IF NOT EXISTS` e `ALTER` cujo erro de “coluna já existe” é ignorado. Flag em `configuracoes` impede repetir limpeza.
- Não há passo de migration separado. Não introduza ferramenta de migration sem spec nova.
- `gerarId(prefixo)` é o id de linha nova.
- Preço e dinheiro em `REAL` (reais). Booleano de banco é `INTEGER` 0/1.
- `chmod 0600` no arquivo do banco quando a plataforma permite.
- Seed apaga só id de demonstração (`%_demo%`, `exemplo = 1`). Não apague dado real no `getDb`.
- `ofertas.status` aceita `nova`, `aprovada`, `enviada`, `descartada` e `pendente_foto`. Na subida, `nova`/`aprovada` sem foto `https://` passam a `pendente_foto`. Oferta `enviada` não volta para essa fila.

## Arquivos

[codebase/data.md](../../codebase/data.md).

## Verificação

`npm run typecheck`. Mudança de schema: subir `npm run dev` numa cópia de banco, não no `dados/` de produção da pessoa, e ver a tela que lê a tabela.

## Fora

Postgres, Prisma, centavos inteiros.
