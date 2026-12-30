---
type: Spec
title: "Operação — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar tudo.mjs, segredo interno, fetch seguro ou o boot do Next."
tags: [spec, operacao]
---

# Spec: Operação — V1

## Objetivo

Um comando sobe o painel, o WhatsApp e a coleta, e os processos se reconhecem sem abrir a API para a rede local.

## Invariantes

- `scripts/tudo.mjs` sobe o Next (`dev` ou `start` se `--producao` / `PEGA_PRODUCAO=1`) e o WhatsApp se `servicos/whatsapp/node_modules` existir. Produção sem `.next/BUILD_ID` sai com código 1.
- `instalar.sh` / `instalar.bat` apagam `.next` e compilam com `npm run build` antes de subir produção. O webpack não percorre `dados/` (perfil do Chrome com symlink absoluto) nem as sessões do WhatsApp. Se o cache do webpack quebrar com `WasmHash` / `reading 'length'`, `scripts/build.mjs` apaga `.next` e tenta de novo uma vez.
- Segredo: `PEGA_SEGREDO_INTERNO` ou arquivo `dados/segredo-interno` criado com `link` atômico e modo `0600`. Cabeçalho `x-pega-segredo`. Comparação com `iguaisSemVazarTempo`.
- `fetchSeguro` recusa IP privado, loopback e link-local, também depois de redirect. `fetchConexao` só libera isso com `PEGA_PERMITIR_ENDPOINT_LOCAL=1`. Coberto por `tests/seguranca.test.mjs`.
- O coletor de 20 s não roda dentro do Next. `tudo.mjs` dispara `GET /api/fontes/coletar?automatico=1` com o segredo interno. Os timers de piloto, envio, religar e fila de foto (180 s) não rodam dentro do `tudo.mjs`.
- `resetar-conta` é script local (`scripts/resetar-conta.mjs`), não uma rota anônima.
- `.env` e `dados/` sensíveis estão no `.gitignore`. Spec não ganha cópia deles.

## Arquivos

`scripts/tudo.mjs`, `scripts/build.mjs`, `scripts/resetar-conta.mjs`, `instalar.sh`, `instalar.bat`, `next.config.ts`, `src/instrumentation.ts`, `src/instrumentation-node.ts`, `src/lib/segredo-interno.ts`, `src/lib/rede-segura.ts`.

## Verificação

`npm test` para `seguranca.test.mjs`. Mudança no `tudo.mjs`: ler o processo que subiu no log `[tudo]` / `[coletor-20s]`, sem deixar o comando pendurado numa sessão de agent se o usuário não pediu para operar o servidor. Mudança no build ou no instalador: `npm run build` com `dados/mercado-livre/SingletonSocket` presente, sem deixar `instalar.sh` pendurado.

## Fora

systemd e pm2 como arquivo deste repositório. O README explica; o código só honra `PEGA_DADOS_DIR` quando o cwd não é a raiz.
