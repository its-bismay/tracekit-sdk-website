import Link from "next/link";
import { siteConfig } from "@/site.config";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <span className="font-heading font-medium text-foreground">
            {siteConfig.name}
          </span>
          <span>·</span>
          <span>{siteConfig.license} License</span>
          <span>·</span>
          <span>Python {siteConfig.pythonVersion}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/docs/getting-started/introduction"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </Link>
          <Link
            href="/docs/reference/api"
            className="transition-colors hover:text-foreground"
          >
            API Reference
          </Link>
          <a
            href={siteConfig.pypiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            PyPI
          </a>
          <a
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
