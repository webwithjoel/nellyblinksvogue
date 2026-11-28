import { useState } from 'react';
import { ArrowLeft, ShoppingBag, X } from 'lucide-react';
import { formatNaira } from '../../data/products.js';
import useCart from '../../context/useCart.js';
import CartLine from './CartLine.jsx';
import Checkout from './Checkout.jsx';
import ThankYou from './ThankYou.jsx';
import useDialogFocus from '../../hooks/useDialogFocus.js';

export default function CartDrawer({ open, onClose }) {
  const [submittedOrderUrl, setSubmittedOrderUrl] = useState('');
  const dialogRef = useDialogFocus({ open, onClose });
  const {
    cartLines,
    updateQuantity,
    removeLine,
    customer,
    updateCustomer,
    deliveryZoneId,
    setDeliveryZoneId,
    deliveryZone,
    deliveryZones,
    cartSubtotal,
    deliveryCost,
    cartTotal,
  } = useCart();

  if (!open) return null;

  return (
    <div className="cart-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside ref={dialogRef} className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="cart-drawer-header">
          <div>
            <span className="section-eyebrow">YOUR SELECTION</span>
            <h2 id="cart-title">Shopping Bag <span>({cartLines.reduce((count, line) => count + line.quantity, 0)})</span></h2>
          </div>
          <button type="button" className="icon-button modal-close" aria-label="Close shopping cart" onClick={onClose}>
            <X size={21} />
          </button>
        </header>
        {submittedOrderUrl ? (
          <ThankYou orderUrl={submittedOrderUrl} onClose={onClose} />
        ) : cartLines.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={34} />
            <h3>Your bag is waiting for something lovely.</h3>
            <p>Explore the collection and add a piece you love.</p>
            <p className="empty-cart-policy">Payment before delivery.</p>
            <button type="button" className="button button-dark" onClick={onClose}>
              <ArrowLeft size={16} /> Continue shopping
            </button>
          </div>
        ) : (
          <div className="cart-drawer-content">
            <div className="cart-lines">
              {cartLines.map((line) => (
                <CartLine
                  key={line.id}
                  line={line}
                  onQuantityChange={(quantity) => updateQuantity(line.id, quantity)}
                  onRemove={() => removeLine(line.id)}
                />
              ))}
            </div>
            <Checkout
              customer={customer}
              onCustomerChange={updateCustomer}
              deliveryZoneId={deliveryZoneId}
              onDeliveryZoneChange={setDeliveryZoneId}
              deliveryZone={deliveryZone}
              deliveryZones={deliveryZones}
              subtotal={cartSubtotal}
              deliveryCost={deliveryCost}
              total={cartTotal}
              lines={cartLines}
              onOrderPlaced={setSubmittedOrderUrl}
            />
            <div className="cart-payment-note">Payment before delivery · {formatNaira(deliveryCost)} estimated delivery</div>
          </div>
        )}
      </aside>
    </div>
  );
}
