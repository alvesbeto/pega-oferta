---
type: Rule
title: "Segurança do painel local"
description: "REGRA DE ROTEAMENTO: Leia ao editar middleware, auth, tokens, rede-segura, segredo interno ou qualquer rota que saia da máquina."
tags: [security]
---

# Segurança

O painel é de um operador, na máquina dele. A ameaça tratada no código é outra origem na rede (Wi-Fi, VPS com porta aberta) e o servidor buscando endereço interno.

## API

`src/middleware.ts` nega `/api` sem credencial.

| Pedido | Passa se |
| --- | --- |
| Host | `localhost`, `127.0.0.1`, `::1`, host de `NEXT_PUBLIC_APP_URL` ou item de `PEGA_HOSTS_PERMITIDOS` |
| Processo local | cabeçalho `x-pega-segredo` igual ao segredo interno |
| `/api/v1/*` | `Authorization: Bearer` válido (`po_live_...` ou `PEGA_OFERTA_API_KEY`) |
| Navegador, método inseguro | Origin no conjunto de hosts e `Content-Type: application/json` |
| Sem login | só `GET`/`POST /api/auth` e `POST /api/cupons/:id/reportar` |
| Resto | cookie `po_sessao` de `src/lib/auth.ts` |

Não abra exceção nova no middleware sem spec do módulo `sessao` ou `api-v1`.

## Rede e segredo

- `fetchSeguro` em `src/lib/rede-segura.ts` recusa IP privado e de link-local. Evolution ou Z-API na rede do operador só com `PEGA_PERMITIR_ENDPOINT_LOCAL=1`.
- Token salvo volta mascarado (`••••` + final). `ehMascara` impede gravar a máscara por cima do segredo.
- Arquivo do banco e `dados/segredo-interno` ficam em modo `0600` quando a plataforma permite.
- Next e WhatsApp escutam em `127.0.0.1` por padrão (`WHATSAPP_HOST`, scripts `dev`/`start`).

## Sessão

- Senha errada 8 vezes trava o e-mail por 15 minutos (`loginTravado`).
- Trocar a senha encerra as outras sessões.
- Cookie `Secure` quando a URL pública é HTTPS.

## O que não registrar

Senha, token de afiliado, chave Buffer, App Secret Shopee, conteúdo de `dados/segredo-interno`, pasta `.sessao` do Baileys. Nomeie a variável de ambiente; não copie o valor.
