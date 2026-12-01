# Gestão de Estoque e Compras no Modo Navegador

**Data:** 2026-11-27  
**Status:** implementada  
**Agent:** opencode/gemini-3.1-flash-lite  
**SPEC derivada de:** nova

---

## Objetivo
Implementar rastreamento de estoque e registro de compras no modo LocalStorage, permitindo controle básico de insumos e alertas de estoque baixo sem depender do backend.

## Escopo
- `apps/web/lib/stock.ts`: Motor de cálculo de estoque.
- `apps/web/lib/local-store.ts`: CRUD de compras e endpoint de alertas de estoque.
- Testes unitários para validação dos cálculos.

## Requisitos funcionais
- **RF-01:** Registrar compras de ingredientes, atualizando o estoque.
- **RF-02:** Calcular estoque atual baseado em entradas (compras) e saídas (comandas pagas).
- **RF-03:** Alertar ingredientes com estoque <= 0.

## Critérios de aceitação
- **CA-01:** Compras registradas aumentam o saldo de estoque.
- **CA-02:** Comandas pagas (itens vinculados a receitas) diminuem o saldo de estoque.
- **CA-03:** O endpoint `/stock/alerts` retorna ingredientes com estoque <= 0.
