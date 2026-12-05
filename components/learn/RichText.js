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

export default function RichText({ text }) {
  return (
    <div className="flex flex-col gap-2 break-words">
      {text.split(/\n{2,}/).map((para, p) => (
        <p key={p} className="whitespace-pre-wrap">
          {para.split(MATH).map((seg, i) => {
            if (seg.startsWith("$$") && seg.endsWith("$$") && seg.length > 4)
              return <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(seg.slice(2, -2), true) }} />;
            if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2)
              return <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(seg.slice(1, -1), false) }} />;
            return <Inline key={i} text={seg} />;
          })}
        </p>
      ))}
    </div>
  );
}
