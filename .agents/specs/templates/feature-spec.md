---
type: Template
title: "Template de spec de feature"
description: "REGRA DE ROTEAMENTO: Use na Phase 1 para gravar specs/features/<id>.md. Não carregue durante a implementação."
tags: [template, spec]
---

# Template de spec de feature

Copie o corpo para `.agents/specs/features/<id>.md`. O `<id>` é kebab-case e não muda no meio da feature.

```yaml
---
type: Spec
title: "<o que muda>"
description: "REGRA DE ROTEAMENTO: Leia ao implementar <id>. Não carregue para outro módulo."
tags: [spec, feature]
---
```

## Objetivo

Uma frase: quem faz o quê e como saber que deu certo.

## Escopo

- Módulo dono (id do mapa) e arquivos.
- O que não muda.

## Contratos

- Função, rota, status, coluna. Sem segredo e sem exemplo de token real.

## Critérios

- Condições testáveis, inclusive o que não pode regredir (modo teste, tag, loja oficial, preço em reais).

## Verificação

- Comando de [rules/03-testing.md](../../rules/03-testing.md).

## Fora

- Ideia adiada, uma linha cada.
