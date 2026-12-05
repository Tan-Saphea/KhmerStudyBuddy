"use client";
import { useId } from "react";

// Every scene is a pure function of t (0..1), elapsed seconds and the slider params,
// so it can be replayed, paused at the end, or re-rendered when a slider moves.
// Liquid colours below are real chemistry colours (pink indicator, blue copper salt), not UI colours.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const rnd = (k) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => {
  const [r1, g1, b1] = hex(a), [r2, g2, b2] = hex(b);
  return `rgb(${Math.round(lerp(r1, r2, k))},${Math.round(lerp(g1, g2, k))},${Math.round(lerp(b1, b2, k))})`;
};
const sign = (n) => (n < 0 ? "−" : "");

function Svg({ label, children }) {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label={label} className="w-full">
      {children}
    </svg>
  );
}
const Table = () => <line x1="30" x2="290" y1="204" y2="204" className="stroke-line" strokeWidth="4" strokeLinecap="round" />;
const T = ({ x, y, children, size = 13, anchor = "middle", bold = false }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} className="fill-ink">{children}</text>
);

function Beaker({ level = 0.7, color = "#BAE6FD", opacity = 0.5, x = 90, y = 60, w = 140, h = 140, label, children }) {
  const id = useId();
  const bottom = y + h;
  const top = bottom - h * level;
  const d = `M${x} ${y} V${bottom - 12} Q${x} ${bottom} ${x + 12} ${bottom} H${x + w - 12} Q${x + w} ${bottom} ${x + w} ${bottom - 12} V${y}`;
  return (
    <g>
      <defs><clipPath id={id}><path d={`${d} Z`} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={top} width={w} height={bottom - top} fill={color} opacity={opacity} />
        {children}
      </g>
      <path d={d} fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {label && <T x={x + w / 2} y={bottom + 28} bold>{label}</T>}
    </g>
  );
}

/** Drops falling from a dropper into the beaker. */
function Dropper({ t, label, from, to, count = 6, fill = "#BAE6FD" }) {
  const span = (to - from) / count;
  return (
    <g>
      <rect x="150" y="6" width="20" height="38" rx="6" className="fill-surface stroke-ink" strokeWidth="2.5" />
      <T x="160" y="26" size={10} bold>{label}</T>
      {Array.from({ length: count }, (_, i) => {
        const f = seg(t, from + i * span, from + i * span + span * 0.9);
        return f > 0 && f < 1 ? <circle key={i} cx="160" cy={lerp(50, 120, f * f)} r="4" fill={fill} className="stroke-ink" strokeWidth="1" /> : null;
      })}
    </g>
  );
}

function Bubbles({ elapsed, rate, life = 1.4, x0 = 105, w = 110, yBottom = 190, yTop = 70, r = 3.5 }) {
  if (rate <= 0 || elapsed <= 0) return null;
  const first = Math.max(0, Math.floor((elapsed - life) * rate));
  const last = Math.floor(elapsed * rate);
  const out = [];
  for (let k = first; k <= last; k++) {
    const f = (elapsed - k / rate) / life;
    if (f < 0 || f > 1) continue;
    out.push(<circle key={k} cx={x0 + rnd(k) * w + Math.sin(f * 9 + k) * 3} cy={lerp(yBottom, yTop, f)} r={r * (0.7 + rnd(k + 7) * 0.8)} fill="#FFFFFF" fillOpacity="0.85" className="stroke-ink/50" strokeWidth="1" />);
  }
  return <g>{out}</g>;
}

function Precipitate({ t, from, fill, stroke, n = 30 }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const s = from + rnd(i) * 0.3;
        const f = seg(t, s, s + 0.35);
        return t > s ? <circle key={i} cx={102 + rnd(i + 50) * 116} cy={lerp(110, 190 - rnd(i + 9) * 8, f)} r="3.5" fill={fill} stroke={stroke} strokeWidth="1" /> : null;
      })}
      <rect x="90" y={200 - 16 * seg(t, from + 0.2, 1)} width="140" height={16 * seg(t, from + 0.2, 1)} fill={fill} stroke={stroke} strokeWidth="1" />
    </g>
  );
}

// ------------------------------------------------------------------ chemistry
function HclNaoh({ t }) {
  const k = seg(t, 0.45, 0.9);
  return (
    <Svg label="ពែង NaOH ពណ៌ផ្កាឈូក ប្រែទៅគ្មានពណ៌ពេលស្រក់ HCl">
      <Table />
      <Beaker color={mix("#EC4899", "#BAE6FD", k)} opacity={lerp(0.6, 0.35, k)} label="NaOH + phenolphthalein" />
      <Dropper t={t} label="HCl" from={0.05} to={0.7} />
      <T x="240" y="120" anchor="start" bold>pH ≈ {t > 0 ? Math.round(13 - 6 * k) : 13}</T>
    </Svg>
  );
}

