export default function Badge({ product }) {
  const label = product.wholesale ? 'Wholesale' : product.clothingBadge;

  if (!label) return null;

  const type = product.wholesale
    ? 'badge-wholesale'
    : product.clothingBadge === 'Made to Order'
      ? 'badge-made'
      : 'badge-ready';

  return <span className={`product-badge ${type}`}>{label}</span>;
}
