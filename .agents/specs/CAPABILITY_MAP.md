---
type: Map
title: "Mapa de capacidades"
description: "REGRA DE ROTEAMENTO: Leia quando a tarefa cruza mais de um módulo. Para uma correção dentro de um módulo, abra só specs/modules/<id>.md."
tags: [spec, capabilities]
---

# Mapa de capacidades

Um módulo é uma capacidade que dá para testar sem reescrever as outras. O consumidor é o afiliado que opera o painel na própria máquina.

| Id | Responsabilidade | Depende de |
| --- | --- | --- |
| `operacao` | Sobe Next, WhatsApp e coletor; segredo e rede | — |
| `persistencia` | SQLite, id, configuração chave/valor | `operacao` |
| `sessao` | Conta, cookie, termos, middleware | `persistencia`, `operacao` |
| `leitura` | Preço, texto, nota, nicho | — |
| `afiliado` | Loja oficial, tag, link comissionado | `persistencia`, `operacao` |
| `coleta` | Fonte → oferta | `leitura`, `afiliado`, `persistencia` |
| `whatsapp` | Sessão Baileys e envio local | `operacao` |
| `esteira` | Fila por grupo e travas | `coleta`, `afiliado`, `whatsapp`, `persistencia` |
| `redes` | Buffer e regra do que vai para rede | `esteira`, `leitura` |
| `rastreio` | Identificação por canal, clique, bio | `afiliado`, `esteira` |
| `cupons` | Radar e relato público | `persistencia`, `sessao` |
| `crm` | Pedido VIP e aviso | `esteira`, `whatsapp` |
| `monitor` | Preço alvo | `afiliado`, `persistencia` |
| `cascata` | Convite público em sequência | `persistencia` |
| `api-v1` | Token para extensão e automação | `sessao`, `esteira`, `cupons` |
| `painel` | Menu, tema, visão geral | os módulos das telas |

## Ordem

1. `operacao` e `persistencia` (sem eles nada grava).
2. `sessao` e `leitura` (login e texto não dependem um do outro).
3. `afiliado`, depois `coleta` e `whatsapp`.
4. `esteira`. O resto (`redes`, `rastreio`, `cupons`, `crm`, `monitor`, `cascata`, `api-v1`, `painel`) entra em cima da esteira ou do banco, sem ciclo.

## Direção

- `leitura` não abre banco nem rede.
- `whatsapp` não importa `src/lib`.
- `painel` não inventa regra de tag; chama o módulo dono.
- `cascata` não é a esteira. “Meus Grupos” no menu é a cascata de convites.

## Fora deste mapa

Extensão Chrome (`extensao-chrome/`) consome `api-v1`. Não é módulo de UI do painel. Pedagio é estado do navegador, coberto por `painel`.
