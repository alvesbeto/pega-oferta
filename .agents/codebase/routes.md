---
type: Map
title: "Rotas"
description: "REGRA DE ROTEAMENTO: Leia para achar página ou route.ts. Não carregue para mudar uma função de src/lib sem rota."
tags: [codebase, routes]
---

# Rotas

Painel autenticado exige conta instalada, sessão e termos aceitos (`src/app/(painel)/layout.tsx`). Middleware de [rules/04-security.md](../rules/04-security.md) cobre só `/api`.

## Páginas

| Rota | Quem vê | Módulo |
| --- | --- | --- |
| `/instalar`, `/instalar/[passo]` | Sem conta | `sessao` |
| `/entrar` | Login | `sessao` |
| `/termos` | Conta sem aceite | `sessao` |
| `/` | Painel, visão geral | `painel` |
| `/fontes` | Painel | `coleta` |
| `/ofertas` | Painel | `esteira` |
| `/fila`, `/fila/redes` | Painel | `esteira`, `redes` |
| `/cascata` | Painel, “Meus Grupos” | `cascata` |
| `/redes` | Painel | `redes` |
| `/rastreamento` | Painel | `rastreio` |
| `/cupons` | Painel | `cupons` |
| `/crm` | Painel | `crm` |
| `/monitor` | Painel | `monitor` |
| `/conexoes` | Painel | `esteira` |
| `/marcas` | Painel, contas de afiliado | `afiliado` |
| `/vitrine` | Pública (link também no menu) | `painel` |
| `/o/[id]` | Oferta enviada, sem login (landing + `og:image`) | `painel` |
| `/pedagio` | Painel, estado no `localStorage` | `painel` |
| `/conta` | Painel | `sessao` |

## HTTP fora do menu

| Rota | Função | Módulo |
| --- | --- | --- |
| `GET /ir/[id]` | Redireciona para `url_afiliado` e soma clique na oferta | `rastreio` |
| `GET /i/[id]` | Foto da oferta enviada (proxy público, sem `/api`) | `painel` |
| `GET /l/[codigo]` | Link curto. `ping` responde `pega-ok`. Destino só o que está gravado | `rastreio` |
| `GET /bio` | Ofertas enviadas ao Instagram | `rastreio` |
| `GET /entrar/[slug]` | Escolhe grupo da cascata e registra clique | `cascata` |

## API do painel

Handlers em `src/app/api/**/route.ts`. Agrupamento:

| Prefixo | Módulo |
| --- | --- |
| `/api/auth`, `/api/termos` | `sessao` |
| `/api/config`, `/api/marcas` | `afiliado` + config de operação em `db.ts` |
| `/api/fontes`, `/api/parser` | `coleta`, `leitura` |
| `/api/ofertas`, `/api/fila`, `/api/grupos`, `/api/conexoes`, `/api/automacao` | `esteira` |
| `/api/whatsapp/baileys` | `whatsapp` |
| `/api/redes`, `/api/buffer` | `redes` |
| `/api/rastreamento` | `rastreio` |
| `/api/cupons` | `cupons` |
| `/api/crm` | `crm` |
| `/api/monitor` | `monitor` |
| `/api/cascata` | `cascata` |
| `/api/tokens` | `api-v1` |
| `/api/afiliados/shopee`, `/api/afiliados/mercadolivre` | `afiliado` |
| `/api/limpar-dados`, `/api/extensao` | `operacao`, `api-v1` |

## API com token

`src/app/api/v1/`: `ofertas`, `cupons`, `disparar`, `grupos`, `status`. Escopos padrão na criação do token: `ofertas,cupons,disparar,grupos` (`src/lib/api-tokens.ts`).
