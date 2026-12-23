# Plano de execução — VL Studio

## Restrições
- Trabalhar somente em `organizacao/multi-clientes` e dentro de `clientes/vl-studio/`.
- Preservar Izaine Sousa e o HTML histórico da raiz.
- Custo zero; não criar recursos pagos.
- Proteger credenciais e dados pessoais; nunca versionar secrets.
- Não publicar em produção sem build e validação de preview.

## Próximas etapas
1. Auditar código, scripts, dependências, Supabase e configuração de deploy.
2. Conferir autenticação, políticas RLS, Storage e permissões do painel administrativo.
3. Validar cadastro/edição de serviços, profissionais, horários, galeria e solicitações de agendamento.
4. Verificar responsividade e fidelidade visual às referências fornecidas.
5. Executar testes, type-check e build; corrigir falhas.
6. Validar configuração de publicação e preview sem alterar produção prematuramente.
7. Atualizar ficha operacional e este status.

## Segurança
Não executar migrações destrutivas, alterar usuários reais ou relaxar RLS para facilitar testes. Usar dados de teste isolados quando possível.
