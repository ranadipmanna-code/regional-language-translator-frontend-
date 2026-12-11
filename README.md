# Regional Language AI Translator — Frontend

React + Vite single-page app. Paste English content, pick target language(s)
and a style, and get a natural translation that preserves meaning, tone and flow.

It talks only to our own backend (`VITE_API_BASE_URL`) — never directly to
Sarvam — so the API key stays server-side.

## Features

- English input with live character count and an example loader
- Multi-select target languages (Kannada, Bengali — more later)
- Style selector (Educational, Conversational, Professional, Storytelling)
- Side-by-side output cards with Copy and Download
- Loading and error states; works even before the backend wakes up (fallback config)

## Project structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── api.js                      # all backend calls
    ├── index.css
    └── components/
        ├── LanguageSelector.jsx
        ├── StyleSelector.jsx
        └── ResultCard.jsx
```

## Run locally

```bash
cd frontend
npm install
cp .env.example .env     # point VITE_API_BASE_URL at your backend
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

> Make sure the backend is running and its `ALLOWED_ORIGINS` includes
> `http://localhost:5173`.

## Deploy on Vercel

1. Push this folder to a GitHub repo (`regional-language-translator-frontend`).
2. On Vercel: **Add New → Project**, import the repo.
   Vercel auto-detects Vite (build `npm run build`, output `dist`).
3. **Settings → Environment Variables:**
   - `VITE_API_BASE_URL` = your Render backend URL
     (e.g. `https://regional-language-translator-backend.onrender.com`)
4. Deploy. Then copy your Vercel URL into the backend's `ALLOWED_ORIGINS`
   env var on Render and redeploy the backend so CORS allows your site.

> Environment variables are baked in at build time. If you change
> `VITE_API_BASE_URL`, redeploy the frontend.
