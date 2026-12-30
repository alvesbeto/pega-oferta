---
okf_version: "0.2"
---

# pega-oferta — roteador

Leia este arquivo e abra **um** link. Não carregue a árvore `.agents/`.

O código da aplicação fica fora daqui (`src/`, `servicos/`, `tests/`, `scripts/`). Este diretório só descreve o que o agent precisa para não varrer o repositório inteiro.

## Entrada

- [AGENTS.md](AGENTS.md) — limites Always / Ask / Never e o primeiro passo da sessão. A raiz do repositório aponta para este arquivo.

## Onde está o código

- [codebase/index.md](codebase/index.md) — pastas, módulos, rotas e tabelas. Abra antes de um grep amplo.

## O que o sistema faz

- [specs/index.md](specs/index.md) — produto, técnica e a spec do módulo da tarefa.

## Como escrever

- [rules/index.md](rules/index.md) — só a regra do escopo que você vai editar.

## Por que é assim

- [constitution/index.md](constitution/index.md) — stack, glossário e grafo. Abra numa decisão de arquitetura, não num ajuste local.

## Decisões

- [adr/index.md](adr/index.md) — leia o índice e só o ADR citado pela tarefa.

## Procedimentos

- [skills/index.md](skills/index.md) — abra a skill quando o gatilho bater.

## Orientar sem codar

- [agents/context-index.md](agents/context-index.md) — briefing de onde implementar. Não substitui a spec do módulo.

## Histórico

- [log.md](log.md) — o que mudou neste SDD.
