import { Link } from "@/i18n/navigation";

export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  emphasis = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  emphasis?: boolean;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2.5 font-semibold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/50";
  const sizes = {
    sm: "px-6 py-3 text-[11px]",
    md: "px-9 py-4 text-xs",
  };
  const variants = {
    primary: "bg-paper text-ink hover:opacity-85",
    ghost: "border border-line text-paper hover:border-paper",
  };

  return (
    <Link
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      style={
        emphasis
          ? { animation: "cta-pulse 2.4s ease-in-out infinite" }
          : undefined
      }
    >
      {children}
      {emphasis && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animation: "cta-arrow 1.1s ease-in-out infinite" }}
          aria-hidden="true"
        >
          <path d="M5 12h13M12 5l7 7-7 7" />
        </svg>
      )}
    </Link>
  );
}
