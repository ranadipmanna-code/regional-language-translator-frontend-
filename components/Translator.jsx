import { useEffect, useState } from "react";
import { fetchConfig } from "../api.js";
import TextMode from "./TextMode.jsx";
import DocumentMode from "./DocumentMode.jsx";
import Logo from "./Logo.jsx";
import FloatingShapes from "./FloatingShapes.jsx";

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

export default function Translator({ user, onLogout }) {
  const [config, setConfig] = useState(FALLBACK);
  const [mode, setMode] = useState("text");

  useEffect(() => {
    fetchConfig()
      .then((data) => {
        if (data?.languages?.length) setConfig(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="app">
      <FloatingShapes variant="light" fixed />
      <header className="topbar">
        <div className="brand">
          <Logo size={44} />
          <div className="brand-text">
            <strong>Regional Language AI Translator</strong>
            <span>English → Indian regional languages</span>
          </div>
        </div>
        <div className="topbar-right">
          {user?.name && (
            <span className="greeting">
              <span className="greeting-dot" /> Hi, {user.name}
            </span>
          )}
          <button type="button" className="btn-logout" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      <div className="app-sub">
        <span className="app-chip"><span className="app-chip-dot" /> Formatting preserved</span>
        <span className="app-chip"><span className="app-chip-dot" /> Word &amp; PDF</span>
        <span className="app-chip"><span className="app-chip-dot" /> Context-aware tone</span>
        <span className="app-chip"><span className="app-chip-dot" /> বাংলা · ಕನ್ನಡ</span>
      </div>

      <div className="mode-strip" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "text"}
          className={`mode-pill ${mode === "text" ? "mode-active" : ""}`}
          onClick={() => setMode("text")}
        >
          ✍️ Text
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "document"}
          className={`mode-pill ${mode === "document" ? "mode-active" : ""}`}
          onClick={() => setMode("document")}
        >
          📄 Document
        </button>
      </div>

      {mode === "text" ? <TextMode config={config} /> : <DocumentMode config={config} />}

      <section className="how-to" aria-label="How to use">
        <h3 className="how-to-title">How to use this tool</h3>
        <ol className="how-to-steps">
          <li><span className="how-to-num">1</span> Choose <strong>Text</strong> for quick snippets, or <strong>Document</strong> for full files.</li>
          <li><span className="how-to-num">2</span> Pick your <strong>target language</strong> and <strong>translation style</strong>.</li>
          <li><span className="how-to-num">3</span> Upload a <strong>Word (.docx)</strong> file for best formatting — PDFs work too but are reconstructed, so fidelity can vary.</li>
          <li><span className="how-to-num">4</span> Click <strong>Translate</strong>, <strong>review &amp; edit</strong> the result, then <strong>Download</strong>.</li>
        </ol>
        <p className="how-to-tip">
          Tip: keep <strong>“Keep tool &amp; technical terms in English”</strong> on so names like ChatGPT, Excel and AI stay in English. Always check the translation before sharing.
        </p>
      </section>

      <footer className="app-footer-rich">
        <span className="foot-brand"><Logo size={28} radius={8} /> Regional Language AI Translator</span>
        <span className="foot-meta">
          <span>Powered by Sarvam AI</span>
          <span className="foot-dot">·</span>
          <span>বাংলা · ಕನ್ನಡ</span>
          <span className="foot-dot">·</span>
          <span>Built for Anudip Foundation · L&amp;D</span>
        </span>
      </footer>
    </div>
  );
}
