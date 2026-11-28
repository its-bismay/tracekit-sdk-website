import * as React from "react";
import { AlertTriangleIcon, InfoIcon, LightbulbIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutVariant = "note" | "tip" | "warning";

const variantStyles: Record<
  CalloutVariant,
  {
    border: string;
    bg: string;
    iconClass: string;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  note: {
    border: "border-border border-l-primary",
    bg: "bg-muted/40",
    iconClass: "text-primary",
    label: "Note",
    Icon: InfoIcon,
  },
  tip: {
    border: "border-border border-l-emerald-600 dark:border-l-emerald-400",
    bg: "bg-muted/40",
    iconClass: "text-emerald-600 dark:text-emerald-400",
    label: "Tip",
    Icon: LightbulbIcon,
  },
  warning: {
    border: "border-border border-l-amber-600 dark:border-l-amber-400",
    bg: "bg-muted/40",
    iconClass: "text-amber-600 dark:text-amber-400",
    label: "Warning",
    Icon: AlertTriangleIcon,
  },
};

export function Callout({
  type = "note",
  title,
  children,
  className,
}: {
  type?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const cfg = variantStyles[type] ?? variantStyles.note;
  const Icon = cfg.Icon;

  return (
    <aside
      role="note"
      className={cn(
        "my-6 rounded-xl border border-l-4 px-4 py-3.5 text-sm",
        cfg.border,
        cfg.bg,
        className
      )}
    >
      <div className="mb-1.5 flex items-center gap-2 font-medium text-foreground">
        <Icon className={cn("size-4 shrink-0", cfg.iconClass)} />
        <span>{title ?? cfg.label}</span>
      </div>
      <div className="text-muted-foreground [&>p]:m-0 [&>p:not(:last-child)]:mb-2">
        {children}
      </div>
    </aside>
  );
}
