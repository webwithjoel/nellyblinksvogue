import { formatNaira } from '../data/products.js';
import { lineTotal, unitPrice } from './pricing.js';

export function createWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function formatLineDetails(line) {
  const details = [];

  if (line.measurements) {
    const measurements = ['bust', 'waist', 'hips', 'length']
      .filter((field) => line.measurements[field])
      .map((field) => `${field[0].toUpperCase()}${field.slice(1)} ${line.measurements[field]} in`);
    details.push(`custom measurements: ${measurements.join(', ')}`);
    if (line.measurements.preference) details.push(`colour/fabric: ${line.measurements.preference}`);
  } else if (line.size) {
    details.push(line.product.sizes === 'ring' ? `ring size ${line.size}` : `size ${line.size}`);
  }

  if (line.expressSewing) details.push('express sewing');
  if (line.giftPackaging) details.push('gift packaging');
  return details.length ? ` (${details.join(', ')})` : '';
}

export function createOrderMessage({ customer, lines, deliveryZone, subtotal, deliveryCost, total }) {
  const orderLines = lines.map((line) => {
    const badge = line.product.wholesale
      ? `Wholesale, ${formatNaira(unitPrice(line.product, line.quantity))} each`
      : line.product.clothingBadge || 'Retail';
    const options = line.product.wholesale ? '' : formatLineDetails(line);

    return `• ${line.quantity} × ${line.product.title} [${badge}]${options} – ${formatNaira(lineTotal(line))}`;
  });
  const notes = [
    customer.note.trim(),
    ...lines.filter((line) => line.notes).map((line) => `${line.product.title}: ${line.notes}`),
  ].filter(Boolean);

  return [
    'Hello NellyBlinksVogue 👋',
    'I would like to place an order.',
    '',
    `*Name:* ${customer.name.trim()}`,
    `*Phone:* ${customer.phone.trim()}`,
    `*Delivery:* ${deliveryZone.mode} – ${deliveryZone.city}`,
    `*Address:* ${deliveryZone.id === 'pickup' ? 'Pickup at our shop' : customer.address.trim()}`,
    '',
    '*ORDER*',
    ...orderLines,
    '',
    `Notes: ${notes.length ? notes.join(' | ') : 'None'}`,
    '',
    `Subtotal: ${formatNaira(subtotal)}`,
    `Delivery (estimated): ${formatNaira(deliveryCost)}`,
    `*Total: ${formatNaira(total)}*`,
    '',
    'I understand payment is made before delivery. Please send your account details. Thank you!',
  ].join('\n');
}

export function saveFormData(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key} to local storage.`, error);
  }
}

export function loadFormData(key) {
  try {
    const savedValue = window.localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : null;
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    return null;
  }
}
