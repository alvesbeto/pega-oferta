---
type: Decision
title: "Registrar decisões de arquitetura"
description: "REGRA DE ROTEAMENTO: Leia antes de criar um ADR. Não carregue para editar uma função isolada."
tags: [adr, process]
---

# ADR 0001 — Registrar decisões

Status: aceito. Data: 2026-12-17.

## Contexto

Sem registro, o agent relê o código e redecide preço, id e pasta.

## Decisão

Cada decisão estrutural vai em `.agents/adr/NNNN-titulo.md`, próximo número livre, em Markdown.

Não reescreva um ADR aceito. Decisão que substitui outra ganha arquivo novo e cita o número antigo.

ADR é curto: contexto, decisão, consequência, como validar, arquivos. Sem segredo.

## Consequência

Mudança de `LOJAS_OFICIAIS`, middleware, schema destrutivo ou processo (`tudo.mjs`, porta, banco) exige ADR além da spec do módulo.
