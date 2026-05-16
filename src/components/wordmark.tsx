export function Wordmark({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={`font-display text-lg font-extrabold uppercase tracking-tight text-paper ${className}`}
    >
      {name}
    </span>
  );
}
