export type InventoryItem = Readonly<{ sku: string; quantity: number }>;

export function createItem(sku: string, quantity: number): InventoryItem {
  if (!sku.trim()) throw new Error('SKU is required');
  if (!Number.isSafeInteger(quantity) || quantity < 0) throw new Error('Quantity must be a nonnegative integer');
  return { sku, quantity };
}

export function adjustQuantity(item: InventoryItem, change: number): InventoryItem {
  if (!Number.isSafeInteger(change)) throw new Error('Change must be an integer');
  return createItem(item.sku, item.quantity + change);
}
