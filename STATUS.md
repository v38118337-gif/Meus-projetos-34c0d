# Estado atual — projetos de clientes

## Repositório
- Branch de trabalho: `organizacao/multi-clientes`.
- A branch contém `clientes/izaine-sousa/`, `clientes/vl-studio/`, documentação geral, modelos e um `index.html` histórico na raiz.
- O README informa que o HTML da raiz foi preservado como referência.
- Nenhuma alteração em `main` está autorizada.

## Auditoria inicial
- Izaine Sousa: existem `README.md` e `ESPECIFICACAO.md`. O README contém pendências antigas sobre Supabase/Netlify que precisam ser comparadas ao código e ao estado atual informado pelo usuário. Não assumir que essas pendências continuam válidas.
- VL Studio: README descreve site institucional, painel Supabase, serviços, profissionais, horários, galeria e solicitações de agendamento. Confirmar no código e nas configurações antes de declarar funcionalidade testada.
- Documentação geral ainda é introdutória.

## Verificação desta rodada
- Árvore do repositório e documentos principais lidos.
- Build/testes: não executados nesta rodada.
- Deploys: nenhum alterado.
- Código dos sites: nenhuma alteração realizada.

## Próximas tarefas
1. Auditar documentação geral, modelos e workflows de deploy.
2. Fazer auditoria técnica independente de Izaine Sousa e VL Studio.
3. Atualizar status e ficha operacional de cada site com dados atuais verificados.
4. Corrigir documentação desatualizada sem sobrescrever requisitos ou conteúdo válido.
5. Executar builds e testes por projeto, sem cruzar arquivos ou credenciais.

## Bloqueios
- Não acessar, copiar ou versionar secrets.
- Não executar migrações de banco sem revisar impacto e estratégia de rollback.
- Não publicar produção sem validação de preview e configuração de deploy.
