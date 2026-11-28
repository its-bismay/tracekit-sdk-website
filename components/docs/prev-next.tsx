import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { DocNavItem } from "@/lib/docs-nav";

export function DocsPrevNext({
  prev,
  next,
}: {
  prev: DocNavItem | null;
  next: DocNavItem | null;
}) {
  if (!prev && !next) return null;

  return (
    <div className="mt-12 grid grid-cols-1 gap-4 border-t border-border/70 pt-6 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-1 rounded-xl border border-border/80 bg-card p-4 transition-colors hover:border-border hover:bg-muted/40"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowLeftIcon className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="font-heading text-sm font-medium text-foreground">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end gap-1 rounded-xl border border-border/80 bg-card p-4 text-right transition-colors hover:border-border hover:bg-muted/40"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            Next
            <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="font-heading text-sm font-medium text-foreground">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
