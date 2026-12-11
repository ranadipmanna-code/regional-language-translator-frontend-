import { useEffect, useMemo, useState } from "react";
import { fetchConfig, translate } from "../api.js";
import LanguageSelector from "./LanguageSelector.jsx";
import StyleSelector from "./StyleSelector.jsx";
import ResultCard from "./ResultCard.jsx";

// Fallback config so the UI renders even before the backend wakes up.
const FALLBACK = {
  languages: [
    { key: "kannada", label: "ಕನ್ನಡ", english_name: "Kannada" },
    { key: "bengali", label: "বাংলা", english_name: "Bengali" },
  ],
  styles: [
    { key: "educational", label: "Educational", description: "Clear, instructional tone for learning content." },
    { key: "conversational", label: "Conversational", description: "Natural, everyday spoken style." },
    { key: "professional", label: "Professional", description: "Polished tone for business communication." },
    { key: "storytelling", label: "Storytelling", description: "Expressive, narrative style that preserves emotion." },
  ],
  default_style: "educational",
};

const EXAMPLE =
  "Education can transform lives by providing people with the knowledge and skills they need to build a better future.";

export default function Translator({ user, onLogout }) {
  const [config, setConfig] = useState(FALLBACK);
  const [text, setText] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState(["kannada"]);
  const [style, setStyle] = useState(FALLBACK.default_style);
  const [protectTerms, setProtectTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchConfig()
      .then((data) => {
        if (data?.languages?.length) {
          setConfig(data);
          setStyle(data.default_style || data.styles[0].key);
        }
      })
      .catch(() => {});
  }, []);

  const charCount = text.length;

  const toggleLanguage = (key) => {
    setSelectedLanguages((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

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
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">अ</span>
          <div className="brand-text">
            <strong>Regional Language AI Translator</strong>
            <span>English → Indian regional languages</span>
          </div>
        </div>
        <div className="topbar-right">
          {user?.name && <span className="greeting">Hi, {user.name}</span>}
          <button type="button" className="btn-logout" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </header>

      {/* Mode strip — foreshadows the document workflow coming next */}
      <div className="mode-strip">
        <button type="button" className="mode-pill mode-active">
          Text
        </button>
        <button type="button" className="mode-pill mode-soon" disabled>
          Document (DOCX / PDF) · soon
        </button>
      </div>

      <main className="layout">
        <section className="panel">
          <div className="field">
            <div className="field-top">
              <label className="field-label" htmlFor="source">
                Enter your English content
              </label>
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
            <div className="char-count">{charCount} characters</div>
          </div>

          <LanguageSelector
            languages={config.languages}
            selected={selectedLanguages}
            onToggle={toggleLanguage}
          />

          <StyleSelector styles={config.styles} selected={style} onChange={setStyle} />

          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={protectTerms}
              onChange={(e) => setProtectTerms(e.target.checked)}
            />
            <span>
              Keep tool &amp; technical terms in English
              <span className="checkbox-hint">e.g. ChatGPT, Excel, AI, prompt engineering</span>
            </span>
          </label>

          <button
            type="button"
            className="btn-primary"
            disabled={!canTranslate}
            onClick={handleTranslate}
          >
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
            <div className="placeholder">
              <span className="spinner" /> Translating your content…
            </div>
          )}
          <div className="results">
            {results.map((result) => (
              <ResultCard key={result.target_language_key} result={result} />
            ))}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        Powered by Sarvam AI · Kannada &amp; Bengali · built for Anudip Foundation
      </footer>
    </div>
  );
}
