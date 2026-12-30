---
type: Rule
title: "Limites globais"
description: "REGRA DE ROTEAMENTO: Leia no início de qualquer tarefa neste repositório. Não substitui a regra do módulo."
tags: [boundaries]
---

# Limites globais

## Sempre

- Trabalhe no módulo da tarefa. O id está em [specs/CAPABILITY_MAP.md](../specs/CAPABILITY_MAP.md).
- Busque função parecida no mesmo `src/lib/*.ts` antes de criar arquivo novo.
- Imports no topo do módulo.
- Mensagem de erro para o operador em português, no tom do arquivo vizinho.
- Teste o comportamento que você mudou com o comando de [03-testing.md](03-testing.md).

## Pergunte antes

- Dependência nova.
- Tabela nova ou coluna que outros módulos passam a exigir.
- Mudança em trava de envio, tag de afiliado, modo teste ou autenticação da API.
- Bind do Next ou do WhatsApp fora de `127.0.0.1`.

## Nunca

- Artefato de SDD fora de `.agents/`. Exceção: `AGENTS.md` na raiz, atalho para `.agents/AGENTS.md`.
- Segredo em spec, log de agent, resposta JSON ou commit.
- Apagar teste que falha para “ficar verde”.
- Reformatar arquivo inteiro que você não precisa mudar.
- Aplicar axiomas de outro produto (centavos, UUID na API, multi-tenant, Eloquent, shadcn vendorizado).

## O que este repositório não é

| Outro harness | Não copiar daqui |
| --- | --- |
| Template Laravel em `~/.claude/rules/laravel-next-sdd` | UseCase, DAO, FormRequest, container PHP |
| FinqUI | Pacote `@finqia/finqui`, Storybook, tokens `--fq-*` |
| Jarvis | `back/` Laravel, JWT, PostgreSQL |
| Workspace `~/Documentos/dev` | `backup.sh`, `restore.sh`, lojas RepositoriosRules |
