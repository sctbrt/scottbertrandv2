"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { System } from "@/types/system";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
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
    <Link href={`/systems/${system.slug}`} className="group block">
      <Card
        className={cn(
          "h-full",
          "transition-all duration-200",
          "hover:shadow-md hover:border-muted-foreground/20",
          "group-focus-visible:ring-2 group-focus-visible:ring-ring"
        )}
      >
        {/* Hero image placeholder */}
        {system.hero && (
          <div
            className={cn(
              "aspect-video w-full",
              "bg-muted rounded-t-lg",
              "flex items-center justify-center",
              "text-muted-foreground text-body-sm"
            )}
          >
            {/* Image would go here */}
            <span>Preview</span>
          </div>
        )}

        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="group-hover:text-muted-foreground transition-colors">
              {system.title}
            </CardTitle>
            <Badge variant={statusVariant} className="shrink-0">
              {system.status}
            </Badge>
          </div>
          <CardDescription>{system.category}</CardDescription>
        </CardHeader>

        <CardContent>
          {system.excerpt && (
            <p className="text-body-sm text-muted-foreground mb-4">
              {system.excerpt}
            </p>
          )}

          {/* Outcomes preview */}
          {system.outcomes.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {system.outcomes.slice(0, 2).map((outcome) => (
                <Badge key={outcome} variant="outline" className="text-caption">
                  {outcome}
                </Badge>
              ))}
              {system.outcomes.length > 2 && (
                <Badge variant="outline" className="text-caption">
                  +{system.outcomes.length - 2} more
                </Badge>
              )}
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
