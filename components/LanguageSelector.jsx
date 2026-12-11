// Multi-select chips for target languages (Kannada / Bengali to start).
export default function LanguageSelector({ languages, selected, onToggle }) {
  return (
    <div className="field">
      <label className="field-label">Target language(s)</label>
      <div className="chip-row">
        {languages.map((lang) => {
          const active = selected.includes(lang.key);
          return (
            <button
              type="button"
              key={lang.key}
              className={`chip ${active ? "chip-active" : ""}`}
              onClick={() => onToggle(lang.key)}
              aria-pressed={active}
            >
              <span className="chip-script">{lang.label}</span>
              <span className="chip-name">{lang.english_name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
