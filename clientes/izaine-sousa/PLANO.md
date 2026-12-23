# Plano de execução — Izaine Sousa

## Restrições
- Trabalhar somente em `organizacao/multi-clientes`.
- Alterar apenas `clientes/izaine-sousa/`; preservar o HTML histórico da raiz e os demais clientes.
- Custo zero; não ativar serviços pagos.
- Preservar originais de imagens e dados; não versionar credenciais.
- Antes de publicar, validar build e deploy/preview.

## Próximas etapas
1. Auditar o código atual, package scripts, configuração Netlify e integrações Supabase realmente usadas.
2. Comparar a documentação histórica com o estado atual informado pelo usuário e corrigir divergências confirmadas.
3. Revisar o fluxo administrativo de edição de textos, imagens e serviços sem criar sistemas duplicados.
4. Validar que imagens repetidas por URL correspondem ao mesmo arquivo/conteúdo e que cada uso está correto.
5. Executar type-check, build e testes existentes; corrigir erros sem enfraquecer verificações.
6. Validar a pasta `dist` e o processo de publicação, sem alterar produção antes de verificar o resultado.
7. Atualizar ficha do site e este status.

## Regra de segurança
Não alterar schema, políticas RLS, usuários, buckets ou dados de produção sem auditoria específica e plano de rollback.
