import { useMemo, useState } from "react";
import { translate } from "../api.js";
import LanguageSelector from "./LanguageSelector.jsx";
import StyleSelector from "./StyleSelector.jsx";
import ResultCard from "./ResultCard.jsx";

const EXAMPLE =
  "Education can transform lives by providing people with the knowledge and skills they need to build a better future.";

export default function TextMode({ config }) {
  const [text, setText] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState(["kannada"]);
  const [style, setStyle] = useState(config.default_style);
  const [protectTerms, setProtectTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);

  const toggleLanguage = (key) =>
    setSelectedLanguages((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  const canTranslate = useMemo(
    () => text.trim().length > 0 && selectedLanguages.length > 0 && !loading,
    [text, selectedLanguages, loading]
  );

  const handleTranslate = async () => {
    setError("");
    setResults([]);
    setLoading(true);
    try {
      const data = await translate({
        text,
        targetLanguages: selectedLanguages,
        style,
        speakerGender: "Male",
        protectTerms,
      });
      setResults(data.results || []);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="layout">
      <section className="panel">
        <div className="field">
          <div className="field-top">
            <label className="field-label" htmlFor="source">Enter your English content</label>
            <button type="button" className="link-btn" onClick={() => setText(EXAMPLE)}>
              Use example
            </button>
          </div>
          <textarea
            id="source"
            className="textarea"
            placeholder="Paste your English content here…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={11}
          />
          <div className="char-count">{text.length} characters</div>
        </div>

        <LanguageSelector
          languages={config.languages}
          selected={selectedLanguages}
          onToggle={toggleLanguage}
        />
        <StyleSelector styles={config.styles} selected={style} onChange={setStyle} />

        <label className="checkbox-field">
          <input type="checkbox" checked={protectTerms} onChange={(e) => setProtectTerms(e.target.checked)} />
          <span>
            Keep tool &amp; technical terms in English
            <span className="checkbox-hint">e.g. ChatGPT, Excel, AI, prompt engineering</span>
          </span>
        </label>

        <button type="button" className="btn-primary" disabled={!canTranslate} onClick={handleTranslate}>
          {loading ? "Translating…" : "Translate"}
        </button>
        {error && <div className="error-banner">{error}</div>}
      </section>

      <section className="panel">
        <h2 className="panel-title">Translation</h2>
        {results.length === 0 && !loading && (
          <div className="placeholder">Your translated content will appear here…</div>
        )}
        {loading && (
          <div className="placeholder"><span className="spinner" /> Translating your content…</div>
        )}
        <div className="results">
          {results.map((r) => (
            <ResultCard key={r.target_language_key} result={r} />
          ))}
        </div>
      </section>
    </main>
  );
}
