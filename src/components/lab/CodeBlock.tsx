import { Fragment, type ReactNode } from "react";

type Language = "luau" | "ts" | "json" | "sql";

const keywords: Record<Language, string[]> = {
  luau: [
    "local",
    "function",
    "return",
    "end",
    "if",
    "then",
    "else",
    "elseif",
    "for",
    "in",
    "do",
    "while",
    "not",
    "and",
    "or",
    "nil",
    "true",
    "false",
  ],
  ts: [
    "const",
    "let",
    "function",
    "return",
    "await",
    "async",
    "if",
    "else",
    "export",
    "import",
    "from",
    "new",
    "true",
    "false",
    "null",
    "type",
  ],
  json: ["true", "false", "null"],
  sql: [
    "select",
    "from",
    "where",
    "create",
    "policy",
    "on",
    "for",
    "using",
    "to",
    "alter",
    "table",
    "enable",
    "row",
    "level",
    "security",
    "index",
    "and",
    "with",
    "check",
  ],
};

const tokenPattern =
  /(--[^\n]*|\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][\w]*\b)/g;

function highlight(line: string, language: Language): ReactNode[] {
  const words = new Set(keywords[language]);
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(tokenPattern)) {
    const token = match[0];
    const index = match.index ?? 0;
    if (index > last) parts.push(line.slice(last, index));
    let className = "";
    if (token.startsWith("--") || token.startsWith("//")) className = "text-[#7c8aa5] italic";
    else if (token.startsWith('"') || token.startsWith("'")) className = "text-[#9ee6a8]";
    else if (/^\d/.test(token)) className = "text-[#f7b955]";
    else if (words.has(language === "sql" ? token.toLowerCase() : token))
      className = "text-[#c792ea]";
    else if (/^[A-Z][A-Z_]+$/.test(token)) className = "text-[#7dd3fc]";
    parts.push(
      className ? (
        <span key={index} className={className}>
          {token}
        </span>
      ) : (
        token
      ),
    );
    last = index + token.length;
  }
  if (last < line.length) parts.push(line.slice(last));
  return parts;
}

/** Read-only code viewer with light syntax colouring and line numbers. */
export function CodeBlock({
  code,
  language,
  label,
  className = "",
}: {
  code: string;
  language: Language;
  label?: string;
  className?: string;
}) {
  const lines = code.split("\n");
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-ink-border bg-[#0a0f1f] ${className}`}
    >
      {label ? (
        <figcaption className="flex items-center gap-2 border-b border-ink-border px-4 py-3 font-mono text-[0.7rem] text-ink-muted">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
          </span>
          {label}
        </figcaption>
      ) : null}
      <pre className="max-h-[26rem] overflow-auto p-4 font-mono text-[0.72rem] leading-relaxed text-[#e6edf7] md:text-xs">
        <code>
          {lines.map((line, index) => (
            <Fragment key={index}>
              <span
                aria-hidden
                className="mr-4 inline-block w-6 text-right text-[#3b4867] select-none"
              >
                {index + 1}
              </span>
              {highlight(line.replace(/\t/g, "  "), language)}
              {"\n"}
            </Fragment>
          ))}
        </code>
      </pre>
    </figure>
  );
}
