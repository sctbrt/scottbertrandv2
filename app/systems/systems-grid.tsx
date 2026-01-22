"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { System } from "@/types/system";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pill } from "@/components/ui/pill";
import { trackFilterChange } from "@/lib/analytics";

/**
 * SystemsGrid Props
 */
interface SystemsGridProps {
  systems: System[];
  categories: string[];
  industries: string[];
}

/**
 * SystemCard Component
 */
function SystemCard({ system }: { system: System }) {
  const statusVariant =
    system.status === "Shipped"
      ? "success"
      : system.status === "In Progress"
        ? "warning"
        : "secondary";

  return (
    <Link href={`/systems/${system.slug}`} className="group block h-full">
      <Card
        className={cn(
          "h-full overflow-hidden",
          "transition-all duration-300",
          "hover:shadow-lg hover:-translate-y-1",
          "group-focus-visible:ring-2 group-focus-visible:ring-ring"
        )}
      >
        {/* Hero image placeholder */}
        <div
          className={cn(
            "aspect-[16/10] w-full relative overflow-hidden",
            "bg-gradient-to-br from-muted to-muted/50"
          )}
        >
          <div
            className={cn(
              "absolute inset-0",
              "bg-gradient-to-br from-primary/5 to-transparent",
              "group-hover:from-primary/10 transition-colors duration-300"
            )}
          />
          {/* Category label overlay */}
          <div className="absolute bottom-3 left-3">
            <span className="text-caption font-medium px-2 py-1 bg-background/90 backdrop-blur-sm rounded">
              {system.category}
            </span>
          </div>
        </div>

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-heading-sm group-hover:text-primary transition-colors">
              {system.title}
            </CardTitle>
            <Badge variant={statusVariant} className="shrink-0">
              {system.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-0 space-y-4">
          {system.excerpt && (
            <p className="text-body-sm text-muted-foreground line-clamp-2">
              {system.excerpt}
            </p>
          )}

          {/* Outcomes preview - styled as impact metrics */}
          {system.outcomes.length > 0 && (
            <div className="pt-4 border-t border-border">
              <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Key Outcomes
              </p>
              <ul className="space-y-1">
                {system.outcomes.slice(0, 2).map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2 text-body-sm">
                    <span className="text-primary mt-0.5">→</span>
                    <span className="font-medium">{outcome}</span>
                  </li>
                ))}
                {system.outcomes.length > 2 && (
                  <li className="text-caption text-muted-foreground">
                    +{system.outcomes.length - 2} more outcomes
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Capabilities tags */}
          {system.capabilities.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {system.capabilities.slice(0, 3).map((cap) => (
                <Badge key={cap} variant="outline" className="text-caption">
                  {cap}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

/**
 * SystemsGrid Component
 *
 * Filterable grid of system cards.
 */
export function SystemsGrid({
  systems,
  categories,
  industries,
}: SystemsGridProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);

  // Filter systems based on active filters
  const filteredSystems = useMemo(() => {
    return systems.filter((system) => {
      if (activeCategory && system.category !== activeCategory) {
        return false;
      }
      if (activeIndustry && !system.industries.includes(activeIndustry)) {
        return false;
      }
      return true;
    });
  }, [systems, activeCategory, activeIndustry]);

  const handleCategoryChange = (category: string | null) => {
    setActiveCategory(category);
    if (category) {
      trackFilterChange("category", category);
    }
  };

  const handleIndustryChange = (industry: string | null) => {
    setActiveIndustry(industry);
    if (industry) {
      trackFilterChange("industry", industry);
    }
  };

  const clearFilters = () => {
    setActiveCategory(null);
    setActiveIndustry(null);
  };

  const hasActiveFilters = activeCategory || activeIndustry;

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Category filters */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-body-sm text-muted-foreground py-1.5">
              Category:
            </span>
            <Pill
              active={activeCategory === null}
              onClick={() => handleCategoryChange(null)}
            >
              All
            </Pill>
            {categories.map((category) => (
              <Pill
                key={category}
                active={activeCategory === category}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </Pill>
            ))}
          </div>
        )}

        {/* Industry filters */}
        {industries.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-body-sm text-muted-foreground py-1.5">
              Industry:
            </span>
            <Pill
              active={activeIndustry === null}
              onClick={() => handleIndustryChange(null)}
            >
              All
            </Pill>
            {industries.map((industry) => (
              <Pill
                key={industry}
                active={activeIndustry === industry}
                onClick={() => handleIndustryChange(industry)}
              >
                {industry}
              </Pill>
            ))}
          </div>
        )}

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-body-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="text-body-sm text-muted-foreground mb-6">
        Showing {filteredSystems.length} of {systems.length} systems
      </p>

      {/* Grid */}
      {filteredSystems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSystems.map((system) => (
            <SystemCard key={system.slug} system={system} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground">
            No systems match your current filters.
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 text-body-sm font-medium hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
