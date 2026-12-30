---
type: Concept
title: "Arquitetura do pega-oferta"
description: "REGRA DE ROTEAMENTO: Leia ao decidir processo, banco ou pasta nova. Para o caminho de um arquivo, use codebase/modules.md."
tags: [architecture, stack]
---

# Arquitetura

Aplicação única na máquina do afiliado. Versão declarada em `package.json`: 1.4.1. Licença MIT.

## Stack observada

| Peça | Onde |
| --- | --- |
| Next.js 15, React 19, TypeScript 5.8 | `src/` |
| Tailwind 4 | `src/app/globals.css`, `postcss.config.mjs` |
| SQLite via `node:sqlite` (`DatabaseSync`) | `dados/pega-oferta.db` |
| Zod 4 | dependência; validação local nas libs |
| Playwright Core | foto do Mercado Livre no Chrome local |
| Sharp | arte de cupom e story |
| Baileys | `servicos/whatsapp` (processo separado, porta 4320) |

Não há Postgres, Redis, fila externa nem monorepo de pacotes.

## Processos

```text
scripts/tudo.mjs
  ├─ next (127.0.0.1:3000)  → painel, /api, timers em instrumentation-node.ts
  ├─ servicos/whatsapp      → QR, grupos, envio Baileys (127.0.0.1:4320)
  └─ coletor a cada 20s     → POST /api/fontes/coletar com x-pega-segredo
```

`npm run dev` sobe só o Next. `npm run tudo` sobe os três. `npm run producao` exige `.next/BUILD_ID`.

O Next em produção e em desenvolvimento escuta em `127.0.0.1` (`package.json`). Na frente, o operador coloca proxy HTTPS; isso está no README, não neste processo.

## Banco

Um arquivo. `getDb()` cria as tabelas base. `getDbV3()` e `getDbV4()` acrescentam tabelas no mesmo arquivo, em cadeia (`getDbV4` chama `getDbV3`). `getDbGrupos()` altera `grupos_auto` e a esteira. Migração é `CREATE TABLE IF NOT EXISTS` e `ALTER TABLE` ignorado se a coluna já existe. Chave de “já migrei” fica em `configuracoes`.

Pasta de dados: `PEGA_DADOS_DIR` ou `./dados`. O mesmo diretório guarda `segredo-interno` e o perfil do Chrome do Mercado Livre.

## Direção

`src/app` → `src/lib` → `node:sqlite` e HTTP externo.

`servicos/whatsapp` não importa `src/`. Contrato entre eles: HTTP em `127.0.0.1` e o segredo.

Extensão Chrome (`extensao-chrome/`) fala com `/api/v1` por token. Não é o painel.
