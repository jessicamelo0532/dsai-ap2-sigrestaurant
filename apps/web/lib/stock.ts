import type { Order, Recipe } from './types';
import type { Purchase } from './local-store';

export function calculateStock(
  ingredientId: number,
  purchases: Purchase[],
  orders: Order[],
  recipes: Recipe[]
): number {
  // Entradas de compras
  const entries = purchases.reduce((sum, purchase) => {
    const item = purchase.items.find((i) => i.ingredientId === ingredientId);
    return sum + (item ? item.quantity : 0);
  }, 0);

  // Saídas por consumo (vendas)
  const consumption = orders
    .filter((order) => order.status === 'PAID')
    .reduce((sum, order) => {
      return sum + order.items.reduce((orderSum, line) => {
        if (!line.menuItemId) return orderSum;
        const recipe = recipes.find((r) => r.menuItemId === line.menuItemId);
        if (!recipe) return orderSum;
        const ingredientLine = recipe.items.find((i) => i.ingredientId === ingredientId);
        return orderSum + (ingredientLine ? ingredientLine.quantity * line.quantity : 0);
      }, 0);
    }, 0);

  return entries - consumption;
}
