# SPEC: 2026-11-27-impressao-relatorio-vendas.md

**Status:** implementada

## Descrição
Atualizar o componente de impressão de Relatórios de Vendas para incluir informações sobre garçons, conforme a expansão recente dos relatórios.

## Critérios de Aceitação
- [x] O relatório impresso exibe a seção de garçons com: Nome, Contas, Receita, Ticket Médio e Participação.
- [x] Testes automatizados verificam a renderização da nova seção.
- [x] A documentação reflete a funcionalidade atualizada.

## Verificação
- Executar `vitest` para confirmar que a alteração não quebrou os testes de impressão.
