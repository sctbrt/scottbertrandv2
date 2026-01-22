import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { getAllSystems, getSystemCategories, getSystemIndustries } from "@/lib/content";
import { Section, SectionHeader } from "@/components/layout";
import { SystemsGrid } from "./systems-grid";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Systems",
  description:
    "Explore our portfolio of brand and web systems. Each project demonstrates our strategic approach to design and development.",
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

  return (
    <>
      <Section>
        <SectionHeader
          subtitle="Portfolio"
          title="Systems We've Built"
          description="Each system represents a strategic solution to a real business challenge. Filter by category or industry to explore relevant work."
        />

        <SystemsGrid
          systems={systems}
          categories={categories}
          industries={industries}
        />
      </Section>
    </>
  );
}
