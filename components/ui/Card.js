export default function Card({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag
      className={`animate-pop rounded-2xl border border-line bg-surface p-5 shadow-soft ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
