import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  FilterIcon,
  GaugeIcon,
  LayersIcon,
  PackageIcon,
  ShieldAlertIcon,
  TerminalIcon,
} from "lucide-react";

import { siteConfig } from "@/site.config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { InstallTabs } from "@/components/mdx/install-tabs";
import { HighlightedCodeBlock } from "@/components/mdx/highlighted-code";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const HERO_CODE = `import time
import tracekit

tracekit.init(output="console", environment="production")

@tracekit.trace
def process_order(order_id: int) -> dict:
    time.sleep(0.012)
    return {"id": order_id, "status": "ok"}

tracekit.capture_message("Service started", level="info")
process_order(101)
tracekit.flush()`;

const HERO_OUTPUT = `[TraceKit 2026-11-28 09:56:01] INFO    Service started
[TraceKit 2026-11-28 09:56:01] SPAN    process_order (15.03ms) ok`;

const FEATURES = [
  {
    title: "Zero dependencies",
    description:
      "Built purely on the Python 3.12+ standard library. Nothing extra to install or conflict with your app.",
    icon: PackageIcon,
  },
  {
    title: "Automatic exception hooks",
    description:
      "Captures unhandled errors in the main thread, worker threads, and asyncio loops without hiding tracebacks.",
    icon: ShieldAlertIcon,
  },
  {
    title: "@trace & span()",
    description:
      "Measure sync and async functions with a single decorator, or time any block using a context manager.",
    icon: GaugeIcon,
  },
  {
    title: "Isolated context",
    description:
      "Attach user details, tags, and up to 20 breadcrumbs per thread or async task via contextvars.",
    icon: LayersIcon,
  },
  {
    title: "Three output modes",
    description:
      "Send events to stderr in development, append JSONL files for tracekit tail, or batch POST to tracekit serve.",
    icon: TerminalIcon,
  },
  {
    title: "Filtering & scrubbing",
    description:
      "Sample spans, ignore noisy errors, mutate events with before_send, and redact sensitive keys automatically.",
    icon: FilterIcon,
  },
];

export default async function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24 sm:pb-20">
          <div className="mb-8 rounded-2xl border border-border/60 bg-white px-5 py-2.5 shadow-xs">
            <Image
              src="/images/tracekit-logo.png"
              alt="TraceKit — Minimal zero-dependency Python observability SDK"
              width={2172}
              height={724}
              priority
              className="h-auto w-56 sm:w-72"
            />
          </div>

          <Badge variant="secondary" className="mb-5">
            v{siteConfig.version} · Python {siteConfig.pythonVersion} · Stdlib only
          </Badge>

          <h1 className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {siteConfig.tagline}
          </h1>

          <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/docs/getting-started/introduction" />}
            >
              <span>Get started</span>
              <ArrowRightIcon className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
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
              <ExternalLinkIcon className="size-4 text-muted-foreground" />
            </Button>
          </div>

          <div className="mt-8 w-full max-w-md">
            <InstallTabs />
          </div>
        </section>

        {/* Code + Output */}
        <section className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Instrument your code in seconds
              </h2>
              <p className="mt-2 text-muted-foreground">
                Initialize once at startup, decorate functions, and inspect clean output right away.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <HighlightedCodeBlock
                code={HERO_CODE}
                language="python"
                filename="app.py"
                highlight="4,6-7"
              />
              <HighlightedCodeBlock
                code={HERO_OUTPUT}
                language="bash"
                filename="terminal"
              />
            </div>
          </div>
        </section>

        {/* Why TraceKit */}
        <section className="border-t border-border/60 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Why TraceKit
              </h2>
              <p className="mt-2 text-muted-foreground">
                Everything you need to catch errors and spot slow code without pulling in a framework.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="border-border/80 shadow-none">
                    <CardHeader className="gap-2">
                      <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-muted/50 text-foreground">
                        <Icon className="size-4" />
                      </div>
                      <CardTitle className="font-heading text-base">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 text-center">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                How it works
              </h2>
              <p className="mt-2 text-muted-foreground">
                Events are filtered, scrubbed, and queued on a single background thread so your app never blocks.
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <div className="rounded-xl border border-border bg-card p-5 text-center">
                <p className="font-heading text-sm font-semibold text-foreground">
                  Your Python code
                </p>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                  @trace · span() · hooks
                </p>
              </div>

              <div className="flex justify-center text-muted-foreground">
                <ArrowRightIcon className="size-5 rotate-90 md:rotate-0" />
              </div>

              <div className="rounded-xl border border-primary/40 bg-card p-5 text-center">
                <p className="font-heading text-sm font-semibold text-foreground">
                  TraceKit SDK
                </p>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                  filter · scrub · queue (1000)
                </p>
              </div>

              <div className="flex justify-center text-muted-foreground">
                <ArrowRightIcon className="size-5 rotate-90 md:rotate-0" />
              </div>

              <div className="rounded-xl border border-border bg-card p-5 text-center">
                <p className="font-heading text-sm font-semibold text-foreground">
                  Output sink
                </p>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                  console · file · local viewer
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Screenshots */}
        <section className="border-t border-border/60 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                See it in action
              </h2>
              <p className="mt-2 text-muted-foreground">
                Real output from a small order-processing script when a missing dictionary key triggers a crash.
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
              <figure className="overflow-hidden rounded-xl border border-border bg-card">
                <Image
                  src="/images/code.png"
                  alt="Python order-processing script instrumented with tracekit.init and @tracekit.trace"
                  width={1498}
                  height={1206}
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-border/70 px-4 py-3 text-sm text-muted-foreground">
                  <strong className="font-medium text-foreground">1. Instrument your script:</strong>{" "}
                  add <code className="font-mono text-xs">tracekit.init()</code> and{" "}
                  <code className="font-mono text-xs">@tracekit.trace</code>.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-xl border border-border bg-card">
                <Image
                  src="/images/terminal.png"
                  alt="Terminal output showing TraceKit span timings and captured KeyError alongside the original Python traceback"
                  width={1454}
                  height={872}
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-border/70 px-4 py-3 text-sm text-muted-foreground">
                  <strong className="font-medium text-foreground">2. Inspect spans and errors:</strong>{" "}
                  timings and exact error location appear while the original traceback still propagates.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Ready to try TraceKit?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Follow the 2-minute quick start guide or install{" "}
              <code className="rounded border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                {siteConfig.packageName}
              </code>{" "}
              from PyPI.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/docs/getting-started/quick-start" />}
              >
                <span>Read the Docs</span>
                <ArrowRightIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={siteConfig.pypiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <span>View on PyPI</span>
                <ExternalLinkIcon className="size-4 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
