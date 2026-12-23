# Plano de execução — projetos de clientes

## Regras permanentes
- Branch: `organizacao/multi-clientes`; nunca alterar `main`.
- Manter isolamento por pasta de cliente.
- Preservar o HTML raiz histórico e os projetos existentes.
- Custo zero obrigatório; sem upgrades, créditos ou recursos com cobrança.
- Não publicar em produção sem verificar build, variáveis, deploy e impacto.

## Etapas
1. Manter a governança central e um status por cliente.
2. Auditar separadamente cada projeto: código, dependências, variáveis necessárias (sem ler/expor segredos), backend, hospedagem, testes e estado publicado.
3. Reconciliar documentação antiga com o código e serviços realmente ativos.
4. Priorizar correções que afetam funcionamento, segurança, dados e experiência mobile.
5. Implementar em pequenos lotes, testar e revisar.
6. Preparar publicação e validar preview antes de alterar produção.
7. Atualizar documentação operacional e ficha do site.

## Projetos conhecidos
- Izaine Sousa: há README e especificação; parte da documentação está desatualizada em relação às informações mais recentes do trabalho. Auditar código e configuração antes de usar os dados antigos.
- VL Studio: README registra aplicação com Supabase e painel administrativo; validar configuração e estado real antes de qualquer publicação.
- Novos clientes: criar pasta isolada, README, especificação, plano, status e instruções locais sem copiar credenciais.

## Critério de conclusão
Registrar alterações, comandos, resultados de build/testes, URLs de preview/publicação quando verificadas, pendências e próximos passos. Não declarar deploy funcional sem teste.
