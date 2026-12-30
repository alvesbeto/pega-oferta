---
type: Concept
title: "Glossário do código"
description: "REGRA DE ROTEAMENTO: Leia quando o nome de uma entidade estiver ambíguo. Use estes termos em spec, ADR e código novo."
tags: [glossary]
---

# Glossário

Termos como estão no código. Não troque por `user`, `order` ou `client`.

| Termo | Significado no código |
| --- | --- |
| Marca | Conta de afiliado do operador. Tags de loja e template de mensagem. Tabela `marcas`. Tela `/marcas`. |
| Fonte | De onde a oferta entra: RSS, manual, espelho de WhatsApp, webhook, canal público do Telegram. Tabela `fontes`. |
| Oferta | Produto já lido: título, loja, preços, cupom, URL original, URL com tag, `hash_dedup`, status. |
| Status da oferta | `nova`, `aprovada`, `enviada`, `descartada`. `exemplo = 1` é demonstração e sai da lista. |
| Loja oficial | `amazon`, `mercadolivre`, `shopee`, `aliexpress` (`LOJAS_OFICIAIS`). Só essas vão para grupo. `awin` existe na tag e no rastreio; `outra` não dispara. |
| Tag | Identificador de afiliado da marca na loja. Mercado Livre exige formato conferido por `erroTagMercadoLivre`. |
| Nicho | Classificação por palavras do título. Ids em `src/lib/nichos.ts`: `tech`, `celulares`, `games`, `casa`, `beleza`, `moda`, `fitness`, `bebes`, `brinquedos`, `pet`, `mercado`, `ferramentas`, `auto`, `livros`, `viagem`. |
| Grupo | Destino de WhatsApp na esteira. Tabela `grupos_auto`, chave `jid`. Modo `manual` ou `auto`. |
| Esteira | Fila daquele grupo. Tabela `grupo_esteira`: `fila`, `enviada`, `descartada`. `manual = 1` foi mexido pela pessoa. |
| Conexão | Canal antigo de envio: Telegram, Evolution, Z-API, Baileys, webhook. Tabela `conexoes`. |
| Envio | Registro de uma tentativa. Status `enviado`, `simulado`, `erro`, `bloqueado`. |
| Modo teste | `configuracoes.modo_teste`. Nada sai de verdade; o envio fica `simulado`. |
| Trava | Limite diário, intervalo, janela de horário. Envio manual da esteira passa por cima; o automático não. |
| Cupom | Código de desconto (`cupons`) ou o texto extraído da mensagem. Relato da vitrine incrementa `reportes_expirado`. |
| Pedido VIP | Contato do CRM (`crm_contatos`) com desejo de produto e preço teto. |
| Monitor | Alvo de preço (`monitores_preco`). Status `monitorando`, `alvo_atingido`, `erro`. |
| Cascata | Campanha de convites (`grupos_cascata`). Rota pública `/entrar/[slug]`. Não é a esteira. |
| Buffer | Conta da API Buffer. Destino da esteira com jid `buffer:<id>`. |
| Link próprio | Encurtador opcional no domínio do operador. Rota `/l/[codigo]`. Amazon não entra. |
| Bio | Página `/bio` com ofertas que foram para Instagram. |
| Vitrine | Página pública `/vitrine`. |
| Pedágio | Checklist no navegador (`localStorage`), não é tabela. |
| Segredo interno | Arquivo `dados/segredo-interno`. Cabeçalho `x-pega-segredo`. |
| Token de API | `po_live_...` para `/api/v1`. Não é a sessão do painel. |
