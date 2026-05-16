function FaceArt({ variant }: { variant: "before" | "after" }) {
  const after = variant === "after";
  const stroke = after ? "#f4f4f5" : "#6f6f6f";
  const sw = after ? 2.4 : 2;

  return (
    <svg viewBox="0 0 320 360" className="h-full w-full" fill="none" aria-hidden="true">
      <path
        d={
          after
            ? "M160 52C120 52 95 92 93 150C92 196 100 234 117 268C131 296 149 318 160 324C171 318 189 296 203 268C220 234 228 196 227 150C225 92 200 52 160 52Z"
            : "M160 56C116 56 90 98 89 156C88 208 99 258 124 298C140 322 154 332 160 334C166 332 180 322 196 298C221 258 232 208 231 156C230 98 204 56 160 56Z"
        }
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M118 150q12-9 24 0M178 150q12-9 24 0"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
      />
      <circle cx="130" cy="151" r="3" fill={stroke} />
      <circle cx="190" cy="151" r="3" fill={stroke} />
      <path
        d="M114 134q14-7 28-1M178 133q14-6 28 1"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
      />
      <path
        d="M160 158v40q0 8 9 11"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={after ? "M138 232q22 14 44 0" : "M140 236q20 11 40 0"}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
      />
      {after && (
        <g stroke="#f4f4f5" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65">
          <path d="M100 172q24 26 46 30" />
          <path d="M220 172q-24 26-46 30" />
          <path d="M122 274q38 24 76 0" />
        </g>
      )}
    </svg>
  );
}

function Score({ value, dim }: { value: string; dim?: boolean }) {
  return (
    <div
      className={`absolute bottom-6 left-1/2 -translate-x-1/2 border px-4 py-1.5 ${
        dim ? "border-line" : "border-paper"
      }`}
    >
      <span
        className={`font-display text-xl font-extrabold tabular-nums ${
          dim ? "text-muted" : "text-paper"
        }`}
      >
        {value}
      </span>
      <span className="ml-1 text-xs text-muted">/ 10</span>
    </div>
  );
}

export function HeroTransform() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden border border-line bg-gradient-to-b from-surface to-ink">
      <div className="absolute inset-0">
        <FaceArt variant="before" />
        <Score value="6.2" dim />
      </div>
      <div
        className="absolute inset-0"
        style={{ animation: "hero-after 3.6s ease-in-out infinite" }}
      >
        <FaceArt variant="after" />
        <Score value="9.1" />
      </div>
      <div
        className="absolute left-0 right-0 h-px bg-paper"
        style={{
          animation: "hero-scan 3.6s ease-in-out infinite",
          boxShadow: "0 0 14px 1px rgba(244, 244, 245, 0.7)",
        }}
      />
    </div>
  );
}
