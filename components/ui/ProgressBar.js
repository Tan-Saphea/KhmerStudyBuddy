export default function ProgressBar({ value = 0, label, className = "" }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={`h-3 w-full overflow-hidden rounded-full bg-line ${className}`}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-400 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
