export default function Skeleton({ className = "" }) {
  return <div aria-hidden className={`animate-pulse rounded-xl bg-line ${className}`} />;
}
