import { useRef, useState } from "react";
import { translateDocument, downloadDocument } from "../api.js";
import StyleSelector from "./StyleSelector.jsx";

export default function DocumentMode({ config }) {
  const [file, setFile] = useState(null);
  const [language, setLanguage] = useState(config.languages[0]?.key || "kannada");
  const [style, setStyle] = useState(config.default_style);
  const [protectTerms, setProtectTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null); // { filename, kind, segments, working_docx }
  const [downloading, setDownloading] = useState(false);
  const fileRef = useRef(null);

  const pickFile = (f) => {
    if (!f) return;
    const ok = /\.(pptx|docx|pdf)$/i.test(f.name);
    if (!ok) {
      setError("Please choose a .pptx, .docx or .pdf file.");
      return;
    }
    setError("");
    setResult(null);
    setFile(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    pickFile(e.dataTransfer.files?.[0]);
  };

  const handleTranslate = async () => {
    if (!file) return;
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const data = await translateDocument({
        file,
        targetLanguage: language,
        style,
        protectTerms,
      });
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not translate the document.");
    } finally {
      setLoading(false);
    }
  };

  const editSegment = (index, value) => {
    setResult((prev) => ({
      ...prev,
      segments: prev.segments.map((s) =>
        s.index === index ? { ...s, translated: value } : s
      ),
    }));
  };

  const handleDownload = async () => {
    if (!result) return;
    setDownloading(true);
    setError("");
    try {
      const blob = await downloadDocument({
        workingDocx: result.working_docx,
        filename: result.filename,
        segments: result.segments,
      });
      const stem = (result.filename || "document").replace(/\.[^.]+$/, "");
      const ext = result.kind === "pptx" ? "pptx" : "docx";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${stem}-translated.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || "Download failed.");
    } finally {
      setDownloading(false);
    }
  };

  const langLabel =
    config.languages.find((l) => l.key === language)?.english_name || language;

  return (
    <main className="doc-main">
      <section className="panel doc-controls">
        {/* Upload */}
        <div
          className={`dropzone ${file ? "dropzone-filled" : ""}`}
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".pptx,.docx,.pdf"
            hidden
            onChange={(e) => pickFile(e.target.files?.[0])}
          />
          {file ? (
            <>
              <span className="dz-icon">📄</span>
              <strong>{file.name}</strong>
              <span className="dz-sub">Click to choose a different file</span>
            </>
          ) : (
            <>
              <span className="dz-icon">⬆️</span>
              <strong>Drop your PowerPoint, Word or PDF file here</strong>
              <span className="dz-sub">or click to browse</span>
            </>
          )}
        </div>
        <p className="dz-note">
          💡 <strong>Use PowerPoint (.pptx) for slide decks and Word (.docx) for documents</strong> —
          they keep your exact layout, images, bold and formatting. PDFs are reconstructed
          automatically, so a PDF of a slide deck will not keep its design — upload the .pptx instead.
        </p>

        <div className="doc-row">
          <div className="doc-field">
            <label className="field-label">Target language</label>
            <select className="select" value={language} onChange={(e) => setLanguage(e.target.value)}>
              {config.languages.map((l) => (
                <option key={l.key} value={l.key}>{l.english_name} · {l.label}</option>
              ))}
            </select>
          </div>
          <div className="doc-field">
            <StyleSelector styles={config.styles} selected={style} onChange={setStyle} />
          </div>
        </div>

        <label className="checkbox-field">
          <input type="checkbox" checked={protectTerms} onChange={(e) => setProtectTerms(e.target.checked)} />
          <span>
            Keep tool &amp; technical terms in English
            <span className="checkbox-hint">e.g. ChatGPT, Excel, AI, prompt engineering</span>
          </span>
        </label>

        <button type="button" className="btn-primary" disabled={!file || loading} onClick={handleTranslate}>
          {loading ? "Translating document…" : "Translate document"}
        </button>
        {loading && (
          <p className="doc-hint"><span className="spinner" /> Translating in batches — this is usually quick. (First request may take ~50s if the server was asleep.)</p>
        )}
        {error && <div className="error-banner">{error}</div>}
      </section>

      {/* Editor */}
      {result && (
        <section className="panel doc-editor">
          <div className="doc-editor-head">
            <div>
              <h2 className="panel-title" style={{ margin: 0 }}>Review &amp; edit — {langLabel}</h2>
              <span className="result-meta">
                {result.segment_count} segments · {result.characters} characters
                {result.kind === "pdf"
                  ? " · PDF converted to editable DOCX"
                  : result.kind === "pptx"
                  ? " · slides & layout preserved"
                  : " · same template preserved"}
              </span>
            </div>
            <button type="button" className="btn-primary doc-dl" disabled={downloading} onClick={handleDownload}>
              {downloading ? "Preparing…" : result.kind === "pptx" ? "Download .pptx" : "Download .docx"}
            </button>
          </div>

          <div className="segments">
            {result.segments.map((s) => (
              <div className="segment" key={s.index}>
                <div className="segment-original">{s.original}</div>
                <textarea
                  className="segment-input"
                  dir="auto"
                  value={s.translated || ""}
                  onChange={(e) => editSegment(s.index, e.target.value)}
                  rows={Math.max(1, Math.ceil((s.translated || "").length / 60))}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
