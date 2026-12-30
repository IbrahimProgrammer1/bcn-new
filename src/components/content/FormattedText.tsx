import React from "react";
import Link from "next/link";

function sanitizeInlineHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("#")) return trimmed;
  if (/^(mailto:|tel:)/i.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

export function stripFormatting(input: string): string {
  if (!input) return "";
  return input
    .replace(/^#{1,4}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^[-*•]\s+/gm, "")
    .replace(/^\d+\.\s+/gm, "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
}

export function renderInlineFormatting(
  text: string,
  accentItalic = false
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const href = sanitizeInlineHref(match[3]);
      if (href) {
        const isInternal = href.startsWith("/");
        nodes.push(
          isInternal ? (
            <Link
              key={`fmt-${key++}`}
              href={href}
              className="font-semibold text-[#5B3391] underline decoration-[#5B3391]/35 underline-offset-4 transition hover:text-[#B4233B]"
            >
              {label}
            </Link>
          ) : (
            <a
              key={`fmt-${key++}`}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="font-semibold text-[#5B3391] underline decoration-[#5B3391]/35 underline-offset-4 transition hover:text-[#B4233B]"
            >
              {label}
            </a>
          )
        );
      } else {
        nodes.push(label);
      }
    } else if (match[4] !== undefined) {
      nodes.push(
        <strong key={`fmt-${key++}`} className="font-semibold text-current">
          {match[4]}
        </strong>
      );
    } else if (match[5] !== undefined) {
      nodes.push(
        <em
          key={`fmt-${key++}`}
          className={accentItalic ? "italic text-[#5B3391]" : "italic"}
        >
          {match[5]}
        </em>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export default function FormattedText({
  text,
  className = "text-sm leading-relaxed text-[#151126]/75 sm:text-base",
  dark = false,
}: {
  text: string;
  className?: string;
  dark?: boolean;
}) {
  if (!text || !text.trim()) return null;

  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Heading ### or ##
    const headingMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      elements.push(
        level === 2 ? (
          <h3
            key={`blk-${blockKey++}`}
            className={`font-display text-xl font-semibold sm:text-2xl ${
              dark ? "text-[#FAF9FC]" : "text-[#151126]"
            }`}
          >
            {renderInlineFormatting(content, !dark)}
          </h3>
        ) : (
          <h4
            key={`blk-${blockKey++}`}
            className={`font-display text-lg font-semibold ${
              dark ? "text-[#FAF9FC]" : "text-[#151126]"
            }`}
          >
            {renderInlineFormatting(content, !dark)}
          </h4>
        )
      );
      i++;
      continue;
    }

    // Blockquote >
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      elements.push(
        <blockquote
          key={`blk-${blockKey++}`}
          className={`rounded-2xl border-l-4 px-5 py-3.5 italic ${
            dark
              ? "border-[#6BC3F5] bg-white/5 text-[#FAF9FC]/90"
              : "border-[#5B3391] bg-[#F2EFF8]/80 text-[#151126]/85"
          }`}
        >
          {renderInlineFormatting(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Unordered list - or * or •
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      elements.push(
        <ul key={`blk-${blockKey++}`} className="space-y-2.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  dark ? "bg-[#6BC3F5]" : "bg-[#B4233B]"
                }`}
                aria-hidden="true"
              />
              <span>{renderInlineFormatting(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list 1. 2.
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      elements.push(
        <ol key={`blk-${blockKey++}`} className="space-y-2.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                  dark
                    ? "bg-white/10 text-[#6BC3F5]"
                    : "bg-[#F2EFF8] text-[#5B3391]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{renderInlineFormatting(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph (collect consecutive normal lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{2,4}\s+|>\s*|[-*•]\s+|\d+\.\s+)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    elements.push(
      <p key={`blk-${blockKey++}`}>{renderInlineFormatting(paraLines.join(" "))}</p>
    );
  }

  return <div className={`space-y-3.5 ${className}`}>{elements}</div>;
}
