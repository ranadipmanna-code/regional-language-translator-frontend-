// App brand mark — the same glyph as the favicon, as a scalable component.
export default function Logo({ size = 42, radius = 13 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Translator"
      style={{ display: "block", flex: "0 0 auto" }}
    >
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a5cf0" />
          <stop offset="1" stopColor="#4335a8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx={radius} fill="url(#logoGrad)" />
      <path
        d="M15 42 L21 20 h4 L31 42 h-4.3 l-1.3-5h-5.8l-1.3 5z M20.5 33.3h3.9L22.4 25.6z"
        fill="#ffffff"
      />
      <path
        d="M33 26 h9 l-2.4-2.6a1 1 0 0 1 1.45-1.37l4.2 4.5a1 1 0 0 1 0 1.37l-4.2 4.5a1 1 0 0 1-1.45-1.37L42 28.6h-9z"
        fill="#cfc8ff"
      />
      <path
        d="M49 40 h-9 l2.4 2.6a1 1 0 0 1-1.45 1.37l-4.2-4.5a1 1 0 0 1 0-1.37l4.2-4.5a1 1 0 0 1 1.45 1.37L40 37.4h9z"
        fill="#cfc8ff"
      />
      <path
        d="M40 54 c0-5 3.5-8 8-8 c2.6 0 4.6 1.3 4.6 3.4 c0 1.8-1.4 3-3.4 3 c-1.2 0-2.1-.6-2.1-1.6 M48 46 v9"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
