import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSystemBySlug, getSystemSlugs } from "@/lib/content";
import {
  generatePageMetadata,
  generateCaseStudySchema,
  JsonLd,
  siteConfig,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Section } from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SystemContent } from "./system-content";

/**
 * Generate static params for all systems
 */
export function generateStaticParams() {
  const slugs = getSystemSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * Props type for dynamic route
 */
type PageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Generate metadata for system page
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const system = getSystemBySlug(slug);

  if (!system) {
    return generatePageMetadata({
      title: "System Not Found",
      description: "The requested system could not be found.",
      path: `/systems/${slug}`,
      noIndex: true,
    });
  }

  return generatePageMetadata({
    title: system.title,
    description: system.excerpt || `${system.title} - A ${system.category} case study.`,
    path: `/systems/${system.slug}`,
    image: system.hero?.src,
  });
}

/**
 * System Detail Page
 */
export default async function SystemPage({ params }: PageProps) {
  const { slug } = await params;
  const system = getSystemBySlug(slug);

  if (!system) {
    notFound();
  }

  const statusVariant =
    system.status === "Shipped"
      ? "success"
      : system.status === "In Progress"
        ? "warning"
        : "secondary";

  return (
    <>
      {/* JSON-LD Schema */}
      <JsonLd
        data={generateCaseStudySchema({
          title: system.title,
          description: system.excerpt || `${system.title} case study`,
          datePublished: system.date,
          url: `${siteConfig.url}/systems/${system.slug}`,
          image: system.hero?.src,
        })}
      />

      {/* Hero Section */}
      <Section className="pb-8">
        {/* Breadcrumb */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-body-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href="/systems"
                className="hover:text-foreground transition-colors"
              >
                Systems
              </Link>
            </li>
            <li>/</li>
            <li className="text-foreground">{system.title}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant={statusVariant}>{system.status}</Badge>
            <span className="text-body-sm text-muted-foreground">
              {system.category}
            </span>
            <span className="text-body-sm text-muted-foreground">•</span>
            <time
              dateTime={system.date}
              className="text-body-sm text-muted-foreground"
            >
              {formatDate(system.date)}
            </time>
          </div>

          <h1 className="text-display font-semibold mb-4">{system.title}</h1>

          {system.excerpt && (
            <p className="text-body-lg text-muted-foreground">{system.excerpt}</p>
          )}
        </div>
      </Section>

      {/* Hero Image */}
      {system.hero && (
        <Section className="py-0">
          <div className="aspect-video w-full max-w-4xl bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
            {/* Image would render here */}
            <span>Hero Image: {system.hero.alt}</span>
          </div>
        </Section>
      )}

      {/* Meta information */}
      <Section className="py-8 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
          {/* Industries */}
          {system.industries.length > 0 && (
            <div>
              <h3 className="text-body-sm font-semibold mb-2">Industries</h3>
              <div className="flex flex-wrap gap-1.5">
                {system.industries.map((industry) => (
                  <Badge key={industry} variant="outline">
                    {industry}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Capabilities */}
          {system.capabilities.length > 0 && (
            <div>
              <h3 className="text-body-sm font-semibold mb-2">Capabilities</h3>
              <div className="flex flex-wrap gap-1.5">
                {system.capabilities.map((cap) => (
                  <Badge key={cap} variant="outline">
                    {cap}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Outcomes */}
          {system.outcomes.length > 0 && (
            <div>
              <h3 className="text-body-sm font-semibold mb-2">Key Outcomes</h3>
              <div className="flex flex-wrap gap-1.5">
                {system.outcomes.map((outcome) => (
                  <Badge key={outcome} variant="success">
                    {outcome}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Content */}
      <Section>
        <div className="max-w-3xl">
          <SystemContent content={system.content} />
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="border-t border-border bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl font-semibold mb-4">
            Ready to build your system?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Let&apos;s discuss how we can solve your unique challenges with a
            strategic, purpose-built solution.
          </p>
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-md font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all"
          >
            Start Your Project
            <ArrowRightIcon size={20} />
          </Link>
        </div>
      </Section>
    </>
  );
}
