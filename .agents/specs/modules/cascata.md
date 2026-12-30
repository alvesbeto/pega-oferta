---
type: Spec
title: "Cascata de convites — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar grupos_cascata ou /entrar/[slug]. A esteira de ofertas é outro módulo."
tags: [spec, cascata]
---

# Spec: Cascata — V1

## Objetivo

Um link público (`/entrar/[slug]`) manda o visitante para o próximo grupo da campanha que ainda cabe gente.

## Invariantes

- Tabela `grupos_cascata` mais `cliques_cascata`. Não confundir com `grupos_auto`.
- A rota escolhe o primeiro grupo ativo abaixo de `limite_membros`, em `ordem`. Se todos lotaram, cai no último. Sem grupo, redireciona para `/vitrine`.
- `utm_source` do pedido entra em `cliques_cascata`, cortado em 40 caracteres. Ausente vira `direto`.
- O menu chama esta tela de “Meus Grupos” (`/cascata`). A esteira de ofertas é `/fila`.

## Arquivos

`src/lib/db-v3.ts`, `src/app/entrar/[slug]/route.ts`, `src/app/api/cascata/`, `src/app/(painel)/cascata/`.

## Verificação

`npm run typecheck`. Rota pública não exige cookie; não passe a exigir.

## Fora

Pagamento de vaga. Esta cascata só encaminha convite.
