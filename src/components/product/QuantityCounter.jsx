import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export default function QuantityCounter({ value, minimum, onChange, allowBelowMinimum = false }) {
  const quantity = Math.max(Number(value) || minimum, minimum);
  const [draft, setDraft] = useState(String(value));

  const handleInputChange = (nextValue) => {
    setDraft(nextValue);
    if (allowBelowMinimum && nextValue === '') {
      onChange('');
      return;
    }

    const parsed = Number(nextValue);
    if (Number.isInteger(parsed) && parsed >= (allowBelowMinimum ? 0 : minimum)) {
      onChange(parsed);
    }
  };
  const setSteppedQuantity = (nextQuantity) => {
    setDraft(String(nextQuantity));
    onChange(nextQuantity);
  };

  return (
    <div className="quantity-control" aria-label="Quantity">
      <button
        className="quantity-stepper"
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= minimum}
        onClick={() => setSteppedQuantity(Math.max(minimum, quantity - 1))}
      >
        <Minus size={16} />
      </button>
      <input
        aria-label="Quantity"
        type="number"
        min={minimum}
        step="1"
        inputMode="numeric"
        value={draft}
        onChange={(event) => handleInputChange(event.target.value)}
        onBlur={() => {
          if (!allowBelowMinimum && (!Number.isInteger(Number(draft)) || Number(draft) < minimum)) {
            setDraft(String(value));
          }
        }}
      />
      <button
        className="quantity-stepper"
        type="button"
        aria-label="Increase quantity"
        onClick={() => setSteppedQuantity(quantity + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
