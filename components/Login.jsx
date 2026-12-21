import { useState } from "react";
import Logo from "./Logo.jsx";
import FloatingShapes from "./FloatingShapes.jsx";

// Soft front-door gate. This is a visual/UX login, not hardened security:
// the access code is checked client-side. Swap for real auth (per-user
// accounts on the backend) when you need actual access control.
const ACCESS_CODE = "anudip";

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
        <FloatingShapes variant="dark" />
      </div>

      <form className="login-card" onSubmit={submit}>
        <div className="login-brand">
          <Logo size={44} radius={12} />
          <span className="login-brand-name">Anudip</span>
        </div>

        <h1 className="login-title">Regional Language AI Translator</h1>
        <p className="login-sub">
          English into Indian regional languages — meaning, tone and flow preserved.
        </p>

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

        <p className="login-foot">Internal tool · Anudip Foundation</p>
      </form>
    </div>
  );
}
