import katex from "katex";

// Renders text with $...$ / $$...$$ LaTeX and **bold**. KaTeX output is escaped by KaTeX itself.
const MATH = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;

function renderMath(src, display) {
  return katex.renderToString(src, { displayMode: display, throwOnError: false });
}

function Inline({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part,
  );
}

/** Inline version (no block wrappers), safe inside buttons and spans. */
export function InlineText({ text }) {
  return text.split(MATH).map((seg, i) => {
    if (seg.startsWith("$$") && seg.endsWith("$$") && seg.length > 4)
      return <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(seg.slice(2, -2), false) }} />;
    if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2)
      return <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(seg.slice(1, -1), false) }} />;
    return <Inline key={i} text={seg} />;
  });
}

function Line({ text }) {
  return text.split(MATH).map((seg, i) => {
    if (seg.startsWith("$$") && seg.endsWith("$$") && seg.length > 4)
      return <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(seg.slice(2, -2), true) }} />;
    if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2)
      return <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(seg.slice(1, -1), false) }} />;
    return <Inline key={i} text={seg} />;
  });
}

const HEADING = /^(#{1,4})\s+(.*)$/;
const BULLET = /^\s*[-*]\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;
const HEADING_CLASS = { 1: "text-2xl font-bold", 2: "text-xl font-bold", 3: "text-lg font-bold text-primary", 4: "font-bold" };

/** Splits a block (text between blank lines) into headings, lists and plain lines. */
function parseBlock(block) {
  const out = [];
  for (const line of block.split("\n")) {
    const h = HEADING.exec(line);
    const b = BULLET.exec(line);
    const n = NUMBERED.exec(line);
    const last = out[out.length - 1];
    if (h) out.push({ type: "h", level: h[1].length, text: h[2] });
    else if (b || n) {
      const type = b ? "ul" : "ol";
      if (last?.type === type) last.items.push((b ?? n)[1]);
      else out.push({ type, items: [(b ?? n)[1]] });
    } else if (last?.type === "p") last.lines.push(line);
    else out.push({ type: "p", lines: [line] });
  }
  return out;
}

export default function RichText({ text }) {
  return (
    <div className="flex flex-col gap-2 break-words">
      {text.split(/\n{2,}/).flatMap(parseBlock).map((b, k) => {
        if (b.type === "h") {
          const Tag = `h${Math.min(b.level + 1, 6)}`;
          return <Tag key={k} className={`mt-2 ${HEADING_CLASS[b.level]}`}><Line text={b.text} /></Tag>;
        }
        if (b.type === "ul" || b.type === "ol") {
          const Tag = b.type;
          return (
            <Tag key={k} className={`flex flex-col gap-1 pl-6 ${b.type === "ul" ? "list-disc" : "list-decimal"} marker:text-primary`}>
              {b.items.map((it, i) => <li key={i}><Line text={it} /></li>)}
            </Tag>
          );
        }
        return <p key={k} className="whitespace-pre-wrap"><Line text={b.lines.join("\n")} /></p>;
      })}
    </div>
  );
}
