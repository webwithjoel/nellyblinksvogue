export const GIFT_PACKAGING_PRICE = 1500;
export const EXPRESS_SEWING_PRICE = 4000;
export const WHOLESALE_MIN_QUANTITY = 6;

function validateQuantity(quantity, wholesale = false) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError('Quantity must be a positive whole number.');
  }

  if (wholesale && quantity < WHOLESALE_MIN_QUANTITY) {
    throw new RangeError(`Wholesale quantity must be at least ${WHOLESALE_MIN_QUANTITY}.`);
  }
}

export function unitPrice(product, quantity = 1) {
  if (!product || typeof product !== 'object') {
    throw new TypeError('A product is required to calculate its unit price.');
  }

  validateQuantity(quantity, product.wholesale);

  if (product.wholesale) {
    const activeTier = product.tiers?.find(
      (tier) => quantity >= tier.min && (tier.max === undefined || quantity <= tier.max),
    );

    if (!activeTier) {
      throw new RangeError(`No wholesale price tier is configured for ${quantity} pieces.`);
    }

    return activeTier.price;
  }

  if (!Number.isFinite(product.price) || product.price < 0) {
    throw new TypeError('Product price must be a non-negative number.');
  }

  return product.price;
}

export function lineTotal(line) {
  if (!line || typeof line !== 'object') {
    throw new TypeError('A cart line is required to calculate its total.');
  }

  const { product, quantity, giftPackaging, expressSewing } = line;
  const baseTotal = unitPrice(product, quantity) * quantity;
  const packagingTotal = !product.wholesale && giftPackaging
    ? GIFT_PACKAGING_PRICE * quantity
    : 0;
  const sewingTotal = product.clothingBadge === 'Made to Order' && expressSewing
    ? EXPRESS_SEWING_PRICE * quantity
    : 0;

  return baseTotal + packagingTotal + sewingTotal;
}

export function subtotal(lines) {
  if (!Array.isArray(lines)) {
    throw new TypeError('Cart lines must be provided as an array.');
  }

  return lines.reduce((amount, line) => amount + lineTotal(line), 0);
}

export function total(lines, delivery = 0) {
  if (!Number.isFinite(delivery) || delivery < 0) {
    throw new RangeError('Delivery cost must be a non-negative number.');
  }

  return subtotal(lines) + delivery;
}
