import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section Props
 */
export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article" | "aside";
  children: ReactNode;
  containerClassName?: string;
  fullWidth?: boolean;
}

/**
 * Section Component
 *
 * Page section with consistent spacing and optional container.
 */
export function Section({
  as: Component = "section",
  children,
  className,
  containerClassName,
  fullWidth = false,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn("section", className)}
      {...props}
    >
      {fullWidth ? (
        children
      ) : (
        <div className={cn("container", containerClassName)}>
          {children}
        </div>
      )}
    </Component>
  );
}

/**
 * SectionHeader Props
 */
export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * SectionHeader Component
 *
 * Consistent section header with title, subtitle, and description.
 */
export function SectionHeader({
  title,
  subtitle,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center mx-auto",
        align === "center" && "max-w-2xl",
        className
      )}
    >
      {subtitle && (
        <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="text-heading-xl md:text-display-lg font-semibold">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-body-lg text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
