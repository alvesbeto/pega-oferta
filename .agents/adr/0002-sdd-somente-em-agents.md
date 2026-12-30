---
type: Decision
title: "SDD só em .agents"
description: "REGRA DE ROTEAMENTO: Leia se for criar spec, regra ou skill. Impede gravar contexto de agent em docs/ ou no template Laravel."
tags: [adr, sdd]
---

# ADR 0002 — SDD somente em .agents

Status: aceito. Data: 2026-12-17.

## Contexto

O harness pede constituição em `docs/specs/` e o template Laravel pede spec em `~/.claude/rules/laravel-next-sdd/`. Este repositório é Next.js com SQLite. O pedido foi deixar o SDD inteiro em `.agents/`, legível por índice, no jeito do workspace dev, do FinqUI e do mapa `codebase/` do Jarvis — sem copiar a regra daqueles códigos.

## Decisão

- Tudo que o agent deve lembrar fica em `.agents/`.
- Entrada única: `.agents/index.md` (OKF 0.2). Cada pasta tem `index.md` que diz quando abrir cada arquivo.
- Spec de módulo em `.agents/specs/modules/<id>.md`, id estável do mapa de capacidades.
- Feature nova em `.agents/specs/features/`, depois de aprovada, via skill `sdd-workflow`.
- ADR em `.agents/adr/NNNN-titulo.md`, não em `.mdc`.
- Grafo de descoberta em `.agents/constitution/knowledge-graph.json`. O agent lê o Markdown primeiro.

Não criar `docs/specs/`, issue Linear nem spec em `specs/<ticket>/`.

## Consequência

Quem procurar constituição em `docs/specs/` não acha. O caminho certo é `.agents/constitution/`.

O único caminho fora de `.agents/` é o atalho da raiz: `AGENTS.md` → `.agents/AGENTS.md`. Não é cópia. Spec, regra, ADR e skill continuam nesta pasta. Não há `.cursor/` nem `docs/specs/`.

## Validação

Atalho conferido com `readlink AGENTS.md`. JSON do grafo validado com `python3 -m json.tool`.
