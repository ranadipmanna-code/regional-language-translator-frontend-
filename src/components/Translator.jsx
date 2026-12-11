import { useEffect, useState } from "react";
import { fetchConfig } from "../api.js";
import TextMode from "./TextMode.jsx";
import DocumentMode from "./DocumentMode.jsx";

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
          <button type="button" className="btn-logout" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      <div className="mode-strip">
        <button
          type="button"
          className={`mode-pill ${mode === "text" ? "mode-active" : ""}`}
          onClick={() => setMode("text")}
        >
          Text
        </button>
        <button
          type="button"
          className={`mode-pill ${mode === "document" ? "mode-active" : ""}`}
          onClick={() => setMode("document")}
        >
          Document (DOCX / PDF)
        </button>
      </div>

      {mode === "text" ? <TextMode config={config} /> : <DocumentMode config={config} />}

      <footer className="app-footer">
        Powered by Sarvam AI · Kannada &amp; Bengali · built for Anudip Foundation
      </footer>
    </div>
  );
}
