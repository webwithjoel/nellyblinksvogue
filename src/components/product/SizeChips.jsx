export default function SizeChips({ label, sizes, value, onChange, hint }) {
  return (
    <fieldset className="option-field">
      <legend>{label} <span className="required-mark">*</span></legend>
      <div className="chip-row size-chip-row">
        {sizes.map((size) => (
          <button
            className={`choice-chip size-chip ${value === size ? 'is-selected' : ''}`}
            type="button"
            key={size}
            aria-pressed={value === size}
            onClick={() => onChange(size)}
          >
            {size}
          </button>
        ))}
      </div>
      {hint && <small className="form-hint">{hint}</small>}
    </fieldset>
  );
}
