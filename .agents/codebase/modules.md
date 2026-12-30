---
type: Map
title: "Módulos e arquivos"
description: "REGRA DE ROTEAMENTO: Leia para achar o arquivo do módulo. Não carregue as specs junto; abra só a spec do id."
tags: [codebase]
---

# Módulos → arquivos

O id é estável. Spec em [specs/modules/](../specs/modules/index.md). Dependências em [CAPABILITY_MAP.md](../specs/CAPABILITY_MAP.md).

| Id | Responsabilidade | Arquivos principais | Spec |
| --- | --- | --- | --- |
| `sessao` | Instalar, login, termos, conta | `src/lib/auth.ts`, `src/lib/termos.ts`, `src/middleware.ts`, `src/app/entrar/`, `src/app/instalar/`, `src/app/termos/`, `src/app/api/auth/`, `src/app/(painel)/conta/` | [sessao](../specs/modules/sessao.md) |
| `persistencia` | Arquivo SQLite e ids | `src/lib/db.ts`, `src/lib/db-v3.ts`, `src/lib/db-v4.ts` | [persistencia](../specs/modules/persistencia.md) |
| `leitura` | Preço, cupom no texto, nota, nicho | `src/lib/preco.ts`, `src/lib/parser.ts`, `src/lib/nota-oferta.ts`, `src/lib/nichos.ts` | [leitura](../specs/modules/leitura.md) |
| `afiliado` | Loja, tag, troca de link | `src/lib/afiliado.ts`, `src/lib/shopee-api.ts`, `src/lib/mercado-livre.ts`, `src/lib/mercado-livre-sessao.ts`, `src/lib/navegador-local.ts` | [afiliado](../specs/modules/afiliado.md) |
| `coleta` | Fontes, RSS, Telegram público, foto | `src/lib/coletor.ts`, `src/lib/telegram-publico.ts`, `src/lib/scraper-og.ts`, `src/lib/religar-links.ts`, `src/lib/fila-foto.ts`, `src/lib/fila-foto-job.ts`, `src/app/api/fontes/` | [coleta](../specs/modules/coleta.md) |
| `esteira` | Fila por grupo e disparo | `src/lib/grupos.ts`, `src/lib/disparador.ts`, `src/lib/automacao.ts`, `src/app/(painel)/fila/`, `src/app/api/fila/`, `src/app/api/ofertas/` | [esteira](../specs/modules/esteira.md) |
| `whatsapp` | Baileys, QR, instâncias | `servicos/whatsapp/src/index.ts`, `src/app/api/whatsapp/baileys/route.ts` | [whatsapp](../specs/modules/whatsapp.md) |
| `redes` | Buffer, texto, arte, regras | `src/lib/buffer.ts`, `src/lib/texto-redes.ts`, `src/lib/regras-redes.ts`, `src/lib/regras-redes-canais.ts`, `src/lib/arte-story.tsx`, `src/components/redes/`, `src/app/(painel)/redes/` | [redes](../specs/modules/redes.md) |
| `rastreio` | Sub-id, vendas, link curto, bio | `src/lib/rastreio.ts`, `src/lib/rastreio-link.ts`, `src/lib/link-proprio.ts`, `src/app/l/[codigo]/route.ts`, `src/app/bio/route.ts`, `src/app/ir/[id]/route.ts` | [rastreio](../specs/modules/rastreio.md) |
| `cupons` | Radar, arte, relato da vitrine | `src/lib/cupom-arte.ts`, `src/lib/cupom-padrao-server.ts`, `src/app/api/cupons/`, `src/app/(painel)/cupons/` | [cupons](../specs/modules/cupons.md) |
| `crm` | Pedidos VIP | `src/lib/db-v3.ts` (`crm_contatos`), `src/app/api/crm/`, `src/app/(painel)/crm/` | [crm](../specs/modules/crm.md) |
| `monitor` | Alvo de preço | `src/lib/db-v4.ts`, `src/app/api/monitor/`, `src/app/(painel)/monitor/` | [monitor](../specs/modules/monitor.md) |
| `cascata` | Convites em sequência | `src/lib/db-v3.ts` (`grupos_cascata`), `src/app/entrar/[slug]/route.ts`, `src/app/(painel)/cascata/` | [cascata](../specs/modules/cascata.md) |
| `api-v1` | Token para extensão e automação externa | `src/lib/api-tokens.ts`, `src/app/api/v1/` | [api-v1](../specs/modules/api-v1.md) |
| `painel` | Casca visual do operador | `src/app/(painel)/layout.tsx`, `src/components/layout/`, `src/app/globals.css`, `src/app/(painel)/page.tsx` | [painel](../specs/modules/painel.md) |
| `operacao` | Subir processos e rede interna | `scripts/tudo.mjs`, `scripts/build.mjs`, `scripts/resetar-conta.mjs`, `instalar.sh`, `instalar.bat`, `next.config.ts`, `src/instrumentation.ts`, `src/instrumentation-node.ts`, `src/lib/segredo-interno.ts`, `src/lib/rede-segura.ts` | [operacao](../specs/modules/operacao.md) |

`src/app/(painel)/marcas/`, `conexoes/`, `fontes/`, `ofertas/`, `vitrine/` e `pedagio/` ficam no módulo da tabela acima que é dono da regra (`afiliado`, `esteira`, `coleta`, `rastreio`, `painel`). A página não vira módulo só porque tem rota.
