# Robustez do sistema e Busca Rápida no Menu

**Data:** 2026-11-27
**Status:** rascunho
**Agent:** opencode/gemini-3.1-flash-lite
**SPEC derivada de:** nova
**Derroga:** n/a

> Preencher todos os campos antes de sair de `rascunho`.

---

## Contexto e problema

O sistema apresenta lacunas de teste e necessidade de melhoria na usabilidade para o operador:
1. Lacuna: Comanda vazia pode ser manipulada incorretamente.
2. Lacuna: Comanda não paga não está sendo tratada adequadamente nos relatórios financeiros.
3. Lacuna: Despesa negativa é aceita pelo sistema.
4. Lacuna: Item pausado do menu não tem restrição clara.
5. Necessidade: Busca rápida e filtro por categoria para agilizar o atendimento.

### Perguntas em aberto

- Nenhuma.

## Objetivo

Garantir a integridade dos dados através de validações nas lacunas identificadas e implementar a busca/filtro de menu.

## Escopo

- Implementar validações para comandas vazias, comandas não pagas em relatórios, valores de despesas e status de itens.
- Criar funcionalidade de busca e filtro por categoria no menu.

## Fora do escopo

- Reativar o backend ou alterar a arquitetura de persistência.

## Requisitos funcionais

- **RF-01:** Impedir abertura ou fechamento de comanda sem itens.
- **RF-02:** Relatório financeiro deve ignorar comandas não pagas.
- **RF-03:** Validar que o valor de uma despesa seja sempre positivo.
- **RF-04:** Impedir que itens pausados (available: false) sejam adicionados à comanda.
- **RF-05:** Busca rápida no cardápio por nome.
- **RF-06:** Filtro de itens do cardápio por categoria.

## Requisitos não funcionais

- N/A

## Regras de negócio

- **RN-01:** Despesa com valor <= 0 não é aceita.
- **RN-02:** Busca não diferencia maiúsculas de minúsculas.

## Critérios de aceitação verificáveis

- **CA-01:** Tentar adicionar item a comanda com item pausado deve disparar erro.
- **CA-02:** Relatório de vendas não deve listar comanda com status diferente de 'PAID'.
- **CA-03:** Criar despesa com valor negativo deve falhar.
- **CA-04:** Busca no menu deve retornar apenas itens que contêm o termo pesquisado.

## Cenários de teste

| # | Pré-condição | Passos | Resultado esperado |
|---|---|---|---|
| T-01 | Comanda existe | Tentar adicionar item pausado | Erro "Item indisponível" |
| T-02 | Comanda não paga existe | Gerar relatório de vendas | Comanda não deve ser somada |
| T-03 | - | Criar despesa com valor -10 | Erro "Valor inválido" |
| T-04 | Menu com vários itens | Pesquisar por "Risoto" | Apenas Risoto deve aparecer |

- **Camada de teste:** `store/regras de negócio` e `componente`
- **Framework:** (Propor o uso de `vitest` que já está listado nos `node_modules` para testes)
- **Automação prevista:** Todos os cenários serão automatizados.

## Impactos na arquitetura

- **Camadas tocadas:** `apps/web/lib/local-store.ts`, componentes da UI de vendas.

## Dependências e riscos

- Risco de regressão na lógica de persistência. Mitigação: Testes automatizados.

## Plano de implementação

1. Criar testes para validar as 4 lacunas.
2. Implementar as correções em `apps/web/lib/local-store.ts`.
3. Implementar a funcionalidade de busca e filtro.
4. Executar os testes e validar os critérios de aceitação.
5. Commit com os trailers necessários.

## Histórico

| Data | Mudança | Status |
|---|---|---|
| 2026-11-27 | Criação do rascunho | rascunho |
| 2026-11-30 | Testes de regressão T-01 a T-03 adicionados (`apps/web/lib/robustez.test.ts`); RF-05 (busca) já existente; RF-06 (filtro por categoria) e CA-04/T-04 pendentes | rascunho |
