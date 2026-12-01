// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { localRequest, STORAGE_KEY } from './local-store';

describe('Robustez do sistema (lacunas de teste)', () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
  });

  it('T-01: Deve impedir adicionar item pausado (CA-01)', async () => {
    // Menu item 1 is 'Bruschetta da casa', available: true. Let's pause it first.
    await localRequest('/menu-items/1', {
      method: 'PATCH',
      body: JSON.stringify({ available: false }),
    });

    await expect(localRequest('/tables/1/items', {
      method: 'POST',
      body: JSON.stringify({ menuItemId: 1, quantity: 1 }),
    })).rejects.toThrow('Este item não está disponível no cardápio.');
  });

  it('T-02: Relatório de vendas não deve listar comanda não paga (CA-02)', async () => {
    // Create an order and add an item
    await localRequest('/tables/1/items', {
      method: 'POST',
      body: JSON.stringify({ menuItemId: 1, quantity: 1 }),
    });
    // Order is OPEN, not PAID.
    
    const report: any = await localRequest('/reports/sales');
    expect(report.paidOrders).toBe(0);
  });

  it('T-03: Deve impedir despesa negativa (CA-03)', async () => {
    await expect(localRequest('/expenses', {
      method: 'POST',
      body: JSON.stringify({ description: 'Despesa ruim', amount: -10 }),
    })).rejects.toThrow('Informe um valor válido.');
  });
});
