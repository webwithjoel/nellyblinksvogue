import { MessageCircle } from 'lucide-react';
import { business } from '../../data/business.js';
import { formatNaira } from '../../data/products.js';
import { createOrderMessage, createWhatsAppUrl } from '../../utils/whatsapp.js';

export default function Checkout({
  customer,
  onCustomerChange,
  deliveryZoneId,
  onDeliveryZoneChange,
  deliveryZone,
  deliveryZones,
  subtotal,
  deliveryCost,
  total,
  lines,
  onOrderPlaced,
}) {
  const isPickup = deliveryZone.id === 'pickup';

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = createOrderMessage({
      customer,
      lines,
      deliveryZone,
      subtotal,
      deliveryCost,
      total,
    });
    const orderUrl = createWhatsAppUrl(business.whatsappNumber, message);
    window.open(orderUrl, '_blank', 'noopener,noreferrer');
    onOrderPlaced(orderUrl);
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h3>Delivery & checkout</h3>
      <label className="checkout-field">
        Estimated delivery
        <select value={deliveryZoneId} onChange={(event) => onDeliveryZoneChange(event.target.value)}>
          {deliveryZones.map((zone) => (
            <option key={zone.id} value={zone.id}>
              {zone.label} · {formatNaira(zone.price)}
            </option>
          ))}
        </select>
      </label>
      <p className="delivery-estimate">{deliveryZone.estimate}</p>
      {isPickup && (
        <p className="pickup-address">Pickup at {business.address}</p>
      )}
      <label className="checkout-field">
        Your name <span className="required-mark">*</span>
        <input
          required
          autoComplete="name"
          value={customer.name}
          onChange={(event) => onCustomerChange('name', event.target.value)}
          placeholder="Your name"
        />
      </label>
      <label className="checkout-field">
        WhatsApp number <span className="required-mark">*</span>
        <input
          required
          type="tel"
          autoComplete="tel"
          value={customer.phone}
          onChange={(event) => onCustomerChange('phone', event.target.value)}
          placeholder="+234"
        />
      </label>
      {!isPickup && (
        <label className="checkout-field">
          Delivery address <span className="required-mark">*</span>
          <textarea
            required
            rows="2"
            autoComplete="street-address"
            value={customer.address}
            onChange={(event) => onCustomerChange('address', event.target.value)}
            placeholder="House number, street and area"
          />
        </label>
      )}
      <label className="checkout-field">
        Order note <span className="optional-label">Optional</span>
        <textarea
          rows="2"
          value={customer.note}
          onChange={(event) => onCustomerChange('note', event.target.value)}
          placeholder="Anything else we should know?"
        />
      </label>
      <div className="checkout-totals">
        <p><span>Subtotal</span><strong>{formatNaira(subtotal)}</strong></p>
        <p><span>Delivery (estimated)</span><strong>{formatNaira(deliveryCost)}</strong></p>
        <p className="checkout-grand-total"><span>Total</span><strong>{formatNaira(total)}</strong></p>
      </div>
      <p className="payment-policy">Payment before delivery. Account details are sent on WhatsApp when you confirm your order.</p>
      <button className="button whatsapp-button checkout-submit" type="submit" disabled={!lines.length}>
        <MessageCircle size={19} /> Order on WhatsApp
      </button>
    </form>
  );
}
