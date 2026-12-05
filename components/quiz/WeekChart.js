// 7-day activity: questions answered per day. SVG bars with visible numbers (not color alone).
export default function WeekChart({ week }) {
  const W = 336, H = 160, top = 22, bottom = 28, gap = 10;
  const bw = (W - gap * 6) / 7;
  const max = Math.max(1, ...week.map((d) => d.questions));
  const total = week.reduce((s, d) => s + d.questions, 0);
  const summary = week.map((d) => `${d.label} ${d.questions}`).join(", ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`សំណួរដែលបានធ្វើក្នុង ៧ ថ្ងៃចុងក្រោយ សរុប ${total}៖ ${summary}`} className="mx-auto h-auto w-full max-w-lg">
      <line x1="0" x2={W} y1={H - bottom} y2={H - bottom} className="stroke-line" strokeWidth="2" />
      {week.map((d, i) => {
        const h = d.questions === 0 ? 3 : Math.max(8, (d.questions / max) * (H - top - bottom));
        const x = i * (bw + gap);
        const last = i === week.length - 1;
        return (
          <g key={d.date}>
            <rect x={x} y={H - bottom - h} width={bw} height={h} rx="6" className={d.questions ? "fill-primary" : "fill-line"} opacity={d.questions && !last ? 0.75 : 1} />
            <text x={x + bw / 2} y={H - bottom - h - 6} textAnchor="middle" className="fill-ink text-[13px] font-bold">{d.questions || ""}</text>
            <text x={x + bw / 2} y={H - 8} textAnchor="middle" className={`text-[13px] ${last ? "fill-primary font-bold" : "fill-ink/70"}`}>{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
