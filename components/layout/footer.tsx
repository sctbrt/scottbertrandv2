import Link from "next/link";
import { cn } from "@/lib/utils";
import { footerNav } from "@/components/navigation/nav-config";
import { siteConfig } from "@/lib/seo";

/**
 * Footer Props
 */
export interface FooterProps {
  className?: string;
}

/**
 * Footer Component
 *
 * Site footer with navigation, legal links, and copyright.
 */
export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "border-t border-border",
        "bg-background",
        className
      )}
    >
      <div className="container">
        {/* Main footer content */}
        <div
          className={cn(
            "grid grid-cols-2 md:grid-cols-4 gap-8",
            "py-12 md:py-16"
          )}
        >
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold"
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
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-body-sm text-muted-foreground max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* Navigation columns */}
          {footerNav.map((section) => (
            <div key={section.title}>
              {section.title && (
                <h3 className="text-body-sm font-semibold mb-4">
                  {section.title}
                </h3>
              )}
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "text-body-sm text-muted-foreground",
                        "transition-colors hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className={cn(
            "flex flex-col md:flex-row md:items-center md:justify-between gap-4",
            "py-6",
            "border-t border-border",
            "text-caption text-muted-foreground"
          )}
        >
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Based in Canada. Serving clients worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
