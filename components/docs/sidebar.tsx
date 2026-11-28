"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";

import { DOCS_NAV } from "@/lib/docs-nav";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";

export function DocsSidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation navigation" className="space-y-4 py-2">
      {DOCS_NAV.map((section) => (
        <Collapsible key={section.title} defaultOpen className="space-y-1">
          <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-md px-2 py-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase hover:text-foreground">
            <span>{section.title}</span>
            <ChevronRightIcon className="size-3.5 transition-transform duration-150 group-data-open:rotate-90" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="space-y-0.5 pl-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "block rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                        isActive
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      )}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      ))}
    </nav>
  );
}

export function DocsSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 lg:block">
      <div className="sticky top-14 h-[calc(100vh-3.5rem)] py-6 pr-4">
        <ScrollArea className="h-full pr-2">
          <DocsSidebarNav />
        </ScrollArea>
      </div>
    </aside>
  );
}
