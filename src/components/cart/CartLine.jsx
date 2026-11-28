import { formatNaira } from '../../data/products.js';
import { lineTotal } from '../../utils/pricing.js';
import Badge from '../product/Badge.jsx';
import QuantityCounter from '../product/QuantityCounter.jsx';

function optionSummary(line) {
  const { product } = line;
  const details = [];

  if (line.measurements) {
    const values = ['bust', 'waist', 'hips', 'length']
      .filter((field) => line.measurements[field])
      .map((field) => `${field[0].toUpperCase()}${field.slice(1)} ${line.measurements[field]} in`);
    details.push(`Custom measurements: ${values.join(', ')}`);
    if (line.measurements.preference) details.push(`Preference: ${line.measurements.preference}`);
  } else if (line.size) {
    details.push(product.sizes === 'ring' ? `Ring size ${line.size}` : `Size ${line.size}`);
  }

  if (line.expressSewing) details.push('Express sewing');
  if (line.giftPackaging) details.push('Luxury gift packaging');
  if (line.notes) details.push(`Note: ${line.notes}`);
  return details;
}

export default function CartLine({ line, onQuantityChange, onRemove }) {
  const details = optionSummary(line);
  const itemTotal = lineTotal({
    product: line.product,
    quantity: line.quantity,
    giftPackaging: line.giftPackaging,
    expressSewing: line.expressSewing,
  });
  const minimum = line.product.wholesale ? 6 : 1;

  return (
    <article className="cart-line">
      <img className="cart-line-image" src={`/images/${line.product.image}`} alt="" />
      <div className="cart-line-content">
        <div className="cart-line-heading">
          <div>
            <h3>{line.product.title}</h3>
            <Badge product={line.product} />
          </div>
          <button type="button" className="remove-line" onClick={onRemove} aria-label={`Remove ${line.product.title}`}>
            Remove
          </button>
        </div>
        {line.product.wholesale && (
          <p className="cart-line-wholesale">
            Wholesale · {formatNaira(itemTotal / line.quantity)} per piece
          </p>
        )}
        {details.length > 0 && (
          <ul className="cart-line-details">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        )}
        <div className="cart-line-bottom">
          <QuantityCounter value={line.quantity} minimum={minimum} onChange={onQuantityChange} />
          <strong>{formatNaira(itemTotal)}</strong>
        </div>
      </div>
    </article>
  );
}
