"use client";

import { useMemo, useRef, useState } from "react";

const W = 600;
const H = 420;
const U = 30; // pixels per unit
const CX = W / 2;
const CY = H / 2;
const XMAX = W / 2 / U; // 10
const YMAX = H / 2 / U; // 7
const sx = (x: number) => CX + x * U;
const sy = (y: number) => CY - y * U;

type Mode = "quad" | "sin";

const fmt = (n: number, d = 2) => {
  const s = Number(n.toFixed(d)).toString();
  return s === "-0" ? "0" : s;
};
const signed = (n: number) => (n < 0 ? `− ${fmt(Math.abs(n))}` : `+ ${fmt(n)}`);

function Slider(props: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const { label, value, min, max, step, onChange } = props;
  return (
    <label className="block">
      <span className="flex items-center justify-between font-medium">
        <span>{label}</span>
        <span className="rounded-lg bg-primary/10 px-2 font-bold text-primary tabular-nums">{fmt(value, 1)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-11 w-full cursor-pointer accent-primary"
      />
    </label>
  );
}

export function MathLab() {
  const [mode, setMode] = useState<Mode>("quad");
  const [q, setQ] = useState({ a: 1, b: 0, c: -2 });
  const [s, setS] = useState({ a: 2, b: 1 });
  const [x0, setX0] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  const f = (x: number) => (mode === "quad" ? q.a * x * x + q.b * x + q.c : s.a * Math.sin(s.b * x));
  const df = (x: number) => (mode === "quad" ? 2 * q.a * x + q.b : s.a * s.b * Math.cos(s.b * x));

  const path = useMemo(() => {
    const fn = (x: number) => (mode === "quad" ? q.a * x * x + q.b * x + q.c : s.a * Math.sin(s.b * x));
    let d = "";
    let pen = false;
    for (let x = -XMAX; x <= XMAX + 1e-9; x += 0.05) {
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) > 60) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)} `;
      pen = true;
    }
    return d;
  }, [mode, q, s]);

  // vertex and roots (quadratic only)
  const quad = useMemo(() => {
    const { a, b, c } = q;
    if (Math.abs(a) < 1e-9) return { linear: true as const, vertex: null, roots: [] as number[], disc: 0 };
    const vx = -b / (2 * a);
    const disc = b * b - 4 * a * c;
    const roots = disc < 0 ? [] : disc === 0 ? [-b / (2 * a)] : [(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)];
    return { linear: false as const, vertex: { x: vx, y: a * vx * vx + b * vx + c }, roots, disc };
  }, [q]);

  const moveTo = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * W;
    setX0(Math.max(-XMAX, Math.min(XMAX, (x - CX) / U)));
  };

  const y0 = f(x0);
  const m = df(x0);
  const k = y0 - m * x0;
  const inView = Math.abs(y0) <= YMAX + 1;

  const grid = [];
  for (let i = -XMAX; i <= XMAX; i++) {
    grid.push(<line key={`v${i}`} x1={sx(i)} y1={0} x2={sx(i)} y2={H} stroke="#E2E8F0" strokeWidth={i === 0 ? 0 : 1} />);
  }
  for (let j = -YMAX; j <= YMAX; j++) {
    grid.push(<line key={`h${j}`} x1={0} y1={sy(j)} x2={W} y2={sy(j)} stroke="#E2E8F0" strokeWidth={j === 0 ? 0 : 1} />);
  }

  const eq =
    mode === "quad"
      ? `y = ${fmt(q.a)}x² ${signed(q.b)}x ${signed(q.c)}`
      : `y = ${fmt(s.a)} · sin(${fmt(s.b)}x)`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <div role="tablist" aria-label="ជ្រើសរើសអនុគមន៍" className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-surface p-1.5">
          {([
            ["quad", "ដឺក្រេទី២  y = ax² + bx + c"],
            ["sin", "ស៊ីនុស  y = a·sin(bx)"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`min-h-11 rounded-xl px-2 text-sm font-bold transition active:translate-y-px sm:text-base ${
                mode === id ? "bg-primary text-white" : "text-muted hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="block w-full touch-none select-none"
            role="img"
            aria-label={`ក្រាបនៃអនុគមន៍ ${eq}`}
            onPointerDown={(e) => {
              dragging.current = true;
              (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
              moveTo(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            {grid}
            {/* axes */}
            <line x1={0} y1={CY} x2={W} y2={CY} stroke="#0F172A" strokeWidth={1.5} />
            <line x1={CX} y1={0} x2={CX} y2={H} stroke="#0F172A" strokeWidth={1.5} />
            <text x={W - 14} y={CY - 8} fontSize={14} fill="#0F172A">x</text>
            <text x={CX + 8} y={14} fontSize={14} fill="#0F172A">y</text>
            {Array.from({ length: 9 }, (_, i) => (i - 4) * 2)
              .filter((v) => v !== 0)
              .map((v) => (
                <text key={`tx${v}`} x={sx(v)} y={CY + 16} fontSize={11} textAnchor="middle" fill="#64748B">{v}</text>
              ))}
            {[-6, -4, -2, 2, 4, 6].map((v) => (
              <text key={`ty${v}`} x={CX - 6} y={sy(v) + 4} fontSize={11} textAnchor="end" fill="#64748B">{v}</text>
            ))}
            <text x={CX - 6} y={CY + 16} fontSize={11} textAnchor="end" fill="#64748B">0</text>

            {/* tangent line */}
            {inView && (
              <line
                x1={sx(-XMAX)}
                y1={sy(m * -XMAX + k)}
                x2={sx(XMAX)}
                y2={sy(m * XMAX + k)}
                stroke="#F59E0B"
                strokeWidth={2.5}
                strokeDasharray="7 5"
              />
            )}
            {/* curve */}
            <path d={path} fill="none" stroke="#059669" strokeWidth={3.5} strokeLinejoin="round" />

            {/* vertex and roots */}
            {mode === "quad" && quad.vertex && Math.abs(quad.vertex.y) <= YMAX && Math.abs(quad.vertex.x) <= XMAX && (
              <g>
                <circle cx={sx(quad.vertex.x)} cy={sy(quad.vertex.y)} r={6} fill="#FFFFFF" stroke="#16A34A" strokeWidth={3} />
                <text x={sx(quad.vertex.x) + 10} y={sy(quad.vertex.y) - 10} fontSize={13} fontWeight={700} fill="#16A34A">កំពូល</text>
              </g>
            )}
            {mode === "quad" &&
              quad.roots.filter((r) => Math.abs(r) <= XMAX).map((r, i) => (
                <g key={i}>
                  <rect x={sx(r) - 5} y={CY - 5} width={10} height={10} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
                  <text x={sx(r)} y={CY + 30} fontSize={12} fontWeight={700} textAnchor="middle" fill="#0F172A">ឫស</text>
                </g>
              ))}

            {/* draggable point */}
            {inView && (
              <g>
                <line x1={sx(x0)} y1={CY} x2={sx(x0)} y2={sy(y0)} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="3 3" />
                <circle
                  cx={sx(x0)}
                  cy={sy(y0)}
                  r={11}
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth={3}
                  tabIndex={0}
                  role="slider"
                  aria-label="ចំណុចប៉ះលើក្រាប (ប្រើព្រួញឆ្វេងស្តាំដើម្បីរំកិល)"
                  aria-valuemin={-XMAX}
                  aria-valuemax={XMAX}
                  aria-valuenow={Number(fmt(x0))}
                  className="cursor-grab"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") setX0((v) => Math.max(-XMAX, v - 0.1));
                    if (e.key === "ArrowRight") setX0((v) => Math.min(XMAX, v + 0.1));
                  }}
                />
              </g>
            )}
          </svg>
        </div>
        <p className="text-sm text-muted">ទាញចំណុចពណ៌លឿងលើក្រាប ឬចុចកន្លែងណាក៏បាន ដើម្បីរំកិលបន្ទាត់ប៉ះ។</p>
      </div>

      <div className="space-y-4">
        <section className="space-y-1 rounded-2xl border border-border bg-surface p-4" aria-label="ប៉ារ៉ាម៉ែត្រ">
          <h2 className="text-lg font-bold">ប៉ារ៉ាម៉ែត្រ</h2>
          <p className="rounded-xl bg-background p-2 text-center text-lg font-bold">{eq}</p>
          {mode === "quad" ? (
            <>
              <Slider label="a" value={q.a} min={-3} max={3} step={0.1} onChange={(a) => setQ({ ...q, a })} />
              <Slider label="b" value={q.b} min={-6} max={6} step={0.1} onChange={(b) => setQ({ ...q, b })} />
              <Slider label="c" value={q.c} min={-6} max={6} step={0.1} onChange={(c) => setQ({ ...q, c })} />
            </>
          ) : (
            <>
              <Slider label="a (អំព្លីទុត)" value={s.a} min={-5} max={5} step={0.1} onChange={(a) => setS({ ...s, a })} />
              <Slider label="b (ប្រេកង់)" value={s.b} min={0.1} max={4} step={0.1} onChange={(b) => setS({ ...s, b })} />
            </>
          )}
        </section>

        {mode === "quad" && (
          <section className="rounded-2xl border border-border bg-surface p-4" aria-label="កំពូល និងឫស">
            <h2 className="mb-2 text-lg font-bold">កំពូល និងឫស</h2>
            {quad.linear ? (
              <p>ពេល a = 0 ក្រាបជាបន្ទាត់ត្រង់ មិនមានកំពូលទេ។</p>
            ) : (
              <ul className="space-y-1">
                <li>កំពូល (Vertex)៖ <strong>({fmt(quad.vertex!.x)}, {fmt(quad.vertex!.y)})</strong></li>
                <li>
                  ឫស (Roots)៖{" "}
                  {quad.roots.length === 0 ? (
                    <strong>គ្មានឫសពិត (Δ = {fmt(quad.disc)} &lt; 0)</strong>
                  ) : (
                    <strong>{quad.roots.map((r) => `x = ${fmt(r)}`).join(" , ")}</strong>
                  )}
                </li>
              </ul>
            )}
          </section>
        )}

        <section className="rounded-2xl border border-border bg-surface p-4" aria-label="បន្ទាត់ប៉ះ និងដេរីវេ">
          <h2 className="mb-2 text-lg font-bold">បន្ទាត់ប៉ះ និងដេរីវេ</h2>
          <ul className="space-y-1 tabular-nums">
            <li>ចំណុចប៉ះ៖ <strong>({fmt(x0)}, {fmt(y0)})</strong></li>
            <li>ដេរីវេ f′(x) ត្រង់ x = {fmt(x0)}៖ <strong className="text-warning">{fmt(m)}</strong></li>
            <li>បន្ទាត់ប៉ះ៖ <strong>y = {fmt(m)}x {signed(k)}</strong></li>
          </ul>
          <p className="mt-2 text-sm text-muted">
            {Math.abs(m) < 0.05 ? "ដេរីវេ ≈ 0៖ បន្ទាត់ប៉ះដេក ជាចំណុចអតិបរមា ឬអប្បបរមា។" : m > 0 ? "ដេរីវេវិជ្ជមាន៖ អនុគមន៍កំពុងកើន។" : "ដេរីវេអវិជ្ជមាន៖ អនុគមន៍កំពុងចុះ។"}
          </p>
        </section>
      </div>
    </div>
  );
}
