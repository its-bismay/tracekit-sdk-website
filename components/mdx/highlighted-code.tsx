import * as React from "react";
import { highlightCode } from "@/lib/highlighter";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";

export function parseHighlightLines(spec?: string): Set<number> {
  const result = new Set<number>();
  if (!spec) return result;
  const cleaned = spec.replace(/[{}]/g, "");
  for (const part of cleaned.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes("-")) {
      const [startStr, endStr] = trimmed.split("-");
      const start = Number(startStr);
      const end = Number(endStr);
      if (Number.isInteger(start) && Number.isInteger(end) && start <= end) {
        for (let i = start; i <= end; i++) {
          result.add(i);
        }
      }
    } else {
      const n = Number(trimmed);
      if (Number.isInteger(n)) result.add(n);
    }
  }
  return result;
}

export async function HighlightedCodeBlock({
  code,
  language = "text",
  filename,
  highlight,
  lineNumbers = false,
  className,
}: {
  code: string;
  language?: string;
  filename?: string;
  highlight?: string;
  lineNumbers?: boolean;
  className?: string;
}) {
  "use cache";
  const trimmed = code.replace(/\n$/, "");
  const highlightedLines = parseHighlightLines(highlight);
  const tokenized = await highlightCode(trimmed, language);

  const lines = tokenized
    ? tokenized
    : trimmed.split("\n").map((line) => line);

  return (
    <CodeBlock className={className}>
      {filename ? (
        <CodeBlockHeader>
          <CodeBlockTitle>{filename}</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={trimmed} />
          </CodeBlockActions>
        </CodeBlockHeader>
      ) : (
        <CodeBlockActions>
          <CodeBlockCopyButton value={trimmed} />
        </CodeBlockActions>
      )}
      <CodeBlockContent lineNumbers={lineNumbers}>
        {lines.map((line, index) => (
          <CodeBlockLine
            key={index}
            variant={highlightedLines.has(index + 1) ? "highlighted" : "default"}
          >
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
