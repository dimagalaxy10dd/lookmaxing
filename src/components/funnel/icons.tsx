import type { ReactNode } from "react";

const GLYPHS: Record<string, ReactNode> = {
  male: (
    <>
      <circle cx="10" cy="14" r="6" />
      <path d="M14.5 9.5 21 3" />
      <path d="M16 3h5v5" />
    </>
  ),
  female: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M12 15v7M9 19h6" />
    </>
  ),
  book: (
    <>
      <path d="M12 6v14" />
      <path d="M12 6C10 4.5 7 4 4 4v14c3 0 6 .5 8 2" />
      <path d="M12 6c2-1.5 5-2 8-2v14c-3 0-6 .5-8 2" />
    </>
  ),
  face: (
    <>
      <path d="M12 3.4c3.7 0 6.1 2.8 6.1 6.6 0 4.9-2.9 8.7-6.1 10.6C8.8 18.7 5.9 14.9 5.9 10c0-3.8 2.4-6.6 6.1-6.6Z" />
      <path d="M8.8 9.7q1.4-1 2.7 0M12.5 9.7q1.4-1 2.7 0" />
      <path d="M12 11.4v3.1q0 .9 1.1 1.2" />
    </>
  ),
  body: (
    <>
      <circle cx="12" cy="6" r="3" />
      <path d="M12 9v8" />
      <path d="M6 13l6-2 6 2" />
      <path d="M12 17l-4 5M12 17l4 5" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 14l7-6 7 6" />
      <path d="M5 19l7-6 7 6" />
    </>
  ),
  skin: (
    <path d="M12 3.5c3.6 4 6.5 7.9 6.5 11.6a6.5 6.5 0 0 1-13 0c0-3.7 2.9-7.6 6.5-11.6z" />
  ),
  hair: (
    <>
      <path d="M3.5 7.5h17" />
      <path d="M6.5 7.5v9M10 7.5v9M13.5 7.5v9M17 7.5v9" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 6" />,
  upload: (
    <>
      <path d="M12 16V4" />
      <path d="M7 9l5-5 5 5" />
      <path d="M4.5 14v3.5A2.5 2.5 0 0 0 7 20h10a2.5 2.5 0 0 0 2.5-2.5V14" />
    </>
  ),
  camera: (
    <>
      <path d="M3 8a2 2 0 0 1 2-2h2.5l1.6-2.4A1 1 0 0 1 12 3h0a1 1 0 0 1 .9.6L14.5 6H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <circle cx="12" cy="12.5" r="3.6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3.2 2" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="1.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="1.5" />
      <path d="M3 10.5h18" />
    </>
  ),
  replace: (
    <>
      <path d="M4 12a8 8 0 0 1 13.4-5.9" />
      <path d="M17.6 3v3.6H14" />
      <path d="M20 12a8 8 0 0 1-13.4 5.9" />
      <path d="M6.4 21v-3.6H10" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.7 2.8 2.7 15.2 0 18M12 3c-2.7 2.8-2.7 15.2 0 18" />
    </>
  ),
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {GLYPHS[name]}
    </svg>
  );
}
