# Fluxo autônomo de desenvolvimento

Este padrão vale para todos os clientes atuais e futuros deste repositório.

## Ciclo padrão
1. Identificar o cliente e o objetivo.
2. Ler `AGENTS.md`, README, especificação, plano e status do cliente.
3. Verificar branch, estado do Git, deploy, serviços e testes.
4. Formular um plano curto com etapas verificáveis.
5. Implementar em alterações pequenas e isoladas.
6. Executar testes, build, revisão de segurança e validação visual quando disponíveis.
7. Corrigir regressões introduzidas.
8. Atualizar status, ficha operacional e documentação.
9. Preparar preview; publicar somente após verificar que a ação não compromete dados ou produção.

## Regra financeira
Custo zero é obrigatório. Não usar serviços, APIs, créditos, automações, upgrades ou recursos com cobrança. Verificar limites gratuitos antes de iniciar integrações. Se houver dúvida sobre cobrança, não ativar.

## Isolamento
Cada cliente possui código, variáveis, banco, armazenamento, documentação e configuração de deploy próprios. Não copiar secrets nem reutilizar recursos entre clientes sem validação de isolamento.

## Novo cliente
Criar pasta `clientes/<slug>/` com README, ESPECIFICACAO, PLANO e STATUS. Incluir apenas informações confirmadas; marcar pendências em vez de inventar dados.
