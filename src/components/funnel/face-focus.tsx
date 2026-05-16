export function FaceFocus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 280" className={className} fill="none" aria-hidden="true">
      <ellipse cx="130" cy="140" rx="98" ry="120" stroke="#2e2e2e" strokeWidth="1" />
      <ellipse
        cx="130"
        cy="140"
        rx="80"
        ry="100"
        stroke="#2e2e2e"
        strokeWidth="1"
        strokeDasharray="3 7"
      />
      <path
        d="M44 64V46h18 M198 46h18v18 M216 216v18h-18 M62 234H44v-18"
        stroke="#8a8a8a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g
        stroke="#f4f4f5"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M130 66c30 0 49 23 49 54 0 40-23 71-49 88-26-17-49-48-49-88 0-31 19-54 49-54Z" />
        <path d="M104 132q13-9 25 0M132 132q13-9 25 0" />
        <path d="M130 140v27q0 7 9 10" />
        <path d="M112 184q18 12 36 0" />
      </g>
      <circle cx="116" cy="138" r="3.2" fill="#f4f4f5" />
      <circle cx="145" cy="138" r="3.2" fill="#f4f4f5" />
    </svg>
  );
}
