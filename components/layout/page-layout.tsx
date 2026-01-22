"use client";

import { useState, useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SidebarNav, MobileNav, Header, type SidebarPosition } from "@/components/navigation";
import { Footer } from "./footer";

/**
 * PageLayout Props
 */
export interface PageLayoutProps {
  children: ReactNode;
  className?: string;
  hideFooter?: boolean;
}

/**
 * PageLayout Component
 *
 * Main layout wrapper that provides:
 * - Desktop: Sidebar nav + header + content area
 * - Mobile: Top header + drawer nav + content area
 * - Footer
 */
export function PageLayout({
  children,
  className,
  hideFooter = false,
}: PageLayoutProps) {
  // Persist sidebar position preference
  const [sidebarPosition, setSidebarPosition] = useState<SidebarPosition>("left");

  // Load position from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("sidebar-position");
    if (stored === "left" || stored === "right") {
      setSidebarPosition(stored);
    }
  }, []);

  // Save position to localStorage
  const handlePositionChange = (position: SidebarPosition) => {
    setSidebarPosition(position);
    localStorage.setItem("sidebar-position", position);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      {/* Desktop navigation */}
      <SidebarNav
        position={sidebarPosition}
        onPositionChange={handlePositionChange}
      />
      <Header sidebarPosition={sidebarPosition} />

      {/* Mobile navigation */}
      <MobileNav />

      {/* Main content area */}
      <main
        id="main-content"
        className={cn(
          "flex-1",
          // Mobile: account for fixed header
          "pt-16 lg:pt-16",
          // Desktop: account for sidebar
          sidebarPosition === "left" ? "lg:pl-16" : "lg:pr-16",
          className
        )}
      >
        {children}
      </main>

      {/* Footer */}
      {!hideFooter && (
        <Footer
          className={cn(
            // Desktop: account for sidebar
            sidebarPosition === "left" ? "lg:pl-16" : "lg:pr-16"
          )}
        />
      )}
    </div>
  );
}
