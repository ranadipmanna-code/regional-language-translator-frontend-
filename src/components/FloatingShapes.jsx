// Decorative, slowly-drifting SVG shapes for the background.
// Purely visual (aria-hidden, pointer-events: none). Honors
// prefers-reduced-motion via CSS. `variant`:
//   "dark"  -> light shapes, for the indigo login backdrop
//   "light" -> indigo shapes, for the pale app background
const S = "http://www.w3.org/2000/svg";

// Each shape uses currentColor so the CSS variant controls the tint.
const Bubble = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 5h16v11H9l-4 3v-3H4z" strokeLinejoin="round" />
    <path d="M8 9h8M8 12h5" strokeLinecap="round" />
  </svg>
);
const Translate = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7h7M7.5 5v2c0 3.5-1.8 6-4 7" />
    <path d="M6 11c.8 1.9 2.5 3.3 4.5 4" />
    <path d="M12.5 19l3.5-8 3.5 8M13.8 16h4.4" />
  </svg>
);
const Doc = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v4h4" />
    <path d="M9.5 12h6M9.5 15h6M9.5 18h4" strokeLinecap="round" />
  </svg>
);
const Globe = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c3 2.4 3 14.1 0 17M12 3.5c-3 2.4-3 14.1 0 17" />
  </svg>
);
const Ring = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="10" strokeDasharray="2 5" strokeLinecap="round" />
  </svg>
);
const Spark = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="currentColor">
    <path d="M12 2c.6 5 1.8 7.4 7 8-5.2.6-6.4 3-7 8-.6-5-1.8-7.4-7-8 5.2-.6 6.4-3 7-8z" />
  </svg>
);
const Quote = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="currentColor">
    <path d="M7 15c-1.7 0-3-1.3-3-3s1.3-3 3-3c.2-2.2 1.2-3.3 3-4-1 .9-1.4 1.9-1.3 3.2C9.6 8.6 11 10.1 11 12c0 1.7-1.3 3-3 3zm9 0c-1.7 0-3-1.3-3-3s1.3-3 3-3c.2-2.2 1.2-3.3 3-4-1 .9-1.4 1.9-1.3 3.2C18.6 8.6 20 10.1 20 12c0 1.7-1.3 3-3 3z" />
  </svg>
);
const Dots = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="currentColor">
    <circle cx="5" cy="12" r="2.2" /><circle cx="12" cy="12" r="2.2" /><circle cx="19" cy="12" r="2.2" />
  </svg>
);
const Diamond = () => (
  <svg viewBox="0 0 24 24" xmlns={S} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M12 3l9 9-9 9-9-9z" />
  </svg>
);
// Language glyphs rendered as SVG text (uses the system Indic fonts).
const Glyph = ({ ch }) => (
  <svg viewBox="0 0 24 24" xmlns={S}>
    <text x="12" y="17" textAnchor="middle" fontSize="18" fill="currentColor"
      fontFamily="'Noto Sans', 'Segoe UI', system-ui, sans-serif">{ch}</text>
  </svg>
);

const SHAPES = [
  { c: "fs-1", el: <Bubble /> },
  { c: "fs-2", el: <Translate /> },
  { c: "fs-3", el: <Doc /> },
  { c: "fs-4", el: <Globe /> },
  { c: "fs-5", el: <Ring /> },
  { c: "fs-6", el: <Spark /> },
  { c: "fs-7", el: <Quote /> },
  { c: "fs-8", el: <Dots /> },
  { c: "fs-9", el: <Glyph ch="অ" /> },
  { c: "fs-10", el: <Glyph ch="ಅ" /> },
  { c: "fs-11", el: <Glyph ch="A" /> },
  { c: "fs-12", el: <Diamond /> },
];

export default function FloatingShapes({ variant = "light", fixed = false }) {
  return (
    <div className={`fshapes fshapes--${variant}${fixed ? " app-shapes" : ""}`} aria-hidden="true">
      {SHAPES.map((s) => (
        <span key={s.c} className={`fshape ${s.c}`}>{s.el}</span>
      ))}
    </div>
  );
}
