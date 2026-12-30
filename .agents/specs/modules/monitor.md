---
type: Spec
title: "Monitor de preço — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar monitores_preco ou a checagem do alvo. Coleta de fonte está em coleta.md."
tags: [spec, monitor]
---

# Spec: Monitor de preço — V1

## Objetivo

A pessoa marca um produto e um preço alvo. O ciclo automático confere e sinaliza quando o alvo chega.

## Invariantes

- Tabela `monitores_preco`. Status `monitorando`, `alvo_atingido`, `erro`.
- Preços em reais (`REAL`).
- `historico_precos` guarda variação por `hash_dedup`. `isMenorPrecoHistorico` lê essa série.
- O piloto (`tickPilotoAutomatico`, 30 s) é quem checa, se `checar_monitores` estiver ligado em `ConfigAutomacao`. Não crie outro `setInterval` para o mesmo fim.
- Badge do menu: quantidade com `status = 'alvo_atingido'`.
- A checagem lê a página com `extrairMetadadosUrl` (`src/lib/scraper-og.ts`). Alvo atingido grava oferta `aprovada` com a tag da primeira marca, se o `hash_dedup` não entrou nas últimas 24 h.

## Arquivos

`src/lib/db-v4.ts`, `src/lib/automacao.ts`, `src/app/api/monitor/`, `src/app/(painel)/monitor/`.

## Verificação

`npm run typecheck`. Checagem de loja real não faz parte do `npm test`.

## Fora

Gráfico histórico na vitrine pública. Alerta por e-mail.
