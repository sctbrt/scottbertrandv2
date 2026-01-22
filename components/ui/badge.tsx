import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Badge Variants
 */
export type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "success"
  | "warning"
  | "destructive";

/**
 * Badge Props
 */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/**
 * Variant styles mapping
 */
const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  outline: "border border-border bg-transparent text-foreground",
  success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100",
  warning: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
  destructive: "bg-destructive text-destructive-foreground",
};

/**
 * Badge Component
 *
 * Small label for categorization and status indication.
 */
export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center",
        "px-2.5 py-0.5",
        "rounded-full",
        "text-caption font-medium",
        "transition-colors duration-fast",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}
