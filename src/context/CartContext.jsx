import { useCallback, useEffect, useMemo, useState } from 'react';
import CartContext from './cart-context.js';
import { deliveryZones } from '../data/deliveryZones.js';
import { products } from '../data/products.js';
import { subtotal as calculateSubtotal, total as calculateTotal } from '../utils/pricing.js';
import { loadFormData, saveFormData } from '../utils/whatsapp.js';

const emptyCustomer = { name: '', phone: '', address: '', note: '' };

function readCartLines() {
  const savedLines = loadFormData('nbv-cart-lines');
  if (!Array.isArray(savedLines)) return [];

  const validLines = savedLines.filter((line) => {
    const product = products.find((item) => item.id === line?.productId);
    const minimum = product?.wholesale ? 6 : 1;
    return product && Number.isInteger(line.quantity) && line.quantity >= minimum;
  });

  if (validLines.length !== savedLines.length) {
    console.error('Some saved cart items were invalid and could not be restored.');
  }
  return validLines;
}

function readCustomer() {
  const savedCustomer = loadFormData('nbv-checkout-form');
  if (!savedCustomer || typeof savedCustomer !== 'object' || Array.isArray(savedCustomer)) {
    return emptyCustomer;
  }

  return {
    name: typeof savedCustomer.name === 'string' ? savedCustomer.name : '',
    phone: typeof savedCustomer.phone === 'string' ? savedCustomer.phone : '',
    address: typeof savedCustomer.address === 'string' ? savedCustomer.address : '',
    note: typeof savedCustomer.note === 'string' ? savedCustomer.note : '',
  };
}

function readDeliveryZoneId() {
  const savedZoneId = loadFormData('nbv-delivery-zone');
  return deliveryZones.some((zone) => zone.id === savedZoneId) ? savedZoneId : 'osogbo';
}

export default function CartProvider({ children }) {
  const [lines, setLines] = useState(readCartLines);
  const [customer, setCustomer] = useState(readCustomer);
  const [deliveryZoneId, setDeliveryZoneId] = useState(readDeliveryZoneId);

  useEffect(() => saveFormData('nbv-cart-lines', lines), [lines]);
  useEffect(() => saveFormData('nbv-checkout-form', customer), [customer]);
  useEffect(() => saveFormData('nbv-delivery-zone', deliveryZoneId), [deliveryZoneId]);

  const cartLines = useMemo(
    () => lines.map((line) => ({
      ...line,
      product: products.find((product) => product.id === line.productId),
    })),
    [lines],
  );
  const deliveryZone = deliveryZones.find((zone) => zone.id === deliveryZoneId) || deliveryZones[1];
  const cartCount = cartLines.reduce((count, line) => count + line.quantity, 0);
  const cartSubtotal = calculateSubtotal(cartLines);
  const cartTotal = calculateTotal(cartLines, deliveryZone.price);

  const addLine = useCallback((line) => {
    if (!products.some((product) => product.id === line.productId)) {
      throw new Error(`Cannot add unknown product "${line.productId}" to the cart.`);
    }

    setLines((current) => [
      ...current,
      { ...line, id: `${line.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` },
    ]);
  }, []);

  const updateQuantity = useCallback((lineId, requestedQuantity) => {
    const quantity = Number(requestedQuantity);
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setLines((current) => current.map((line) => {
      if (line.id !== lineId) return line;
      const product = products.find((item) => item.id === line.productId);
      const minimum = product?.wholesale ? 6 : 1;
      return { ...line, quantity: Math.max(minimum, quantity) };
    }));
  }, []);

  const removeLine = useCallback((lineId) => {
    setLines((current) => current.filter((line) => line.id !== lineId));
  }, []);

  const updateCustomer = useCallback((field, value) => {
    setCustomer((current) => ({ ...current, [field]: value }));
  }, []);

  const contextValue = {
    cartLines,
    cartCount,
    addLine,
    updateQuantity,
    removeLine,
    customer,
    updateCustomer,
    deliveryZoneId,
    setDeliveryZoneId,
    deliveryZone,
    deliveryZones,
    cartSubtotal,
    deliveryCost: deliveryZone.price,
    cartTotal,
  };

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>;
}
