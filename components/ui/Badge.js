const tones = {
  primary: "bg-primary/10 text-primary",
  success: "bg-secondary/10 text-secondary",
  neutral: "bg-line text-ink",
  danger: "bg-danger/10 text-danger",
  warn: "bg-warn/10 text-warn",
};

export default function Badge({ tone = "primary", icon: Icon, children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-sm font-semibold ${tones[tone]} ${className}`}>
      {Icon && <Icon className="size-4" aria-hidden />}
      {children}
    </span>
  );
}
