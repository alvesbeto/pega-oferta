---
type: Spec
title: "WhatsApp — V1"
description: "REGRA DE ROTEAMENTO: Leia ao editar servicos/whatsapp ou a rota baileys. Regra de fila está em esteira.md."
tags: [spec, whatsapp]
---

# Spec: WhatsApp — V1

## Objetivo

Um processo local mantém a sessão do WhatsApp por QR e envia o que a esteira pedir, sem derrubar a sessão em erro passageiro.

## Invariantes

- Código em `servicos/whatsapp/src/index.ts`. Não importa `src/`. Fala com o painel por `APP_URL` e o segredo interno.
- Escuta em `WHATSAPP_HOST` (padrão `127.0.0.1`) e `WHATSAPP_PORT` (padrão 4320).
- Instância principal em `.sessao/`. Extra em `.sessao-<id>/`. Registro em `.instancias.json`. Espelho em `.espelho.json`. Essas pastas estão no `.gitignore`.
- Cache de grupos em memória, TTL 5 minutos, aquecido ao conectar.
- Pedido sem segredo não entra. O painel chama com `cabecalhosWhatsapp()`.
- Queda registrada em `dados/whatsapp-quedas.log`. Erro desconhecido do servidor do WhatsApp não apaga a sessão. “Saiu pelo celular” é conferido antes de apagar.
- `npm run tudo` reinicia esse processo se ele morrer (espera crescente até 60 s). No Mac, `caffeinate` segura o sono salvo `PEGA_DEIXAR_DORMIR=1`.
- `npm run typecheck` da raiz não inclui esta pasta (`tsconfig` exclui `servicos`).

## Verificação

Subir com `npm run tudo` e olhar `GET` de status pela tela Conexões. Não peça QR novo para testar mudança que não mexe na sessão.

## Fora

Evolution e Z-API moram em `conexoes` + `disparador`, não neste processo. Eles passam por `fetchConexao`.
