---
type: Rule
title: "Convenções de código"
description: "REGRA DE ROTEAMENTO: Leia ao editar TypeScript ou TSX em src/. Não carregue para texto de spec."
tags: [typescript, conventions]
---

# Convenções

Node `>=22.5`, `"type": "module"`, TypeScript strict, alias `@/*` → `src/*`. Tailwind 4 em `src/app/globals.css`. Zod está no `package.json`; o código de domínio valida na função, no estilo de `validarRegras` em `src/lib/regras-redes.ts`.

## Nomes

- Função, tipo e arquivo de domínio em português: `extrairPrecos`, `dispararOferta`, `grupos.ts`.
- Coluna SQLite em snake_case: `preco_antigo`, `criado_em`, `hash_dedup`.
- Rótulo de interface pode ter acento (`Visão geral`). Comentário e erro de servidor do arquivo vizinho muitas vezes não têm. Siga o arquivo que você edita.
- Não renomeie símbolo português para inglês.

## Preço, data e id

- Preço é real em reais (`99.9` significa R$ 99,90), coluna `REAL`. Não grave centavos.
- `formatarMoeda` em `src/lib/afiliado.ts` formata para a pessoa.
- Data persistida é string ISO (`new Date().toISOString()`).
- Janela de envio e dia do limite usam `PEGA_FUSO` ou `America/Sao_Paulo`.
- Id novo: `gerarId("prefixo")` → `prefixo_` + 10 hex. Não troque por UUID na API.

## Exemplo (leitura de preço, testável sem banco)

```ts
export function parseNumeroBR(str: string): number {
  const limpo = str.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const n = Number(limpo);
  return Number.isFinite(n) ? n : 0;
}
```

Função pura no topo do arquivo, sem classe e sem framework. O teste correspondente importa o `.ts` direto em `tests/preco.test.mjs`.

## Imports e cliente

- `import` no topo. `src/lib/db-v4.ts` hoje importa `getDbV3` no meio do arquivo; não copie esse arranjo.
- `"use client"` só no componente que usa estado, efeito ou evento.
- Página do painel que lê o banco é Server Component, com `export const dynamic = "force-dynamic"` quando os dados não podem ser cacheados.

## O que não fazer no meio de uma correção

- Não introduza `else` novo se o arquivo resolve com retorno antecipado.
- Não deixe `console.log` de depuração. Log que já existe no coletor e nos envios fica.
- Não envolva `src/lib` em camada HTTP.
