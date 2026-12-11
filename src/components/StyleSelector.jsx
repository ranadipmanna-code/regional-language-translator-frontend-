// Single-select dropdown for translation style (Educational, Conversational...).
export default function StyleSelector({ styles, selected, onChange }) {
  const current = styles.find((s) => s.key === selected);
  return (
    <div className="field">
      <label className="field-label" htmlFor="style-select">
        Translation style
      </label>
      <select
        id="style-select"
        className="select"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        {styles.map((style) => (
          <option key={style.key} value={style.key}>
            {style.label}
          </option>
        ))}
      </select>
      {current?.description && (
        <p className="field-hint">{current.description}</p>
      )}
    </div>
  );
}
