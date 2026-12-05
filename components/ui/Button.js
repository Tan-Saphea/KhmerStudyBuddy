import { Loader2 } from "lucide-react";

const variants = {
  primary: "bg-primary text-white hover:bg-primary/90 font-bold",
  secondary: "bg-surface text-ink border-2 border-line hover:bg-background font-semibold",
  ghost: "bg-transparent text-primary hover:bg-primary/10 font-semibold shadow-none",
};

export default function Button({
  variant = "primary",
  loading = false,
  className = "",
  children,
  disabled,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`btn-chunky focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-2 text-base disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
