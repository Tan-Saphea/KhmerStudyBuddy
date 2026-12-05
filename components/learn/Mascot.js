export default function Mascot({ className = "size-16", title = "Study Buddy" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title}>
      {/* graduation cap */}
      <polygon points="60,6 106,26 60,46 14,26" className="fill-ink" />
      <path d="M36 36v12c0 5 11 9 24 9s24-4 24-9V36L60 46z" className="fill-ink" />
      <line x1="100" y1="29" x2="100" y2="50" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="53" r="4" className="fill-secondary" />
      {/* antenna */}
      {/* head */}
      <rect x="22" y="52" width="76" height="52" rx="22" className="fill-primary" />
      <rect x="30" y="60" width="60" height="36" rx="16" className="fill-surface" />
      {/* eyes */}
      <circle cx="47" cy="78" r="6" className="fill-ink" />
      <circle cx="73" cy="78" r="6" className="fill-ink" />
      <circle cx="49" cy="76" r="2" className="fill-surface" />
      <circle cx="75" cy="76" r="2" className="fill-surface" />
      {/* smile */}
      <path d="M51 89q9 7 18 0" fill="none" className="stroke-primary" strokeWidth="3" strokeLinecap="round" />
      {/* ears */}
      <rect x="14" y="68" width="8" height="20" rx="4" className="fill-secondary" />
      <rect x="98" y="68" width="8" height="20" rx="4" className="fill-secondary" />
    </svg>
  );
}
