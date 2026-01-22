"use client";

import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Pill Props
 */
export interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  count?: number;
}

/**
 * Pill Component
 *
 * Interactive filter chip for selection states.
 * Used in filter interfaces and tag selections.
 */
export function Pill({
  className,
  active = false,
  count,
  children,
  ...props
}: PillProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-1.5",
        "px-3 py-1.5",
        "rounded-full",
        "text-body-sm font-medium",
        "transition-all duration-fast ease-default",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        // Default state
        !active && [
          "bg-secondary text-secondary-foreground",
          "hover:bg-muted",
          "border border-transparent",
        ],
        // Active state
        active && [
          "bg-primary text-primary-foreground",
          "border border-primary",
        ],
        className
      )}
      aria-pressed={active}
      {...props}
    >
      {children}
      {count !== undefined && (
        <span
          className={cn(
            "inline-flex items-center justify-center",
            "min-w-[1.25rem] h-5 px-1",
            "rounded-full",
            "text-caption font-medium",
            !active && "bg-muted-foreground/20 text-muted-foreground",
            active && "bg-primary-foreground/20 text-primary-foreground"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
