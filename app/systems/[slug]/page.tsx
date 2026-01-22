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
            <li className="text-foreground font-medium">{system.title}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant={statusVariant}>{system.status}</Badge>
            <span className="text-body-sm font-medium text-muted-foreground">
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

          <h1 className="text-display md:text-display-lg font-semibold mb-6">{system.title}</h1>

          {system.excerpt && (
            <p className="text-body-lg md:text-heading-sm text-muted-foreground max-w-3xl">
              {system.excerpt}
            </p>
          )}
        </div>
      </Section>

      {/* Hero Image */}
      <Section className="py-0">
        <div className="aspect-video w-full max-w-5xl bg-gradient-to-br from-muted to-muted/50 rounded-xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          {system.hero ? (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              {/* Image would render here */}
              <span className="text-body-sm">{system.hero.alt}</span>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-heading-xl text-muted-foreground/20 font-bold">
                {system.title}
              </span>
            </div>
          )}
        </div>
      </Section>

      {/* Outcomes highlight - prominent stats section */}
      {system.outcomes.length > 0 && (
        <Section className="py-12">
          <div className="max-w-5xl">
            <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-6">
              Results Delivered
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {system.outcomes.map((outcome, index) => (
                <div
                  key={outcome}
                  className="p-6 rounded-lg border border-border bg-secondary/20"
                >
                  <span className="text-body-sm text-primary font-medium">
                    0{index + 1}
                  </span>
                  <p className="text-heading-sm font-semibold mt-2">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Meta information */}
      <Section className="py-8 border-y border-border bg-secondary/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {/* Industries */}
          {system.industries.length > 0 && (
            <div>
              <h3 className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-3">
                Industries
              </h3>
              <div className="flex flex-wrap gap-2">
                {system.industries.map((industry) => (
                  <Badge key={industry} variant="outline" className="text-body-sm">
                    {industry}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Capabilities */}
          {system.capabilities.length > 0 && (
            <div>
              <h3 className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-3">
                Capabilities Applied
              </h3>
              <div className="flex flex-wrap gap-2">
                {system.capabilities.map((cap) => (
                  <Badge key={cap} variant="secondary" className="text-body-sm">
                    {cap}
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
          <h2 className="text-heading-xl md:text-display font-semibold mb-4">
            Your business deserves this level of execution.
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Every system you see here started with a single conversation. What challenges
            are you facing? Let&apos;s explore what&apos;s possible.
          </p>
          <Link
            href="/request"
            className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md font-medium bg-primary text-primary-foreground hover:gap-3 transition-all"
          >
            Start Your Project
            <ArrowRightIcon size={18} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Section>
    </>
  );
}
