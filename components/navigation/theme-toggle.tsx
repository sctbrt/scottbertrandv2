"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SunIcon, MoonIcon } from "@/components/ui/icons";

/**
 * ThemeToggle Component
 *
 * Toggle between light and dark themes.
 * Respects system preference by default.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Avoid hydration mismatch
  if (!mounted) {
    return (
      <button
        className={cn(
          "flex items-center justify-center",
          "w-9 h-9 rounded-lg",
          "text-muted-foreground",
          "transition-colors",
          "hover:bg-secondary hover:text-foreground",
          className
        )}
        aria-label="Toggle theme"
        disabled
      >
        <SunIcon size={18} />
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "flex items-center justify-center",
        "w-9 h-9 rounded-lg",
        "text-muted-foreground",
        "transition-colors",
        "hover:bg-secondary hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? <MoonIcon size={18} /> : <SunIcon size={18} />}
    </button>
  );
}
