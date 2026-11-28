const measurementFields = [
  { name: 'bust', label: 'Bust (inches)', required: true },
  { name: 'waist', label: 'Waist (inches)', required: true },
  { name: 'hips', label: 'Hips (inches)', required: true },
  { name: 'length', label: 'Length (inches)' },
];

export default function MeasurementFields({ measurements, onChange }) {
  return (
    <div className="measurement-fields">
      <div className="measurement-grid">
        {measurementFields.map((field) => (
          <label key={field.name}>
            {field.label}{field.required && <span className="required-mark"> *</span>}
            <input
              type="number"
              min="1"
              step="0.5"
              required={field.required}
              value={measurements[field.name]}
              onChange={(event) => onChange(field.name, event.target.value)}
              placeholder="Inches"
            />
          </label>
        ))}
      </div>
      <label className="measurement-preference">
        Colour or fabric preference
        <input
          type="text"
          value={measurements.preference}
          onChange={(event) => onChange('preference', event.target.value)}
          placeholder="Optional"
        />
      </label>
    </div>
  );
}
