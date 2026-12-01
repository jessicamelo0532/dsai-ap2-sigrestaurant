import { describe, expect, it } from 'vitest';
import { calculateStock } from './stock';
import type { Purchase } from './local-store';
import type { Order, Recipe } from './types';

describe('Stock calculation', () => {
  it('Calcula estoque corretamente', () => {
    const purchases: Purchase[] = [{
      id: 1, supplierName: 'Fornecedor', note: '', date: '2026-12-01',
      items: [{ ingredientId: 1, quantity: 10, cost: '5.00' }]
    }];
    const orders: Order[] = [{
      id: 1, tableNumber: 1, status: 'PAID', openedAt: '2026-12-01T12:00:00.000Z', paidAt: '2026-12-01T12:00:00.000Z',
      items: [{ id: 1, menuItemId: 1, nameSnapshot: 'Bruschetta', unitPrice: '24.00', quantity: 2 }]
    }];
    const recipes: Recipe[] = [{ menuItemId: 1, items: [{ ingredientId: 1, quantity: 2 }] }];

    // 10 - (2 * 2) = 6
    const stock = calculateStock(1, purchases, orders, recipes);
    expect(stock).toBe(6);
  });
});
