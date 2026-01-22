"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import type { SidebarPosition } from "./sidebar-nav";

/**
 * Header Props
 */
export interface HeaderProps {
  sidebarPosition?: SidebarPosition;
  className?: string;
}

/**
 * Header Component (Desktop Only)
 *
 * Top header bar that works with the sidebar.
 * Features:
 * - Sticky positioning
 * - Shrinks on scroll
 * - Theme toggle
 * - Adapts to sidebar position
 */
export function Header({
  sidebarPosition = "left",
  className,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position for shrink effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        // Hidden on mobile (mobile has its own header)
        "hidden lg:flex",
        // Fixed positioning
        "fixed top-0 right-0 z-[var(--z-sticky)]",
        // Adapt to sidebar position
        sidebarPosition === "left" ? "left-16" : "left-0 right-16",
        // Height transitions on scroll
        isScrolled ? "h-12" : "h-16",
        // Layout
        "items-center justify-end",
        "px-6",
        // Styling
        "bg-background/80 backdrop-blur-md",
        "border-b border-border",
        // Transition
        "transition-all duration-200 ease-out",
        className
      )}
    >
      {/* Right side utilities */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
