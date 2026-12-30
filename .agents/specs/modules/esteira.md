---
type: Spec
title: "Esteira — V1"
description: "REGRA DE ROTEAMENTO: Leia ao mudar fila, grupo, trava ou disparo. Baileys em si está em whatsapp.md."
tags: [spec, esteira]
---

# Spec: Esteira — V1

## Objetivo

Cada grupo recebe a própria fila. Oferta que não combina sai com motivo, e a próxima continua.

## Invariantes

- `grupos_auto.modo` é `manual` ou `auto`. Valores velhos `seguro` e `total` já foram migrados para `auto`.
- `grupo_esteira` é a fila daquele `jid`. Status `fila`, `enviada`, `descartada`. Linha com `manual = 1` não é apagada pela revisão automática de link.
- `motivoDescarte` tira da fila o que não tem tag (`MOTIVO_SEM_TAG`), não é loja oficial, ou foge de nicho, loja, preço ou desconto daquele grupo. Uma oferta ruim não trava as outras.
- Modo teste: `emModoTeste()` registra `simulado` e não chama o envio real. Vale para esteira, cupom, `/api/v1/disparar`, aviso VIP e ação de envio do Baileys.
- Travas do automático: `limite_diario`, `intervalo_segundos`, janela `horario_inicio`–`horario_fim` no fuso `PEGA_FUSO` (padrão Brasília), inclusive janela que cruza meia-noite. O limite zera à meia-noite desse fuso.
- Disparo manual na esteira passa por cima da trava. Continua no modo teste se ele estiver ligado.
- Vários números: a oferta do grupo sai pela instância daquele grupo, não por outro número.
- `rodadaDeEnvios` já roda a cada 20 s em `instrumentation-node.ts`. Não duplique o timer.
- Oferta `nova`, `aprovada` ou `pendente_foto` mais velha que `expirar_ofertas_horas` vira `descartada`. Descartada some depois de 7 dias (`expirarOfertasAntigas`).
- Oferta `pendente_foto` não entra em `grupo_esteira`, não aparece na fila do grupo e não dispara no painel nem em `/api/v1/disparar`.

## Arquivos

`src/lib/grupos.ts`, `disparador.ts`, `automacao.ts`, páginas `/fila` e `/ofertas`, rotas `/api/ofertas`, `/api/fila`, `/api/grupos`, `/api/conexoes`.

## Verificação

`npm run typecheck`. Comportamento de envio: modo teste ligado e a linha em `envios` com status `simulado`. Não desligue o modo teste para “provar” o WhatsApp.

## Fora

Texto e arte de rede social (`redes`). Conexão TCP do Baileys (`whatsapp`).