function AgnO3NaCl({ t }) {
  return (
    <Svg label="កករពណ៌ស AgCl កើតឡើងហើយធ្លាក់ទៅបាតពែង">
      <Table />
      <Beaker level={0.65} opacity={0.3} label="NaCl + AgNO₃">
        <rect x="90" y="109" width="140" height="91" fill="#FFFFFF" opacity={0.5 * seg(t, 0.2, 0.7)} />
        <Precipitate t={t} from={0.25} fill="#FFFFFF" stroke="#94A3B8" />
      </Beaker>
      <Dropper t={t} label="AgNO₃" from={0.05} to={0.3} count={4} />
      {t > 0.5 && <T x="250" y="190" anchor="start" size={12} bold>AgCl ↓</T>}
    </Svg>
  );
}

function CuSo4Naoh({ t }) {
  const k = seg(t, 0.3, 0.9);
  return (
    <Svg label="កករពណ៌ខៀវស្រាល Cu(OH)₂ កើតឡើងក្នុងសូលុយស្យុងស្ពាន់ស៊ុលហ្វាត">
      <Table />
      <Beaker level={0.65} color={mix("#2563EB", "#BFDBFE", k)} opacity={0.55} label="CuSO₄ + NaOH">
        <Precipitate t={t} from={0.25} fill="#7DD3FC" stroke="#0369A1" />
      </Beaker>
      <Dropper t={t} label="NaOH" from={0.05} to={0.3} count={4} />
      {t > 0.5 && <T x="250" y="190" anchor="start" size={12} bold>Cu(OH)₂ ↓</T>}
    </Svg>
  );
}

function ZnHcl({ t, elapsed }) {
  return (
    <Svg label="ដុំស័ង្កសីក្នុង HCl បញ្ចេញពពុះឧស្ម័នអ៊ីដ្រូសែន">
      <Table />
      <Beaker level={0.7} opacity={0.4} label="Zn + HCl">
        <ellipse cx="160" cy="190" rx={26 * (1 - 0.25 * t)} ry={9 * (1 - 0.25 * t)} fill="#94A3B8" className="stroke-ink" strokeWidth="2" />
        <Bubbles elapsed={elapsed} rate={t > 0 ? 7 : 0} x0={130} w={60} />
      </Beaker>
      {t > 0.1 && <T x="250" y="100" anchor="start" bold>H₂ ↑</T>}
    </Svg>
  );
}

function VinegarSoda({ t, elapsed }) {
  const foam = 52 * seg(t, 0.1, 0.8);
  return (
    <Svg label="ពពុះ CO₂ ច្រើនក្រាស់ឡើងលើក្នុងជាតិខ្មេះ">
      <Table />
      <Beaker level={0.5} color="#FDE68A" opacity={0.35} label="ជាតិខ្មេះ + NaHCO₃">
        {Array.from({ length: 22 }, (_, i) => (
          <circle key={i} cx={98 + rnd(i) * 124} cy={130 - foam * (0.3 + rnd(i + 3) * 0.7)} r={foam > 0 ? 6 + rnd(i + 5) * 6 : 0} fill="#FFFFFF" className="stroke-ink/40" strokeWidth="1" />
        ))}
        <Bubbles elapsed={elapsed} rate={t > 0.05 ? 16 : 0} life={1} yTop={120} />
      </Beaker>
      <Dropper t={t} label="NaHCO₃" from={0.02} to={0.2} count={4} fill="#FFFFFF" />
      {t > 0.2 && <T x="250" y="110" anchor="start" bold>CO₂ ↑</T>}
    </Svg>
  );
}

const rateOf = (p) => 1.5 * p.conc * Math.pow(1.5, (p.temp - 20) / 10);

function RateMgHcl({ t, elapsed, params }) {
  const rate = rateOf(params);
  const count = t > 0 ? Math.floor(elapsed * rate) : 0;
  return (
    <Svg label={`ពពុះ H₂ ពីម៉ាញេស្យ៉ូម ល្បឿនប្រហែល ${rate.toFixed(1)} ពពុះក្នុងមួយវិនាទី`}>
      <Table />
      <Beaker level={0.72} color={mix("#BAE6FD", "#FCD34D", (params.temp - 20) / 40)} opacity={0.45} label={`Mg + HCl ${params.conc} M · ${params.temp}°C`}>
        <rect x="120" y="184" width="80" height="9" rx="4" fill="#CBD5E1" className="stroke-ink" strokeWidth="2" />
        <Bubbles elapsed={elapsed} rate={t > 0 ? rate : 0} x0={120} w={80} yBottom={182} yTop={78} r={3} />
      </Beaker>
      <T x="250" y="90" anchor="start" size={12} bold>{rate.toFixed(1)} ពពុះ/វិ</T>
      <T x="250" y="110" anchor="start" size={12}>បានចំនួន {count}</T>
    </Svg>
  );
}

