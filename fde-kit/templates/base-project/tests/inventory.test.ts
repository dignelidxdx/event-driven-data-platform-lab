import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adjustQuantity, createItem } from '../src/inventory.ts';

test('inventory quantity remains nonnegative', () => {
  const item = createItem('SKU-1', 2);
  assert.equal(adjustQuantity(item, -1).quantity, 1);
  assert.throws(() => adjustQuantity(item, -3), /nonnegative/);
  assert.throws(() => createItem('SKU-2', -1), /nonnegative/);
});
