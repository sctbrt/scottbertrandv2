"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { primaryNav, secondaryNav } from "./nav-config";
import { Icon, type IconName, MenuIcon } from "@/components/ui/icons";
import { Drawer, DrawerClose } from "@/components/ui/drawer";

/**
 * MobileNav Component
 *
 * Mobile-optimized navigation with full-screen drawer.
 * Features:
 * - Touch-friendly tap targets (min 44px)
 * - Full-width drawer with smooth animations
 * - Large, readable text
 * - Clear visual hierarchy
 */
export function MobileNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeNav = () => setIsOpen(false);

  return (
    <>
      {/* Mobile header - visible only on mobile/tablet */}
      <header
        className={cn(
          "lg:hidden",
          "fixed top-0 left-0 right-0 z-[var(--z-sticky)]",
          "h-16",
          "flex items-center justify-between",
          "px-4",
          "bg-background/95 backdrop-blur-sm",
          "border-b border-border"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2",
            "font-semibold text-foreground"
          )}
          onClick={closeNav}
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
          <span>ScottBertrand</span>
        </Link>

        {/* Menu toggle */}
        <button
          onClick={() => setIsOpen(true)}
          className={cn(
            "flex items-center justify-center",
            "w-11 h-11 -mr-2",
            "rounded-lg",
            "text-foreground",
            "transition-colors",
            "hover:bg-secondary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          )}
          aria-label="Open menu"
          aria-expanded={isOpen}
        >
          <MenuIcon size={24} />
        </button>
      </header>

      {/* Mobile navigation drawer */}
      <Drawer
        isOpen={isOpen}
        onClose={closeNav}
        position="right"
        className="lg:hidden"
      >
        {/* Drawer header */}
        <div
          className={cn(
            "flex items-center justify-between",
            "h-16 px-4",
            "border-b border-border"
          )}
        >
          <span className="text-heading-sm font-semibold">Menu</span>
          <DrawerClose
            onClose={closeNav}
            className="relative right-auto top-auto p-2"
          />
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeNav}
                  className={cn(
                    "flex items-center gap-4",
                    "min-h-[52px] px-4 py-3 rounded-xl",
                    "text-body-lg font-medium",
                    "transition-colors duration-fast",
                    isActive(item.href)
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground active:bg-muted"
                  )}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <Icon
                    name={item.icon as IconName}
                    size={24}
                    className="shrink-0"
                  />
                  <div className="flex-1">
                    <div>{item.label}</div>
                    {item.description && (
                      <div className="text-body-sm text-muted-foreground font-normal">
                        {item.description}
                      </div>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA section */}
        <div className="p-4 border-t border-border">
          {secondaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeNav}
              className={cn(
                "flex items-center justify-center gap-3",
                "w-full min-h-[52px] px-6 py-3 rounded-xl",
                "text-body-lg font-semibold",
                "bg-primary text-primary-foreground",
                "transition-colors duration-fast",
                "hover:opacity-90 active:opacity-80"
              )}
            >
              <Icon name={item.icon as IconName} size={24} />
              {item.label}
            </Link>
          ))}
        </div>
      </Drawer>
    </>
  );
}