function ZnCuCell({ t, elapsed }) {
  const k = ease(seg(t, 0.12, 0.6));
  const volts = 1.1 * k;
  const path = [[80, 62], [80, 38], [240, 38], [240, 62]];
  const seglens = [24, 160, 24];
  const along = (u) => {
    let d = u * 208;
    for (let i = 0; i < 3; i++) {
      if (d <= seglens[i] || i === 2) {
        const f = clamp(d / seglens[i]);
        return [lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f)];
      }
      d -= seglens[i];
    }
  };
  const ang = ((-55 + 100 * (volts / 1.1)) * Math.PI) / 180;
  return (
    <Svg label="កោសិកា Zn/Cu វ៉ុលម៉ែត្របង្ហាញប្រហែល 1.10 វ៉ុល">
      <Table />
      <Beaker x={30} w={100} y={90} h={110} level={0.7} color="#BAE6FD" opacity={0.35} label="Zn / ZnSO₄">
        <rect x="74" y="60" width="12" height="112" fill="#94A3B8" className="stroke-ink" strokeWidth="2" />
      </Beaker>
      <Beaker x={190} w={100} y={90} h={110} level={0.7} color="#3B82F6" opacity={0.5} label="Cu / CuSO₄">
        <rect x="234" y="60" width="12" height="112" fill="#B45309" className="stroke-ink" strokeWidth="2" />
      </Beaker>
      <path d="M80 62 V38 H138 M182 38 H240 V62" fill="none" className="stroke-ink" strokeWidth="2.5" />
      <path d="M110 126 V104 H210 V126" fill="none" className="stroke-line" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M110 126 V104 H210 V126" fill="none" className="stroke-ink/60" strokeWidth="1.5" />
      <circle cx="160" cy="38" r="22" className="fill-surface stroke-ink" strokeWidth="2.5" />
      <T x="160" y="52" size={11} bold>V</T>
      <line x1="160" y1="46" x2={160 + 15 * Math.cos(ang - Math.PI / 2)} y2={46 + 15 * Math.sin(ang - Math.PI / 2)} className="stroke-danger" strokeWidth="2" strokeLinecap="round" />
      <T x="160" y="86" size={15} bold>{volts.toFixed(2)} V</T>
      {t > 0.12 && Array.from({ length: 7 }, (_, i) => {
        const [x, y] = along((i / 7 + elapsed * 0.35) % 1);
        return <circle key={i} cx={x} cy={y} r="3.5" fill="#F59E0B" className="stroke-ink" strokeWidth="1" />;
      })}
      {t > 0.12 && <T x="160" y="12" size={11} bold>e⁻ → (Zn ទៅ Cu)</T>}
    </Svg>
  );
}

// ----------------------------------------------------------------------- math
function Tangent({ t, params }) {
  const px = (x) => 160 + x * 45, py = (y) => 210 - y * 20;
  const xp = t >= 1 ? params.x0 : lerp(-2.5, params.x0, ease(t));
  const slope = 2 * xp;
  const curve = Array.from({ length: 61 }, (_, i) => { const x = -3 + i * 0.1; return `${i ? "L" : "M"}${px(x)} ${py(x * x)}`; }).join(" ");
  const x1 = xp - 1.3, x2 = xp + 1.3;
  const line = (x) => xp * xp + slope * (x - xp);
  return (
    <Svg label={`ក្រាប y = x² និងបន្ទាត់ប៉ះនៅ x = ${xp.toFixed(1)} ជម្រាល ${slope.toFixed(1)}`}>
      <defs><clipPath id="tplot"><rect x="20" y="24" width="280" height="190" /></clipPath></defs>
      <line x1="20" x2="300" y1={py(0)} y2={py(0)} className="stroke-ink/40" />
      <line x1={px(0)} x2={px(0)} y1="24" y2="214" className="stroke-ink/40" />
      <path d={curve} fill="none" className="stroke-ink" strokeWidth="3" clipPath="url(#tplot)" />
      {t > 0 && (
        <g clipPath="url(#tplot)">
          <line x1={px(x1)} y1={py(line(x1))} x2={px(x2)} y2={py(line(x2))} className="stroke-secondary" strokeWidth="3" strokeLinecap="round" />
          <circle cx={px(xp)} cy={py(xp * xp)} r="6" className="fill-primary stroke-surface" strokeWidth="2" />
        </g>
      )}
      <T x="160" y="16" size={13} bold>{t > 0 ? `x₀ = ${xp.toFixed(1)}   ជម្រាល f′(x₀) = ${slope.toFixed(1)}` : "f(x) = x²"}</T>
    </Svg>
  );
}

