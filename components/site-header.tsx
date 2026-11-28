import Link from "next/link";
import { ExternalLinkIcon } from "lucide-react";

import { siteConfig } from "@/site.config";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function SiteHeader({
  mobileNavTrigger,
}: {
  mobileNavTrigger?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {mobileNavTrigger}
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
              T
            </span>
            <span>{siteConfig.name}</span>
          </Link>
          <Badge variant="secondary" className="hidden text-[11px] sm:inline-flex">
            v{siteConfig.version}
          </Badge>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 text-sm text-muted-foreground md:flex"
        >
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
            API
          </Link>
          <Link
            href="/docs/help/changelog"
            className="transition-colors hover:text-foreground"
          >
            Changelog
          </Link>
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={
              <a
                href={siteConfig.pypiUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <span>PyPI</span>
            <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={
              <a
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <span>GitHub</span>
            <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
