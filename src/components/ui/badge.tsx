import * as React from "react";
import { cn } from "@/lib/utils";

export const Badge: React.FC<
  React.HTMLAttributes<HTMLSpanElement> & {
    variant?: "neutral" | "success" | "warning";
  }
> = ({ className, variant = "neutral", ...props }) => {
  const tones = {
    neutral: "border-surface-border bg-surface-muted text-ink-secondary",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        tones[variant],
        className
      )}
      {...props}
    />
  );
};
