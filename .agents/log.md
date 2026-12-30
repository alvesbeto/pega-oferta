# Log

## 2026-12-23: Colar oferta volta a ler título e foto

A Shopee omite título e foto no HTML do Chrome; a leitura tenta a prévia do WhatsApp. A Amazon em `/dp/` às vezes devolve só o nome da loja; a leitura tenta `/gp/aw/d/`. Um captcha do Mercado Livre deixa de travar o Chrome logado, e a pendência de foto não descarta o produto só porque a página caiu na parede.

## 2026-12-23: Coletor automático sem POST e Chrome órfão do Mercado Livre

A coleta de 20 s passa a usar GET sem corpo, para o middleware Node não clonar o pedido e o Next não registrar `ECONNRESET` quando a conexão cai. RSS do Mercado Livre usa o mesmo Chrome logado. Chrome órfão do Playwright no perfil é encerrado antes de abrir de novo; a janela de login permanece.

## 2026-12-23: Build ignora o perfil do Chrome em dados/

O webpack do Next quebrava ao hashear o symlink absoluto `dados/mercado-livre/SingletonSocket`. O build deixa de percorrer `dados/` e, se o cache ainda falhar, limpa `.next` e tenta de novo.

## 2026-12-22: Foto e página pública da oferta

Rotas `GET /i/[id]` e `GET /o/[id]` para visitante sem sessão. SDD em `specs/features/imagem-publica-oferta.md` e entrada em `AGENTS.md`.

## 2026-12-17: AGENTS.md da raiz aponta para o SDD

`AGENTS.md` na raiz é um atalho para `.agents/AGENTS.md`. O texto do SDD continua só em `.agents/`.

## 2026-12-17: Bootstrap do SDD em .agents

Contexto de agent criado só em `.agents/`, no formato OKF (índice na raiz, um conceito por arquivo, links em vez de árvore).

Inspiração de formato: workspace `~/Documentos/dev/.agents` (roteador curto), FinqUI (specs PRODUCT/TECH, capability map, regras por escopo, skill de workflow) e Jarvis Finqia (mapa `codebase/` e agente de contexto). As regras de Laravel, DAO e centavos não entram: este repositório é Next.js + SQLite + serviço Baileys.

O conteúdo descreve o código que já existe (versão 1.4.1 no `package.json`). Nenhuma feature de produto foi implementada neste passo.
