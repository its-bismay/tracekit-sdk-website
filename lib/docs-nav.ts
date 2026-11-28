export interface DocNavItem {
  title: string;
  slug: string[];
  href: string;
}

export interface DocNavSection {
  title: string;
  items: DocNavItem[];
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export const DOCS_NAV: DocNavSection[] = [
  {
    title: "Getting Started",
    items: [
      {
        title: "Introduction",
        slug: ["getting-started", "introduction"],
        href: "/docs/getting-started/introduction",
      },
      {
        title: "Installation",
        slug: ["getting-started", "installation"],
        href: "/docs/getting-started/installation",
      },
      {
        title: "Quick Start",
        slug: ["getting-started", "quick-start"],
        href: "/docs/getting-started/quick-start",
      },
      {
        title: "Your First Error",
        slug: ["getting-started", "your-first-error"],
        href: "/docs/getting-started/your-first-error",
      },
      {
        title: "Viewing Events Live",
        slug: ["getting-started", "viewing-events-live"],
        href: "/docs/getting-started/viewing-events-live",
      },
    ],
  },
  {
    title: "Guides",
    items: [
      {
        title: "Error Tracking",
        slug: ["guides", "error-tracking"],
        href: "/docs/guides/error-tracking",
      },
      {
        title: "Performance Tracing",
        slug: ["guides", "performance"],
        href: "/docs/guides/performance",
      },
      {
        title: "Async Code",
        slug: ["guides", "async-code"],
        href: "/docs/guides/async-code",
      },
      {
        title: "Context & Scope",
        slug: ["guides", "context"],
        href: "/docs/guides/context",
      },
      {
        title: "Output Modes",
        slug: ["guides", "output-modes"],
        href: "/docs/guides/output-modes",
      },
      {
        title: "CLI (tail & serve)",
        slug: ["guides", "cli"],
        href: "/docs/guides/cli",
      },
      {
        title: "Filtering & PII Scrubbing",
        slug: ["guides", "filtering"],
        href: "/docs/guides/filtering",
      },
      {
        title: "Logging Integration",
        slug: ["guides", "logging"],
        href: "/docs/guides/logging",
      },
    ],
  },
  {
    title: "Reference",
    items: [
      {
        title: "Configuration",
        slug: ["reference", "configuration"],
        href: "/docs/reference/configuration",
      },
      {
        title: "API Reference",
        slug: ["reference", "api"],
        href: "/docs/reference/api",
      },
      {
        title: "Event Schema",
        slug: ["reference", "event-schema"],
        href: "/docs/reference/event-schema",
      },
    ],
  },
  {
    title: "Help",
    items: [
      {
        title: "Troubleshooting & FAQ",
        slug: ["help", "troubleshooting"],
        href: "/docs/help/troubleshooting",
      },
      {
        title: "Changelog",
        slug: ["help", "changelog"],
        href: "/docs/help/changelog",
      },
    ],
  },
];

export const ALL_DOC_ITEMS: DocNavItem[] = DOCS_NAV.flatMap((s) => s.items);
