// All backend communication lives here. The frontend only ever talks to our
// own backend — never directly to Sarvam — so the API key stays server-side.
//
// Set VITE_API_BASE_URL in a .env file (local) and in Vercel's environment
// variables (production). Example: https://your-backend.onrender.com

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

async function handle(response) {
  if (!response.ok) {
    let message = `Request failed (HTTP ${response.status}).`;
    try {
      const body = await response.json();
      if (body?.detail) message = body.detail;
    } catch {
      /* keep default message */
    }
    throw new Error(message);
  }
  return response.json();
}

export async function fetchConfig() {
  const response = await fetch(`${API_BASE_URL}/api/languages`);
  return handle(response);
}

export async function translate({
  text,
  targetLanguages,
  style,
  speakerGender,
  protectTerms,
}) {
  const response = await fetch(`${API_BASE_URL}/api/translate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      target_languages: targetLanguages,
      style,
      speaker_gender: speakerGender,
      protect_terms: protectTerms,
    }),
  });
  return handle(response);
}

// ---- Document mode ---------------------------------------------------------

export async function translateDocument({ file, targetLanguage, style, protectTerms }) {
  const form = new FormData();
  form.append("file", file);
  form.append("target_language", targetLanguage);
  form.append("style", style);
  form.append("protect_terms", protectTerms ? "true" : "false");

  const response = await fetch(`${API_BASE_URL}/api/document/translate`, {
    method: "POST",
    body: form,
  });
  return handle(response);
}

export async function downloadDocument({ workingDocx, filename, segments }) {
  const response = await fetch(`${API_BASE_URL}/api/document/download`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ working_docx: workingDocx, filename, segments }),
  });
  if (!response.ok) {
    let message = `Download failed (HTTP ${response.status}).`;
    try {
      const body = await response.json();
      if (body?.detail) message = body.detail;
    } catch {
      /* keep default */
    }
    throw new Error(message);
  }
  return response.blob();
}

export { API_BASE_URL };
