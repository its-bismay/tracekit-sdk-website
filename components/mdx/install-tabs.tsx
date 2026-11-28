"use client";

import * as React from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function CopyCommandButton({ command }: { command: string }) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      aria-label={copied ? "Copied command" : "Copy command"}
      onClick={() => {
        navigator.clipboard
          .writeText(command)
          .then(() => setCopied(true))
          .catch(() => {});
      }}
    >
      {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
    </Button>
  );
}

export function InstallTabs({
  includeVenv = false,
  className,
}: {
  includeVenv?: boolean;
  className?: string;
}) {
  const pipCmd = "pip install tracekit-sdk";
  const uvCmd = "uv add tracekit-sdk";
  const venvCmd = "python -m venv .venv && source .venv/bin/activate && pip install tracekit-sdk";

  return (
    <Tabs
      defaultValue="pip"
      className={cn(
        "w-full rounded-xl border border-border bg-card p-3 text-left shadow-xs",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 pb-2">
        <TabsList>
          <TabsTrigger value="pip">pip</TabsTrigger>
          <TabsTrigger value="uv">uv</TabsTrigger>
          {includeVenv && <TabsTrigger value="venv">venv</TabsTrigger>}
        </TabsList>
      </div>

      <TabsContent value="pip">
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/40 px-3.5 py-2.5 font-mono text-sm text-foreground">
          <code className="truncate">{pipCmd}</code>
          <CopyCommandButton command={pipCmd} />
        </div>
      </TabsContent>

      <TabsContent value="uv">
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/40 px-3.5 py-2.5 font-mono text-sm text-foreground">
          <code className="truncate">{uvCmd}</code>
          <CopyCommandButton command={uvCmd} />
        </div>
      </TabsContent>

      {includeVenv && (
        <TabsContent value="venv">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/40 px-3.5 py-2.5 font-mono text-sm text-foreground">
            <code className="overflow-x-auto whitespace-nowrap">{venvCmd}</code>
            <CopyCommandButton command={venvCmd} />
          </div>
        </TabsContent>
      )}
    </Tabs>
  );
}
