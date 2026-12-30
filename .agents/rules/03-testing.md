---
type: Rule
title: "Testes e verificação"
description: "REGRA DE ROTEAMENTO: Leia antes de concluir uma mudança em src/lib ou tests/. Comandos completos, não só o nome da ferramenta."
tags: [test]
---

# Testes e verificação

Não há PHPUnit, Vitest nem Playwright no app. O runner é `node:test`.

| Comando | Quando |
| --- | --- |
| `npm test` | Função pura coberta em `tests/*.test.mjs` |
| `npm run typecheck` | Qualquer `.ts` / `.tsx` em `src/` |
| `npm run dev` | Conferir página. Sobe só o Next em `127.0.0.1` |
| `npm run tudo` | Web + WhatsApp + coletor de 20 s. Use quando a mudança cruza os processos |
| `npm run build` | Mudança de rota, `next.config.ts` ou código que só quebra no build |

`npm test` expande para:

```bash
node --experimental-strip-types --test "tests/*.test.mjs"
```

## O que cada arquivo cobre

| Teste | Módulo |
| --- | --- |
| `tests/preco.test.mjs` | `src/lib/preco.ts` — frete, parcela, "de/por" |
| `tests/nota-e-nichos.test.mjs` | `src/lib/nota-oferta.ts`, `src/lib/nichos.ts` |
| `tests/texto-redes.test.mjs` | `src/lib/texto-redes.ts` |
| `tests/telegram-publico.test.mjs` | `src/lib/telegram-publico.ts` |
| `tests/rastreio.test.mjs` | `src/lib/rastreio-link.ts` |
| `tests/seguranca.test.mjs` | `src/lib/rede-segura.ts` e trechos de bloqueio |
| `tests/imagem-publica.test.mjs` | `src/lib/imagem-oferta-publica-ids.ts` — `/i` e `/o` sem `/api` |
| `tests/mercado-livre-sessao.test.mjs` | `src/lib/mercado-livre-sessao.ts` — cofre de cookie, presença de `ssid` e Chrome do Playwright |

Teste novo de função pura segue o mesmo formato: `node:test`, `node:assert/strict`, import relativo `../src/lib/<arquivo>.ts`. Caso de preço ou cupom entra como linha de tabela, com o relato que motivou a regra num comentário curto.

## O que estes testes não pegam

Envio real, Baileys, Buffer, Shopee e Mercado Livre no Chrome. Isso se confere com modo teste ligado e, se a tarefa for de tela, no navegador em `http://127.0.0.1:3000`.

`servicos/whatsapp` está fora do `tsconfig` da raiz. Não espere `npm run typecheck` cobrir esse processo.
