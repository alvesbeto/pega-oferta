---
type: Spec
title: "Pedidos VIP — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar crm_contatos ou o aviso no WhatsApp. A esteira geral está em esteira.md."
tags: [spec, crm]
---

# Spec: Pedidos VIP — V1

## Objetivo

A pessoa anota um contato, o produto que ele quer e o teto de preço. Quando uma oferta casa, o painel avisa no WhatsApp com o link da tag.

## Invariantes

- Tabela `crm_contatos`. Status `ativo`, `avisado`, `converteu`.
- O badge do menu conta contato que ainda não converteu e cujo `desejo_produto` aparece no título de oferta ativa, respeitando `desejo_preco_max` (0 = sem teto). A conta está em `src/app/(painel)/layout.tsx`.
- Aviso usa a oferta e o link com a tag da marca. Modo teste não envia de verdade.
- Telefone só com DDD (10 ou 11 dígitos) ganha prefixo `55` em `src/app/api/crm/avisar/route.ts`.

## Arquivos

`crm_contatos` em `src/lib/db-v3.ts`, `src/app/api/crm/`, `src/app/(painel)/crm/`.

## Verificação

`npm run typecheck`. Aviso com modo teste: registro `simulado`, sem mensagem no grupo.

## Fora

Funil de várias etapas, e-mail, multi-atendente.
