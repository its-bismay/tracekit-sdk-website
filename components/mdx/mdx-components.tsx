import * as React from "react";
import Link from "next/link";
import { HighlightedCodeBlock } from "@/components/mdx/highlighted-code";
import { Callout } from "@/components/mdx/callout";
import { InstallTabs } from "@/components/mdx/install-tabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function parseMeta(meta?: string): {
  filename?: string;
  highlight?: string;
  lineNumbers?: boolean;
} {
  if (!meta) return {};
  const filenameMatch = meta.match(/filename=["']([^"']+)["']/);
  const highlightMatch = meta.match(/highlight=["']([^"']+)["']/);
  const braceMatch = meta.match(/\{([\d,\-\s]+)\}/);
  const lineNumbers = /\blineNumbers\b/.test(meta);

  return {
    filename: filenameMatch?.[1],
    highlight: highlightMatch?.[1] ?? braceMatch?.[1],
    lineNumbers,
  };
}

export const mdxComponents = {
  h1: ({ children, ...props }: React.ComponentProps<"h1">) => (
    <h1
      className="mt-2 mb-4 scroll-m-20 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, id, ...props }: React.ComponentProps<"h2">) => (
    <h2
      id={id}
      className="mt-10 mb-3 scroll-m-20 border-b border-border/60 pb-2 font-heading text-2xl font-semibold tracking-tight text-foreground first:mt-0"
      {...props}
    >
      {id ? (
        <a href={`#${id}`} className="hover:underline underline-offset-4">
          {children}
        </a>
      ) : (
        children
      )}
    </h2>
  ),
  h3: ({ children, id, ...props }: React.ComponentProps<"h3">) => (
    <h3
      id={id}
      className="mt-8 mb-2.5 scroll-m-20 font-heading text-lg font-semibold tracking-tight text-foreground"
      {...props}
    >
      {id ? (
        <a href={`#${id}`} className="hover:underline underline-offset-4">
          {children}
        </a>
      ) : (
        children
      )}
    </h3>
  ),
  h4: ({ children, ...props }: React.ComponentProps<"h4">) => (
    <h4
      className="mt-6 mb-2 scroll-m-20 font-heading text-base font-semibold text-foreground"
      {...props}
    >
      {children}
    </h4>
  ),
  p: ({ children, ...props }: React.ComponentProps<"p">) => (
    <p className="my-4 leading-7 text-foreground/90" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }: React.ComponentProps<"ul">) => (
    <ul className="my-4 ml-6 list-disc space-y-1.5 text-foreground/90" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: React.ComponentProps<"ol">) => (
    <ol className="my-4 ml-6 list-decimal space-y-1.5 text-foreground/90" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }: React.ComponentProps<"li">) => (
    <li className="leading-7" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="my-5 border-l-2 border-border pl-4 text-muted-foreground italic"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-8 border-border/70" />,
  a: ({ href = "", children, ...props }: React.ComponentProps<"a">) => {
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        {...props}
      >
        {children}
      </Link>
    );
  },
  code: ({ children, className, ...props }: React.ComponentProps<"code">) => {
    // Inline code (not inside a <pre>)
    if (!className) {
      return (
        <code
          className="rounded-md border border-border/60 bg-muted/60 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
          {...props}
        >
          {children}
        </code>
      );
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
  pre: async ({ children }: React.ComponentProps<"pre">) => {
    if (React.isValidElement(children)) {
      const props = children.props as {
        children?: string;
        className?: string;
        metastring?: string;
        "data-meta"?: string;
      };
      const rawCode = typeof props.children === "string" ? props.children : "";
      const langMatch = props.className?.match(/language-([\w-]+)/);
      const language = langMatch?.[1] ?? "text";
      const meta = props.metastring ?? props["data-meta"];
      const { filename, highlight, lineNumbers } = parseMeta(meta);

      return (
        <HighlightedCodeBlock
          code={rawCode}
          language={language}
          filename={filename}
          highlight={highlight}
          lineNumbers={lineNumbers}
          className="my-5"
        />
      );
    }
    return <pre>{children}</pre>;
  },
  table: ({ children, ...props }: React.ComponentProps<"table">) => (
    <div className="my-6 w-full overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: React.ComponentProps<"thead">) => (
    <thead className="border-b border-border bg-muted/40" {...props}>
      {children}
    </thead>
  ),
  th: ({ children, ...props }: React.ComponentProps<"th">) => (
    <th className="px-4 py-2.5 font-medium text-foreground" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: React.ComponentProps<"td">) => (
    <td
      className="border-t border-border/60 px-4 py-2.5 text-muted-foreground"
      {...props}
    >
      {children}
    </td>
  ),
  Callout,
  InstallTabs,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
};
