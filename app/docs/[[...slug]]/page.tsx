import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

import { ALL_DOC_ITEMS, getDocBySlug } from "@/lib/docs";
import { rehypeCodeMeta } from "@/lib/rehype-code-meta";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { DocsToc } from "@/components/docs/toc";
import { DocsPrevNext } from "@/components/docs/prev-next";

export function generateStaticParams() {
  return [
    { slug: [] },
    ...ALL_DOC_ITEMS.map((item) => ({ slug: item.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    return { title: "Documentation" };
  }
  const doc = getDocBySlug(slug);
  if (!doc) {
    return { title: "Not Found" };
  }
  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    redirect("/docs/getting-started/introduction");
  }

  const doc = getDocBySlug(slug);
  if (!doc) {
    notFound();
  }

  const { content } = await compileMDX({
    source: doc.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, rehypeCodeMeta],
      },
    },
  });

  return (
    <div className="flex gap-8">
      <article className="min-w-0 flex-1 py-8 lg:px-4">
        <div className="mb-8 space-y-2 border-b border-border/70 pb-6">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {doc.title}
          </h1>
          {doc.description && (
            <p className="text-base text-muted-foreground sm:text-lg">
              {doc.description}
            </p>
          )}
        </div>

        <div className="max-w-3xl text-[15px] leading-7">{content}</div>

        <div className="max-w-3xl">
          <DocsPrevNext prev={doc.prev} next={doc.next} />
        </div>
      </article>

      <DocsToc items={doc.toc} />
    </div>
  );
}
