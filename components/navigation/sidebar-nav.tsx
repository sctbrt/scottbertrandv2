"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { primaryNav, secondaryNav } from "./nav-config";
import {
  Icon,
  type IconName,
  SidebarLeftIcon,
  SidebarRightIcon,
} from "@/components/ui/icons";

/**
 * Sidebar position type
 */
export type SidebarPosition = "left" | "right";

/**
 * SidebarNav Props
 */
export interface SidebarNavProps {
  position?: SidebarPosition;
  onPositionChange?: (position: SidebarPosition) => void;
  className?: string;
}

/**
 * SidebarNav Component (Desktop Only)
 *
 * Vertical navigation rail that expands on hover.
 * Features:
 * - Collapsed state shows icons only
 * - Hover expands to show labels
 * - Active route highlighting
 * - Position toggle (left/right)
 */
export function SidebarNav({
  position = "left",
  onPositionChange,
  className,
}: SidebarNavProps) {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Expand on hover with slight delay for smoother UX
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isHovering) {
      timeout = setTimeout(() => setIsExpanded(true), 100);
    } else {
      timeout = setTimeout(() => setIsExpanded(false), 200);
    }
    return () => clearTimeout(timeout);
  }, [isHovering]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handlePositionToggle = () => {
    const newPosition = position === "left" ? "right" : "left";
    onPositionChange?.(newPosition);
  };

  return (
    <nav
      className={cn(
        // Hidden on mobile, visible on desktop
        "hidden lg:flex",
        // Fixed positioning
        "fixed top-0 bottom-0 z-[var(--z-sticky)]",
        position === "left" ? "left-0" : "right-0",
        // Sizing - collapsed vs expanded
        isExpanded ? "w-56" : "w-16",
        // Layout
        "flex-col",
        "py-4",
        // Styling
        "bg-background/95 backdrop-blur-sm",
        "border-border",
        position === "left" ? "border-r" : "border-l",
        // Transition
        "transition-all duration-200 ease-out",
        className
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      aria-label="Main navigation"
    >
      {/* Logo area */}
      <div className="px-4 mb-6">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3",
            "font-semibold text-foreground",
            "transition-colors hover:text-muted-foreground"
          )}
        >
          <span
            className={cn(
              "flex items-center justify-center",
              "w-8 h-8 rounded-md",
              "bg-primary text-primary-foreground",
              "text-sm font-bold"
            )}
          >
            SB
          </span>
          <span
            className={cn(
              "whitespace-nowrap overflow-hidden",
              "transition-opacity duration-200",
              isExpanded ? "opacity-100" : "opacity-0 w-0"
            )}
          >
            ScottBertrand
          </span>
        </Link>
      </div>

      {/* Primary navigation */}
      <div className="flex-1 px-2 space-y-1">
        {primaryNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3",
              "px-3 py-2.5 rounded-lg",
              "text-body-sm font-medium",
              "transition-colors duration-fast",
              // Active state
              isActive(item.href)
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
            aria-current={isActive(item.href) ? "page" : undefined}
          >
            <Icon
              name={item.icon as IconName}
              size={20}
              className="shrink-0"
            />
            <span
              className={cn(
                "whitespace-nowrap overflow-hidden",
                "transition-opacity duration-200",
                isExpanded ? "opacity-100" : "opacity-0 w-0"
              )}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Divider */}
      <div className="mx-4 my-2 border-t border-border" />

      {/* Secondary navigation */}
      <div className="px-2 space-y-1">
        {secondaryNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3",
              "px-3 py-2.5 rounded-lg",
              "text-body-sm font-medium",
              "transition-colors duration-fast",
              isActive(item.href)
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
            )}
          >
            <Icon
              name={item.icon as IconName}
              size={20}
              className="shrink-0"
            />
            <span
              className={cn(
                "whitespace-nowrap overflow-hidden",
                "transition-opacity duration-200",
                isExpanded ? "opacity-100" : "opacity-0 w-0"
              )}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Position toggle */}
      <div className="px-2 mt-4">
        <button
          onClick={handlePositionToggle}
          className={cn(
            "flex items-center gap-3",
            "w-full px-3 py-2.5 rounded-lg",
            "text-body-sm font-medium text-muted-foreground",
            "transition-colors duration-fast",
            "hover:bg-secondary hover:text-foreground"
          )}
          aria-label={`Move sidebar to ${position === "left" ? "right" : "left"}`}
        >
          {position === "left" ? (
            <SidebarRightIcon size={20} className="shrink-0" />
          ) : (
            <SidebarLeftIcon size={20} className="shrink-0" />
          )}
          <span
            className={cn(
              "whitespace-nowrap overflow-hidden",
              "transition-opacity duration-200",
              isExpanded ? "opacity-100" : "opacity-0 w-0"
            )}
          >
            Move to {position === "left" ? "right" : "left"}
          </span>
        </button>
      </div>
    </nav>
  );
}
