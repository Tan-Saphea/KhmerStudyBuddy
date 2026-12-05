import type { Reaction } from "@/lib/types";

const NEUTRAL = "#CBD5E1";

interface Props {
  count: number; // reagents inside (0–2)
  reaction: Reaction | null;
  fx: boolean; // effect animation running
  over: boolean; // something is being dragged over
  onDrop: () => void;
  setOver: (v: boolean) => void;
}

const bubbles = Array.from({ length: 16 }, (_, i) => ({
  x: 6 + ((i * 37) % 82),
  s: 6 + ((i * 5) % 9),
  d: 1.2 + (i % 5) * 0.3,
  delay: (i * 0.17) % 1.5,
}));
const particles = Array.from({ length: 18 }, (_, i) => ({
  x: 4 + ((i * 29) % 86),
  s: 7 + ((i * 3) % 6),
  d: 1.4 + (i % 4) * 0.35,
  delay: (i * 0.11) % 1.2,
  fall: 105 + ((i * 7) % 24),
}));

export function Beaker({ count, reaction, fx, over, onDrop, setOver }: Props) {
  const height = count === 0 ? 0 : count === 1 ? 38 : 66;
  let color = count === 0 ? "transparent" : NEUTRAL;
  if (count === 2 && reaction) color = fx ? reaction.colorAfter : reaction.colorBefore;
  const effect = fx && reaction ? reaction.effect : null;

  return (
    <div
      className={`beaker ${over ? "is-over" : ""} ${effect === "heat" ? "heat" : ""}`}
      onDragOver={(e) => e.preventDefault()}
      onDragEnter={() => setOver(true)}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        onDrop();
      }}
      role="img"
      aria-label={count === 0 ? "កែវទទេ" : `កែវមានសារធាតុ ${count} មុខ`}
    >
      {effect === "heat" &&
        [20, 45, 70].map((x, i) => (
          <span key={x} className="steam" style={{ ["--x" as string]: `${x}%`, ["--delay" as string]: `${i * 0.5}s`, top: -4 }} />
        ))}
      <div className="beaker-rim" />
      <div className="beaker-glass">
        <div className="liquid" style={{ height: `${height}%`, backgroundColor: color }}>
          {effect === "bubbles" &&
            bubbles.map((b, i) => (
              <span
                key={i}
                className="bubble"
                style={{ ["--x" as string]: `${b.x}%`, ["--s" as string]: `${b.s}px`, ["--d" as string]: `${b.d}s`, ["--delay" as string]: `${b.delay}s` }}
              />
            ))}
          {effect === "precipitate" &&
            reaction &&
            particles.map((p, i) => (
              <span
                key={i}
                className="particle"
                style={{
                  ["--x" as string]: `${p.x}%`,
                  ["--s" as string]: `${p.s}px`,
                  ["--d" as string]: `${p.d}s`,
                  ["--delay" as string]: `${p.delay}s`,
                  ["--fall" as string]: `${p.fall}px`,
                  ["--pcolor" as string]: reaction.colorAfter,
                }}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
