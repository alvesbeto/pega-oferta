---
name: carregar-contexto
description: "Monta o contexto mínimo para uma tarefa no pega-oferta. Use antes de editar, quando a pergunta é onde fica a regra, qual spec ler, ou qual arquivo não abrir."
type: Skill
---

# Carregar contexto

Não implemente nesta skill. Entregue a lista curta e pare.

1. Escreva a tarefa em uma frase.
2. Ache o id em [codebase/modules.md](../../codebase/modules.md). Um id só, salvo se o mapa mostrar dependência direta.
3. Leia, nesta ordem, só o que existir para esse id:
   - `specs/modules/<id>.md`
   - a regra em [rules/index.md](../../rules/index.md) cujo escopo bate (convenção, teste ou segurança)
   - o ADR só se a spec ou a regra citar
4. Abra o arquivo de código citado pela spec, não a pasta inteira.
5. Responda com:
   - módulo
   - arquivos
   - invariante que a mudança não pode quebrar
   - comando de verificação
   - o que não ler

Glossário só se um nome estiver ambíguo: [constitution/ontology.md](../../constitution/ontology.md).
