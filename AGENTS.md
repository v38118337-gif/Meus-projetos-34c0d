# AGENTS.md — Repositório de projetos de clientes

## Organização e branches
- Cada cliente deve permanecer isolado em `clientes/<slug>/`.
- Desenvolvimento deste repositório ocorre exclusivamente em `organizacao/multi-clientes`.
- Nunca alterar `main`.
- Preservar o `index.html` da raiz e todos os projetos existentes.
- Alterações em um cliente não podem modificar arquivos de outro cliente.

## Custo zero
- Não ativar serviços pagos, APIs com cobrança, créditos, upgrades ou recursos com cobrança automática.
- Antes de sugerir uma integração, verificar se existe plano gratuito suficiente e se não há risco de cobrança.
- Nunca criar recursos pagos de hospedagem, banco, armazenamento, domínio ou automação.

## Segurança
- Nunca versionar senhas, tokens, chaves privadas, service_role, arquivos `.env` ou dados pessoais desnecessários.
- Usar variáveis de ambiente e políticas de acesso apropriadas.
- Não compartilhar bancos, buckets, credenciais ou contas entre clientes sem decisão explícita e isolamento seguro.
- Preservar originais e backups antes de migrações ou operações destrutivas.

## Fluxo autônomo
1. Ler este arquivo, README, especificação e documentação do cliente.
2. Confirmar branch, estado do deploy e arquivos diretamente relacionados.
3. Inspecionar o projeto e os testes antes de editar.
4. Planejar, implementar, testar, corrigir e documentar em ciclos pequenos.
5. Não publicar produção automaticamente; preparar e validar a versão, respeitando as configurações e o risco do deploy.
6. Atualizar o status global e o status do cliente afetado.

## Qualidade
- Não declarar pronto sem build/testes e evidência verificável.
- Não inventar dados comerciais, fotos, depoimentos, avaliações ou conteúdo de clientes.
- Respeitar acessibilidade, responsividade, desempenho, SEO e privacidade.
- Usar dependências gratuitas e mantidas; avaliar impacto antes de adicionar novas.
