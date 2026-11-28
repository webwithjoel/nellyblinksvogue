import assert from 'node:assert/strict';
import test from 'node:test';
import { deliveryZones } from '../data/deliveryZones.js';
import { products } from '../data/products.js';
import { createOrderMessage } from './whatsapp.js';

const product = (id) => products.find((item) => item.id === id);

test('order message includes item options, delivery and the exact total', () => {
  const lines = [
    { product: product('crystal-watch'), quantity: 1 },
    { product: product('crystal-pendant'), quantity: 1 },
    { product: product('peach-dress'), quantity: 1, size: 'M' },
  ];
  const message = createOrderMessage({
    customer: { name: 'A customer', phone: '+234 800 000 0000', address: '4 Market Road', note: '' },
    lines,
    deliveryZone: deliveryZones.find((zone) => zone.id === 'osogbo'),
    subtotal: 30500,
    deliveryCost: 2000,
    total: 32500,
  });

  assert.match(message, /\*Delivery:\* Delivery – Osogbo/);
  assert.match(message, /• 1 × Peach Ruffle-Hem Dress \[Ready made\] \(size M\) – ₦18,000/);
  assert.match(message, /Subtotal: ₦30,500/);
  assert.match(message, /Delivery \(estimated\): ₦2,000/);
  assert.match(message, /\*Total: ₦32,500\*/);
  assert.match(message, /payment is made before delivery/);
});

test('wholesale order message shows tier price and pickup address', () => {
  const message = createOrderMessage({
    customer: { name: 'A customer', phone: '+234 800 000 0000', address: '', note: '' },
    lines: [{ product: product('assorted-rings'), quantity: 12 }],
    deliveryZone: deliveryZones.find((zone) => zone.id === 'pickup'),
    subtotal: 21600,
    deliveryCost: 0,
    total: 21600,
  });

  assert.match(message, /\*Delivery:\* Pickup – Justrite Shopping Mall, Osogbo/);
  assert.match(message, /\*Address:\* Pickup at our shop/);
  assert.match(message, /• 12 × Assorted Rings Pack \[Wholesale, ₦1,800 each\] – ₦21,600/);
  assert.match(message, /\*Total: ₦21,600\*/);
});
