import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  ALL_DOC_ITEMS,
  DOCS_NAV,
  type DocNavItem,
  type DocNavSection,
  type TocItem,
} from "@/lib/docs-nav";

export { ALL_DOC_ITEMS, DOCS_NAV, type DocNavItem, type DocNavSection, type TocItem };

export interface DocPageData {
  title: string;
  description: string;
  content: string;
  slug: string[];
  href: string;
  toc: TocItem[];
  prev: DocNavItem | null;
  next: DocNavItem | null;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "docs");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractToc(markdown: string): TocItem[] {
  const toc: TocItem[] = [];
  const counts = new Map<string, number>();
  let inCodeBlock = false;

  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trim();
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const rawText = match[2].replace(/\s+#*$/, "").trim();
    const cleanText = rawText.replace(/`([^`]+)`/g, "$1");
    const baseId = slugifyHeading(cleanText);
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen}`;

    toc.push({ id, text: cleanText, level });
  }

  return toc;
}

export function getDocBySlug(slug: string[]): DocPageData | null {
  const filePath = path.join(CONTENT_DIR, ...slug) + ".mdx";
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const index = ALL_DOC_ITEMS.findIndex(
    (item) => item.slug.join("/") === slug.join("/")
  );
  const prev = index > 0 ? ALL_DOC_ITEMS[index - 1] : null;
  const next =
    index >= 0 && index < ALL_DOC_ITEMS.length - 1
      ? ALL_DOC_ITEMS[index + 1]
      : null;

  return {
    title: typeof data.title === "string" ? data.title : slug[slug.length - 1],
    description: typeof data.description === "string" ? data.description : "",
    content,
    slug,
    href: `/docs/${slug.join("/")}`,
    toc: extractToc(content),
    prev,
    next,
  };
}
