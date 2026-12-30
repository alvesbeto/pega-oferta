# Regras por escopo

Abra uma linha. A regra diz o que fazer; o mapa de arquivos está em [codebase/](../codebase/index.md).

- [00-boundaries.md](00-boundaries.md) — Always / Ask / Never e o que não trazer de outro repositório.
- [01-architecture.md](01-architecture.md) — para onde vai código novo e a ordem entre processos.
- [02-conventions.md](02-conventions.md) — TypeScript, português, preço, id e imports. Abra antes de editar `src/`.
- [03-testing.md](03-testing.md) — comandos e o que cada suíte cobre.
- [04-security.md](04-security.md) — login, token, rede e segredo. Abra ao tocar `src/middleware.ts`, `src/lib/auth.ts`, `src/lib/rede-segura.ts` ou `src/lib/segredo-interno.ts`.