function Riemann({ t, params }) {
  const px = (x) => 40 + x * 120, py = (y) => 200 - y * 40;
  const n = t <= 0 ? 0 : t >= 1 ? params.n : Math.max(1, Math.round(lerp(1, params.n, ease(t))));
  const curve = Array.from({ length: 41 }, (_, i) => { const x = i * 0.05; return `${i ? "L" : "M"}${px(x)} ${py(x * x)}`; }).join(" ");
  let sum = 0;
  const bars = [];
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n, h = x * x;
    sum += (h * 2) / n;
    bars.push(<rect key={i} x={px(x)} y={py(h)} width={240 / n} height={h * 40} className="fill-primary/30 stroke-primary" strokeWidth={n > 25 ? 0.5 : 1.5} />);
  }
  return (
    <Svg label={`ផលបូករីម៉ាន n = ${n} ស្មើ ${sum.toFixed(3)} ជិត 8/3`}>
      <line x1="30" x2="290" y1="200" y2="200" className="stroke-ink/40" />
      <line x1="40" x2="40" y1="30" y2="200" className="stroke-ink/40" />
      {bars}
      <path d={curve} fill="none" className="stroke-ink" strokeWidth="3" />
      <T x="160" y="18" size={13} bold>{n > 0 ? `n = ${n}   ផលបូក ≈ ${sum.toFixed(3)}` : "f(x) = x² លើ [0, 2]"}</T>
      <T x="160" y="226" size={12}>តម្លៃពិត = 8/3 ≈ 2.667</T>
    </Svg>
  );
}

function ComplexRotation({ t }) {
  const px = (x) => 160 + x * 50, py = (y) => 120 - y * 50;
  const th = (Math.PI / 2) * ease(t);
  const re = Math.cos(th) - Math.sin(th), im = Math.sin(th) + Math.cos(th);
  const R = Math.SQRT2, a0 = Math.PI / 4;
  const arc = Array.from({ length: 31 }, (_, i) => { const a = a0 + (th * i) / 30; return `${i ? "L" : "M"}${px(R * Math.cos(a))} ${py(R * Math.sin(a))}`; }).join(" ");
  const fmt = (v) => `${sign(v)}${Math.abs(v).toFixed(2)}`;
  return (
    <Svg label={`ចំណុច 1+i បង្វិលទៅ ${fmt(re)} + ${fmt(im)}i លើប្លង់អាកង់`}>
      <circle cx={px(0)} cy={py(0)} r={R * 50} fill="none" className="stroke-line" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="40" x2="280" y1={py(0)} y2={py(0)} className="stroke-ink/40" />
      <line x1={px(0)} x2={px(0)} y1="20" y2="220" className="stroke-ink/40" />
      <T x="284" y={py(0) - 6} size={11} anchor="end">ពិត</T>
      <T x={px(0) + 6} y="28" size={11} anchor="start">និមិត្ត</T>
      <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(1)} className="stroke-ink/40" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx={px(1)} cy={py(1)} r="5" className="fill-ink/40" />
      <T x={px(1) + 8} y={py(1) - 6} size={12} anchor="start">z = 1 + i</T>
      {t > 0 && <path d={arc} fill="none" className="stroke-secondary" strokeWidth="3" />}
      <line x1={px(0)} y1={py(0)} x2={px(re)} y2={py(im)} className="stroke-primary" strokeWidth="3" strokeLinecap="round" />
      <circle cx={px(re)} cy={py(im)} r="6" className="fill-primary stroke-surface" strokeWidth="2" />
      <T x="160" y="236" size={13} bold>{t > 0 ? `បង្វិល ${Math.round((th * 180) / Math.PI)}°   z′ = ${fmt(re)} + ${fmt(im)}i` : "ចុច «ចាប់ផ្ដើម» ដើម្បីគុណនឹង i"}</T>
    </Svg>
  );
}

export const SCENES = {
  "hcl-naoh": HclNaoh,
  "agno3-nacl": AgnO3NaCl,
  "cuso4-naoh": CuSo4Naoh,
  "zn-hcl": ZnHcl,
  "vinegar-soda": VinegarSoda,
  "rate-mg-hcl": RateMgHcl,
  "zn-cu-cell": ZnCuCell,
  tangent: Tangent,
  riemann: Riemann,
  "complex-rotation": ComplexRotation,
};
