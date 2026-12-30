---
type: Spec
title: "Contrato técnico — V1"
description: "REGRA DE ROTEAMENTO: Leia para comando, processo, porta e variável. Não cole valor de segredo."
tags: [spec, tech]
---

# Spec técnica — V1

## Comandos

Na raiz do repositório:

```bash
npm run dev          # next dev -H 127.0.0.1
npm run build        # next build; se o cache do webpack quebrar, limpa .next e tenta de novo
npm run start        # next start -H 127.0.0.1
npm run tudo         # web + WhatsApp + coletor 20s
npm run producao     # build e tudo.mjs --producao
npm run typecheck    # tsc --noEmit
npm test             # node --experimental-strip-types --test "tests/*.test.mjs"
npm run resetar-conta
```

WhatsApp, na primeira vez: `cd servicos/whatsapp && npm install`. Sem `node_modules`, `tudo.mjs` avisa e segue sem esse processo.

## Processos e portas

| Processo | Porta padrão | Variável |
| --- | --- | --- |
| Next | 3000 em `127.0.0.1` | `APP_URL` (o coletor usa; padrão `http://127.0.0.1:3000`) |
| Baileys | 4320 em `127.0.0.1` | `WHATSAPP_HOST`, `WHATSAPP_PORT`, `WHATSAPP_URL` |

Timers do Next: piloto 30 s, envios 20 s, religar link 60 s, fila de foto 180 s (`src/instrumentation-node.ts`). Coletor 20 s fica em `scripts/tudo.mjs` e chama `GET /api/fontes/coletar?automatico=1` com `x-pega-segredo`.

## Variáveis (nome, não valor)

| Nome | Efeito |
| --- | --- |
| `PEGA_DADOS_DIR` | Pasta do banco, do segredo e do perfil do Mercado Livre |
| `PEGA_SEGREDO_INTERNO` | Substitui o arquivo `dados/segredo-interno` |
| `PEGA_FUSO` | Janela e meia-noite do limite. Padrão `America/Sao_Paulo` |
| `PEGA_HOSTS_PERMITIDOS` | Hosts extras além de localhost |
| `NEXT_PUBLIC_APP_URL` | Host público permitido e cookie `Secure` se for `https://` |
| `PEGA_PERMITIR_ENDPOINT_LOCAL` | `1` deixa Evolution/Z-API em IP privado |
| `PEGA_OFERTA_API_KEY` | Aceita como token da `/api/v1` |
| `WHATSAPP_TOKEN` | Se vazio, o serviço usa o segredo interno |
| `PEGA_ML_BROWSER`, `PEGA_ML_HEADLESS` | Chrome da foto do Mercado Livre |
| `PEGA_DEIXAR_DORMIR` | `1` não chama `caffeinate` no Mac |
| `PEGA_PRODUCAO` | `1` equivale a `tudo.mjs --producao` |

## Contratos que o código já fixa

- Preço `REAL` em reais. Id `gerarId`. Data ISO.
- `LOJAS_OFICIAIS` = Amazon, Mercado Livre, Shopee, AliExpress.
- Link curto não embrulha Amazon (`encurtarSeLigado`).
- `GET /l/[codigo]` só redireciona URL já gravada. `codigo=ping` responde texto `pega-ok`.
- Modo teste grava `simulado` e não envia.
- Resposta de erro da API: `{ erro: string }` com status HTTP. Texto em português.

## Verificação

Função pura: `npm test`. Tipo: `npm run typecheck`. Tela: `npm run dev` e o fluxo no navegador. Envio: modo teste, sem desligar a trava “para ver”.
