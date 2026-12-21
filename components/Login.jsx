import { useState } from "react";
import Logo from "./Logo.jsx";
import FloatingShapes from "./FloatingShapes.jsx";

// Soft front-door gate. This is a visual/UX login, not hardened security:
// the access code is checked client-side. Swap for real auth (per-user
// accounts on the backend) when you need actual access control.
const ACCESS_CODE = "anudip";

const FEATURES = [
  {
    title: "Formatting stays intact",
    desc: "Headings, bold, images, tables and layout are preserved — only the words change.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /><path d="M9.5 13h6M9.5 16.5h4" />
      </svg>
    ),
  },
  {
    title: "Word & PDF ready",
    desc: "Upload a .docx for pixel-faithful output, or a PDF — it’s rebuilt automatically.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12" /><path d="M8 11l4 4 4-4" /><path d="M5 20h14" />
      </svg>
    ),
  },
  {
    title: "Context-aware tone",
    desc: "Choose educational, conversational or professional — meaning and tone carry over.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c5 0 8 2.9 8 6.5S17 16 12 16a11 11 0 0 1-3-.4L4 17l1.2-3.4A7 7 0 0 1 4 9.5C4 5.9 7 3 12 3z" />
      </svg>
    ),
  },
];

export default function Login({ onEnter }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (code.trim().toLowerCase() !== ACCESS_CODE) {
      setError("Incorrect access code.");
      return;
    }
    onEnter({ name: name.trim() });
  };

  return (
    <div className="login">
      {/* Animated backdrop */}
      <div className="login-bg">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
        <span className="grid-overlay" />
        <span className="login-glow" />
        <FloatingShapes variant="dark" />
      </div>

      <div className="login-shell">
        {/* ---------- Left: brand / marketing hero ---------- */}
        <section className="login-hero">
          <div className="login-brand">
            <Logo size={46} radius={13} />
            <span className="login-brand-name">Anudip</span>
            <span className="login-badge">Internal tool</span>
          </div>

          <h1 className="hero-title">
            Learning content, fluent in <span className="hero-accent">India’s languages</span>.
          </h1>
          <p className="hero-sub">
            Translate facilitator guides and course material into regional languages while
            keeping meaning, tone and every bit of formatting exactly as it was.
          </p>

          <ul className="hero-feats">
            {FEATURES.map((f) => (
              <li key={f.title} className="hero-feat">
                <span className="hero-feat-icon">{f.icon}</span>
                <span className="hero-feat-text">
                  <strong>{f.title}</strong>
                  <span>{f.desc}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="hero-langs">
            <span className="hero-langs-label">Available now</span>
            <span className="lang-chip">বাংলা · Bengali</span>
            <span className="lang-chip">ಕನ್ನಡ · Kannada</span>
            <span className="lang-chip lang-chip--soft">+ more soon</span>
          </div>
        </section>

        {/* ---------- Right: sign-in card ---------- */}
        <form className="login-card" onSubmit={submit}>
          <div className="login-card-head">
            <h2 className="login-card-title">Welcome back</h2>
            <p className="login-card-sub">Sign in to start translating.</p>
          </div>

          <label className="login-label" htmlFor="login-name">Name</label>
          <input
            id="login-name"
            className="login-input"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
          />

          <label className="login-label" htmlFor="login-code">Access code</label>
          <input
            id="login-code"
            className="login-input"
            type="password"
            placeholder="Enter access code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-btn">
            Enter
            <span className="login-btn-arrow">→</span>
          </button>

          <p className="login-foot">Internal tool · Anudip Foundation · L&amp;D</p>
        </form>
      </div>
    </div>
  );
}
