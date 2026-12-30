---
type: Map
title: "Tabelas e arquivos de dados"
description: "REGRA DE ROTEAMENTO: Leia antes de criar tabela ou ler dados fora do SQLite. Não carregue para regra de preço."
tags: [codebase, data]
---

# Dados

Arquivo: `$PEGA_DADOS_DIR/pega-oferta.db` ou `dados/pega-oferta.db`. WAL. `foreign_keys = ON`. Modo `0600` no arquivo quando o SO deixa.

Quem cria a tabela é a função da primeira coluna. Não abra o banco por outro caminho.

| Tabela | Criada em | Conteúdo |
| --- | --- | --- |
| `marcas` | `getDb` | Tags e template |
| `fontes` | `getDb` | URL, tipo, intervalo. Coluna `nicho` entra em `getDbGrupos` |
| `ofertas` | `getDb` | Produto e status (`nova`, `aprovada`, `enviada`, `descartada`, `pendente_foto`). Colunas `nichos` e `origem_label` entram depois |
| `conexoes` | `getDb` | Telegram, Evolution, Z-API, Baileys, webhook |
| `envios` | `getDb` | Tentativa de disparo |
| `configuracoes` | `getDb` | Chave/valor. Inclui modo teste, travas, flags de migração, Buffer |
| `grupos_cascata`, `cliques_cascata` | `getDbV3` | Convites |
| `crm_contatos` | `getDbV3` | Pedidos VIP |
| `cupons` | `getDbV3` | Radar |
| `historico_precos` | `getDbV3` | Preço por `hash_dedup` |
| `monitores_preco`, `automacao_log` | `getDbV4` | Alvo e log do piloto |
| `grupos_auto`, `grupo_esteira` | `getDbGrupos` | Fila por JID |
| `usuarios` | `getDbAuth` | Uma conta: nome, e-mail, `senha_hash` (scrypt `salt:hash`) |
| `api_tokens` | `getDbTokens` | Coluna `token` é o segredo `po_live_...`. A listagem não seleciona essa coluna; devolve `prefixo` como `token_preview` |
| `rastreio_destinos` | `src/lib/rastreio.ts` | Tag Amazon, etiqueta ML e sub-id por destino |
| `vendas` | `src/lib/rastreio.ts` | Venda sincronizada (Shopee e Awin), valor e comissão em reais |
| `links_curtos` | `src/lib/link-proprio.ts` | Código curto → oferta, jid e URL já gravada |
| `cliques` | `src/lib/link-proprio.ts` | Clique do link curto. Id numérico `AUTOINCREMENT`; exceção ao `gerarId` |

Sessão do painel não é tabela: cookie `po_sessao` assinado com `configuracoes.auth_secret`, validade 30 dias, invalidado quando a senha muda. Aceite dos termos é `configuracoes.termos_versao_aceita` comparado a `TERMOS_VERSAO` em `src/lib/termos.ts`. A trava de 8 senhas erradas vive na memória do processo (`errosLogin`), não no banco.

Fora do SQLite, e fora do git:

| Caminho | O que é |
| --- | --- |
| `dados/segredo-interno` | Segredo dos processos |
| `dados/mercado-livre/` | Perfil do Chrome |
| `dados/whatsapp-quedas.log` | Quedas do Baileys |
| `servicos/whatsapp/.sessao*` | Credencial WhatsApp |
| `servicos/whatsapp/.espelho.json`, `.instancias.json` | Espelho e instâncias |

`localStorage` do navegador (`pega-oferta:menu`, `pega-oferta:pedagio`) não é backup de servidor.
