import { useState } from "react";

// One translated-output panel: language heading, the text, and copy/download.
export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.translated_text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([result.translated_text], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `translation-${result.target_language_key}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="result-card">
      <div className="result-head">
        <h3 className="result-title">{result.target_language}</h3>
        <span className="result-meta">
          {result.style} · {result.characters} chars · {result.chunks} chunk
          {result.chunks === 1 ? "" : "s"}
        </span>
      </div>
      <div className="result-body" dir="auto">
        {result.translated_text}
      </div>
      <div className="result-actions">
        <button type="button" className="btn-ghost" onClick={handleCopy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
        <button type="button" className="btn-ghost" onClick={handleDownload}>
          Download
        </button>
      </div>
    </div>
  );
}
