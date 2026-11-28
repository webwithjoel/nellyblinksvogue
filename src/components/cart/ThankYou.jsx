import { Check, MessageCircle } from 'lucide-react';
import { business } from '../../data/business.js';

export default function ThankYou({ orderUrl, onClose }) {
  return (
    <div className="order-thank-you" role="status">
      <span className="thank-you-icon"><Check size={24} /></span>
      <h2>Thank you for your order request.</h2>
      <p>We have received your order request. Please send the message in WhatsApp to confirm. Payment is made before delivery.</p>
      <a className="button whatsapp-button thank-you-whatsapp" href={orderUrl} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> Open WhatsApp to confirm
      </a>
      <p className="payment-reminder">Payment before delivery.</p>
      <button className="button button-dark" type="button" onClick={onClose}>Continue shopping</button>
      <a className="thank-you-contact" href={`https://wa.me/${business.whatsappNumber}`} target="_blank" rel="noreferrer">
        Need help? Contact us on WhatsApp
      </a>
    </div>
  );
}
