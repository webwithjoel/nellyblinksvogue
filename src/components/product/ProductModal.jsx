import { useState } from 'react';
import { X } from 'lucide-react';
import useDialogFocus from '../../hooks/useDialogFocus.js';
import { business } from '../../data/business.js';
import { clothingSizes, freeSize, ringSizes } from '../../data/sizes.js';
import { formatNaira } from '../../data/products.js';
import {
  EXPRESS_SEWING_PRICE,
  GIFT_PACKAGING_PRICE,
  WHOLESALE_MIN_QUANTITY,
  lineTotal,
  unitPrice,
} from '../../utils/pricing.js';
import Badge from './Badge.jsx';
import MeasurementFields from './MeasurementFields.jsx';
import QuantityCounter from './QuantityCounter.jsx';
import SizeChips from './SizeChips.jsx';
import TierTable from './TierTable.jsx';

function OptionToggle({ checked, onChange, children }) {
  return (
    <label className="option-toggle">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export default function ProductModal({ product, onClose, onAdd }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [size, setSize] = useState('');
  const [fitType, setFitType] = useState('standard');
  const [measurements, setMeasurements] = useState({
    bust: '',
    waist: '',
    hips: '',
    length: '',
    preference: '',
  });
  const [quantity, setQuantity] = useState(String(product.wholesale ? WHOLESALE_MIN_QUANTITY : 1));
  const [giftPackaging, setGiftPackaging] = useState(false);
  const [expressSewing, setExpressSewing] = useState(false);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const dialogRef = useDialogFocus({ open: true, onClose });

  const images = [product.image, ...(product.gallery || [])];
  const minimumQuantity = product.wholesale ? WHOLESALE_MIN_QUANTITY : 1;
  const parsedQuantity = Number(quantity);
  const quantityIsValid = Number.isInteger(parsedQuantity) && parsedQuantity >= minimumQuantity;
  const billableQuantity = quantityIsValid ? parsedQuantity : minimumQuantity;
  const currentUnitPrice = unitPrice(product, billableQuantity);
  const liveTotal = lineTotal({
    product,
    quantity: billableQuantity,
    giftPackaging,
    expressSewing,
  });
  const isMadeToOrder = product.clothingBadge === 'Made to Order';
  const sizeOptions = product.sizes === 'ring'
    ? ringSizes
    : product.sizes === 'free'
      ? [freeSize]
      : clothingSizes;
  const whatsappSizingUrl = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(`Hello NellyBlinksVogue, please help me choose a ring size for the ${product.title}.`)}`;

  const updateQuantity = (value) => {
    if (value === '') {
      setQuantity('');
      return;
    }

    const parsedValue = Number(value);
    if (!Number.isFinite(parsedValue)) return;
    setQuantity(String(Math.floor(parsedValue)));
  };

  const updateMeasurement = (field, value) => {
    setMeasurements((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!quantityIsValid) {
      setError(`Enter a whole-number quantity of at least ${minimumQuantity}.`);
      return;
    }

    if (product.sizes === 'ring' && !size) {
      setError('Please choose a ring size before adding this item.');
      return;
    }

    if (product.sizes && product.sizes !== 'ring' && !product.wholesale) {
      const standardSizeRequired = !isMadeToOrder || fitType === 'standard';
      if (standardSizeRequired && !size) {
        setError('Please choose a clothing size before adding this item.');
        return;
      }

      if (isMadeToOrder && fitType === 'custom') {
        const hasRequiredMeasurements = ['bust', 'waist', 'hips']
          .every((field) => Number(measurements[field]) > 0);
        if (!size && !hasRequiredMeasurements) {
          setError('Add a clothing size or enter your bust, waist and hips measurements.');
          return;
        }
      }
    }

    onAdd({
      productId: product.id,
      quantity: parsedQuantity,
      size: size || '',
      fitType: isMadeToOrder ? fitType : '',
      measurements: isMadeToOrder && fitType === 'custom' ? measurements : null,
      expressSewing: isMadeToOrder && expressSewing,
      giftPackaging: !product.wholesale && giftPackaging,
      notes: notes.trim(),
    });
  };

  return (
    <div className="modal-backdrop product-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <header className="product-modal-header">
          <span className="section-eyebrow">A LITTLE SOMETHING JUST FOR YOU</span>
          <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close product options">
            <X size={21} />
          </button>
        </header>
        <form className="product-modal-form" onSubmit={handleSubmit}>
          <div className="product-modal-main">
            <div className="product-modal-gallery">
              <div className="product-modal-image">
                <img
                  src={`/images/${images[selectedImage]}`}
                  alt={product.title}
                  style={{ objectPosition: product.category === 'Clothing' ? 'top' : 'center' }}
                />
              </div>
              {images.length > 1 && (
                <div className="product-thumbnails" aria-label="Product images">
                  {images.map((image, index) => (
                    <button
                      className={`product-thumbnail ${index === selectedImage ? 'is-active' : ''}`}
                      type="button"
                      key={image}
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={index === selectedImage}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={`/images/${image}`} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="product-modal-details">
              <div className="product-modal-title-row">
                <div>
                  <h2 id="product-modal-title">{product.title}</h2>
                  <p>{product.description}</p>
                </div>
                <Badge product={product} />
              </div>

              {product.sizes === 'ring' && (
                <SizeChips
                  label="Choose your ring size"
                  sizes={ringSizes}
                  value={size}
                  onChange={setSize}
                  hint={(
                    <>Not sure of your size? <a href={whatsappSizingUrl} target="_blank" rel="noreferrer">Message us on WhatsApp and we will help.</a></>
                  )}
                />
              )}

              {product.sizes && product.sizes !== 'ring' && !product.wholesale && (
                <div className="product-options-block">
                  {product.clothingBadge === 'Ready made' && (
                    <p className="availability-note">Ready to ship</p>
                  )}
                  {isMadeToOrder && (
                    <>
                      <p className="availability-note">Sewn just for you · ready in 5 to 7 days</p>
                      <div className="fit-segment" role="group" aria-label="Clothing fit">
                        <button
                          className={fitType === 'standard' ? 'is-selected' : ''}
                          type="button"
                          aria-pressed={fitType === 'standard'}
                          onClick={() => { setFitType('standard'); setError(''); }}
                        >
                          Standard size
                        </button>
                        <button
                          className={fitType === 'custom' ? 'is-selected' : ''}
                          type="button"
                          aria-pressed={fitType === 'custom'}
                          onClick={() => { setFitType('custom'); setError(''); }}
                        >
                          Custom measurements
                        </button>
                      </div>
                    </>
                  )}
                  {(!isMadeToOrder || fitType === 'standard') && (
                    <SizeChips
                      label={product.sizes === 'free' ? 'Choose your fit' : 'Choose clothing size'}
                      sizes={sizeOptions}
                      value={size}
                      onChange={setSize}
                      hint={product.sizes === 'free' ? 'Free size (fits S to XXL)' : ''}
                    />
                  )}
                  {isMadeToOrder && fitType === 'custom' && (
                    <MeasurementFields measurements={measurements} onChange={updateMeasurement} />
                  )}
                  {isMadeToOrder && (
                    <OptionToggle checked={expressSewing} onChange={setExpressSewing}>
                      Express sewing <span>(ready in 3 days) +{formatNaira(EXPRESS_SEWING_PRICE)} per piece</span>
                    </OptionToggle>
                  )}
                </div>
              )}

              {product.wholesale && (
                <div className="wholesale-options">
                  <p className="availability-note">Wholesale minimum: {WHOLESALE_MIN_QUANTITY} pieces</p>
                  <TierTable product={product} quantity={billableQuantity} />
                  <p className="wholesale-unit-price">
                    Unit price <strong>{formatNaira(currentUnitPrice)}</strong>
                    <span> · saving {formatNaira(product.retailPrice - currentUnitPrice)} per piece compared with retail</span>
                  </p>
                </div>
              )}

              {!product.wholesale && (
                <OptionToggle checked={giftPackaging} onChange={setGiftPackaging}>
                  Luxury gift packaging <span>+{formatNaira(GIFT_PACKAGING_PRICE)} per item</span>
                </OptionToggle>
              )}

              <label className="product-note-field">
                Tell us anything we should know
                <textarea rows="3" value={notes} onChange={(event) => setNotes(event.target.value)} />
              </label>

              <div className="product-quantity-row">
                <span>Quantity</span>
                <QuantityCounter
                  value={quantity}
                  minimum={minimumQuantity}
                  onChange={updateQuantity}
                  allowBelowMinimum
                />
              </div>
              {error && <p className="product-form-error" role="alert">{error}</p>}
            </div>
          </div>
          <div className="product-modal-footer">
            <div className="live-total">
              <span>Total</span>
              <strong>{formatNaira(liveTotal)}</strong>
              {product.wholesale && <small>{billableQuantity} pieces · {formatNaira(currentUnitPrice)} each</small>}
            </div>
            <button className="button button-dark product-add-submit" type="submit">
              Add to Cart
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
