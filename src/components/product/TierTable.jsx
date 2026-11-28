import { formatNaira } from '../../data/products.js';

export default function TierTable({ product, quantity }) {
  return (
    <div className="tier-table-wrap">
      <table className="tier-table">
        <thead>
          <tr><th>Quantity</th><th>Price per piece</th></tr>
        </thead>
        <tbody>
          {product.tiers.map((tier) => {
            const isActive = quantity !== undefined
              && quantity >= tier.min
              && (tier.max === undefined || quantity <= tier.max);

            return (
              <tr className={isActive ? 'active-tier' : ''} key={tier.min}>
                <td>{tier.min}{tier.max ? `–${tier.max}` : '+'} pieces</td>
                <td>{formatNaira(tier.price)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
