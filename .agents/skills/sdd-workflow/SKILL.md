---
name: sdd-workflow
description: "Conduz o workflow SDD (mapa, spec, plano, tarefas, implementação) no pega-oferta. Use para feature que cruza módulos ou muda contrato. Não use para typo nem para ajuste já coberto pela spec do módulo."
type: Skill
---

# SDD — pega-oferta

Tudo fica em `.agents/`. Código de produção só depois da spec aprovada num turno seguinte.

## Phase 0 — Mapa

Se a demanda cruza módulos, leia [specs/CAPABILITY_MAP.md](../../specs/CAPABILITY_MAP.md). Id novo entra no mapa, em [codebase/modules.md](../../codebase/modules.md) e ganha `specs/modules/<id>.md`. Sem ciclo de dependência.

## Phase 1 — Spec

Crie `.agents/specs/features/<id>.md` com [specs/templates/feature-spec.md](../../specs/templates/feature-spec.md).

A spec diz objetivo, escopo, contrato, critério testável e o que fica de fora. Inclua o que não pode quebrar: modo teste, tag, loja oficial, preço em reais, middleware.

**Pare.** Resuma o que ficou em aberto. Peça aprovação. Não escreva plano nem código neste turno.

## Phase 2 — Plano

Depois da aprovação, grave o plano no mesmo diretório da feature ou no fim da spec, em ordem de dependência, com caminho real (`src/lib/disparador.ts`, não “o serviço de envio”).

## Phase 3 — Tarefas

Tarefa que caiba numa sessão e em cerca de cinco arquivos. Cada uma tem como verificar (`npm test`, `npm run typecheck`, ou o clique no painel). Feature longa usa [specs/templates/project-log.md](../../specs/templates/project-log.md).

## Phase 4 — Implementar e sincronizar

Implemente uma tarefa por vez. Atualize a spec do módulo e, se o operador perceber a mudança, [PRODUCT.md](../../specs/PRODUCT.md) ou [TECH.md](../../specs/TECH.md). Decisão estrutural vira ADR.
