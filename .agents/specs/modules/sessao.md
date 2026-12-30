---
type: Spec
title: "Sessão — V1"
description: "REGRA DE ROTEAMENTO: Leia ao editar login, instalação, termos ou middleware. Não carregue para oferta ou fila."
tags: [spec, sessao]
---

# Spec: Sessão — V1

## Objetivo

Uma pessoa instala o painel, entra com e-mail e senha, e aceita os termos antes de usar o resto.

## Invariantes

- Sem linha em `usuarios`, o layout manda para `/instalar`.
- Sem cookie `po_sessao` válido, manda para `/entrar`.
- `termosAceitos()` compara `configuracoes.termos_versao_aceita` com `TERMOS_VERSAO`. Versão nova pede aceite de novo. O texto é o arquivo `TERMOS.md`.
- Senha guardada como `salt:hash` (scrypt). Cookie é payload assinado com `auth_secret`, não uma tabela de sessão. Dura 30 dias. Trocar a senha muda a marca `sv` e derruba sessões antigas.
- 8 senhas erradas seguidas travam aquele e-mail por 15 minutos, na memória do processo. Reiniciar o Next zera a trava.
- `/api` sem credencial responde 401, exceto o que [rules/04-security.md](../../rules/04-security.md) lista.
- `npm run resetar-conta` é o caminho quando a senha se perdeu. A rota de reset do painel pede a senha atual.

## Arquivos

[codebase/modules.md](../../codebase/modules.md), linha `sessao`.

## Verificação

`npm run typecheck`. Login e aceite: `npm run dev`, fluxo entrar → termos → painel. Não há teste `node:test` deste módulo.

## Fora

Cadastro de segundo usuário. OAuth.
