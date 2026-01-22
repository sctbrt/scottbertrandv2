import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { getAllSystems, getSystemCategories, getSystemIndustries } from "@/lib/content";
import { Section } from "@/components/layout";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { SystemsGrid } from "./systems-grid";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Systems",
  description:
    "Explore our portfolio of brand and web systems. Each project demonstrates strategic solutions delivering measurable business outcomes.",
  path: "/systems",
});

/**
 * Systems Page
 *
 * Data-driven portfolio page with filtering capabilities.
 */
export default function SystemsPage() {
  const systems = getAllSystems();
  const categories = getSystemCategories();
  const industries = getSystemIndustries();

  // Calculate aggregate stats from systems
  const shippedCount = systems.filter(s => s.status === "Shipped").length;
  const totalOutcomes = systems.reduce((acc, s) => acc + s.outcomes.length, 0);
  const uniqueIndustries = new Set(systems.flatMap(s => s.industries)).size;

  return (
    <>
      {/* Hero */}
      <Section>
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
            Portfolio
          </p>
          <h1 className="text-display font-semibold mb-6">
            Systems that deliver
            <br />
            <span className="text-muted-foreground">measurable outcomes.</span>
          </h1>
          <p className="text-body-lg text-muted-foreground">
            Every project starts with a problem and ends with proof. No vanity metrics—just
            real business impact you can measure. Explore the work.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border max-w-2xl">
          <div>
            <p className="text-display font-semibold text-primary">{shippedCount || "—"}</p>
            <p className="text-body-sm text-muted-foreground">Systems Shipped</p>
          </div>
          <div>
            <p className="text-display font-semibold text-primary">{totalOutcomes || "—"}</p>
            <p className="text-body-sm text-muted-foreground">Outcomes Delivered</p>
          </div>
          <div>
            <p className="text-display font-semibold text-primary">{uniqueIndustries || "—"}</p>
            <p className="text-body-sm text-muted-foreground">Industries Served</p>
          </div>
        </div>
      </Section>

      {/* Systems Grid */}
      <Section className="pt-0">
        <SystemsGrid
          systems={systems}
          categories={categories}
          industries={industries}
        />
      </Section>

      {/* CTA */}
      <Section className="border-t border-border bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl font-semibold mb-4">
            Your system could be next.
          </h2>
          <p className="text-muted-foreground mb-8">
            Every project you see here started with a conversation. Tell me about your
            challenges, and I&apos;ll show you what&apos;s possible.
          </p>
          <Link
            href="/request"
            className={cn(
              "group inline-flex items-center justify-center gap-2",
              "h-12 px-6 rounded-md",
              "font-medium",
              "bg-primary text-primary-foreground",
              "transition-all duration-200",
              "hover:gap-3"
            )}
          >
            Start Your Project
            <ArrowRightIcon
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Section>
    </>
  );
}
