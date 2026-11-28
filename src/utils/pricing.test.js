import assert from 'node:assert/strict';
import test from 'node:test';
import { products } from '../data/products.js';
import { lineTotal, subtotal, total, unitPrice } from './pricing.js';

const product = (id) => products.find((item) => item.id === id);

test('gift packaging adds ₦1,500 to a retail item', () => {
  assert.equal(lineTotal({
    product: product('dragon-watch'),
    quantity: 1,
    giftPackaging: true,
  }), 11500);
});

test('ring quantity multiplies its unit price', () => {
  assert.equal(lineTotal({
    product: product('rose-gold-ring'),
    quantity: 2,
  }), 5000);
});

test('express sewing adds ₦4,000 per made-to-order piece', () => {
  assert.equal(lineTotal({
    product: product('blush-dress'),
    quantity: 1,
    expressSewing: true,
  }), 24000);
});

test('assorted rings use the correct quantity tiers', () => {
  const rings = product('assorted-rings');
  assert.equal(unitPrice(rings, 12), 1800);
  assert.equal(lineTotal({ product: rings, quantity: 12 }), 21600);
  assert.equal(unitPrice(rings, 24), 1600);
  assert.equal(lineTotal({ product: rings, quantity: 24 }), 38400);
});

test("men's hand band pack uses the 6-to-11 piece tier", () => {
  assert.equal(lineTotal({
    product: product('handband-pack'),
    quantity: 7,
  }), 19600);
});

test('mixed retail order plus Osogbo delivery totals ₦32,500', () => {
  const lines = [
    { product: product('crystal-watch'), quantity: 1 },
    { product: product('crystal-pendant'), quantity: 1 },
    { product: product('peach-dress'), quantity: 1, size: 'M' },
  ];

  assert.equal(subtotal(lines), 30500);
  assert.equal(total(lines, 2000), 32500);
});

test('wholesale pricing rejects quantities below the minimum', () => {
  assert.throws(() => unitPrice(product('assorted-rings'), 5), {
    name: 'RangeError',
  });
});
