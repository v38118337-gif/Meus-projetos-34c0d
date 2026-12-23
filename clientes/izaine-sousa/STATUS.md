# Estado atual — Izaine Sousa

## Contexto confirmado
- Projeto de cliente dentro de `clientes/izaine-sousa/`.
- Site publicado anteriormente em https://izainesousa.netlify.app/.
- Usuário informou que o projeto utiliza Supabase Auth e dados no Supabase.
- Trabalho recente envolve edição de textos e organização de imagens/arquivos da build `dist`.
- O usuário relatou que algumas URLs diferentes podem apontar para a mesma foto, usada em contextos distintos (galeria e serviços).

## Estado desta auditoria
- Documentos de referência lidos: README e ESPECIFICACAO.
- A documentação existente contém informações antigas sobre ausência de Supabase e pendências de deploy; elas não devem ser tratadas como estado atual sem inspeção do código e dos serviços.
- Código/build/testes: ainda não auditados nesta rodada.
- Deploy: não alterado.
- Dados Supabase: não alterados.
- Nenhuma publicação realizada.

## Próxima tarefa
Auditar a estrutura atual e identificar exatamente quais arquivos compõem a aplicação e a build; em seguida, verificar os recursos de edição de textos e o mapeamento de imagens, executar build e registrar resultados reais.

## Pendências
- Confirmar configuração atual do Netlify e o diretório de publicação.
- Confirmar integrações Supabase usadas no código sem expor secrets.
- Verificar se o editor administrativo de textos está completo e se a build entregue contém os arquivos esperados.
