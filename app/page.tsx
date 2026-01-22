import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, generateWebPageSchema, JsonLd } from "@/lib/seo";
import { getFeaturedSystems } from "@/lib/content";
import { Section, SectionHeader } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Page metadata
 */
export const metadata: Metadata = {
  title: `${siteConfig.name} | Brand & Web Systems`,
  description: siteConfig.description,
};

/**
 * Home Page
 *
 * Conversion-focused landing page with clear value proposition,
 * featured work, process overview, and CTAs.
 */
export default function HomePage() {
  const featuredSystems = getFeaturedSystems(3);

  return (
    <>
      {/* JSON-LD */}
      <JsonLd
        data={generateWebPageSchema({
          title: `${siteConfig.name} | Brand & Web Systems`,
          description: siteConfig.description,
          url: siteConfig.url,
        })}
      />

      {/* Hero Section */}
      <Section className="pt-20 md:pt-32">
        <div className="max-w-3xl">
          <h1 className="text-display-lg md:text-display-xl font-semibold mb-6">
            Brand & Web Systems
            <br />
            <span className="text-muted-foreground">Built to Convert</span>
          </h1>
          <p className="text-body-lg md:text-heading-sm text-muted-foreground mb-8 max-w-2xl">
            Strategic design and development for businesses ready to scale.
            We build systems that look premium, perform exceptionally, and
            drive measurable results.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/request"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all"
            >
              Start Your Project
              <ArrowRightIcon size={20} />
            </Link>
            <Link
              href="/systems"
              className="inline-flex items-center justify-center h-12 px-6 rounded-md font-medium border border-border hover:bg-secondary transition-all"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </Section>

      {/* Offer Pillars */}
      <Section>
        <SectionHeader
          subtitle="What We Do"
          title="Three Pillars of Growth"
          description="Everything we build is designed to drive business outcomes."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Brand Systems",
              description:
                "Cohesive visual identities that communicate trust, authority, and professionalism across every touchpoint.",
            },
            {
              title: "Web Systems",
              description:
                "High-performance websites and applications built on modern architecture for speed, scalability, and SEO.",
            },
            {
              title: "Conversion Systems",
              description:
                "Strategic user journeys, landing pages, and funnels engineered to turn visitors into customers.",
            },
          ].map((pillar) => (
            <Card key={pillar.title}>
              <CardHeader>
                <CardTitle>{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-body">
                  {pillar.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Featured Systems */}
      {featuredSystems.length > 0 && (
        <Section className="bg-secondary/30">
          <SectionHeader
            subtitle="Featured Work"
            title="Systems That Deliver"
            description="Selected projects demonstrating our strategic approach."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredSystems.map((system) => (
              <Link
                key={system.slug}
                href={`/systems/${system.slug}`}
                className="group block"
              >
                <Card className="h-full transition-all hover:shadow-md hover:border-muted-foreground/20">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="group-hover:text-muted-foreground transition-colors">
                        {system.title}
                      </CardTitle>
                      <Badge variant="success">{system.status}</Badge>
                    </div>
                    <CardDescription>{system.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {system.excerpt && (
                      <p className="text-body-sm text-muted-foreground">
                        {system.excerpt}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/systems"
              className="inline-flex items-center gap-2 text-body font-medium hover:underline"
            >
              View all systems
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </Section>
      )}

      {/* Process Snapshot */}
      <Section>
        <SectionHeader
          subtitle="How We Work"
          title="A Proven Process"
          description="From discovery to launch, every step is intentional."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { step: "01", label: "Intake" },
            { step: "02", label: "Audit" },
            { step: "03", label: "Build" },
            { step: "04", label: "QA" },
            { step: "05", label: "Launch" },
            { step: "06", label: "Support" },
          ].map((item) => (
            <div
              key={item.step}
              className={cn(
                "p-4 rounded-lg border border-border",
                "text-center",
                "hover:border-muted-foreground/30 transition-colors"
              )}
            >
              <span className="text-caption text-muted-foreground">
                {item.step}
              </span>
              <p className="font-medium mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-body font-medium hover:underline"
          >
            Learn about our process
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </Section>

      {/* Pricing Anchor */}
      <Section className="bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
            Investment
          </p>
          <h2 className="text-heading-xl md:text-display font-semibold mb-4">
            Projects Starting at $5,000 CAD
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Every project is scoped individually. We offer transparent pricing
            with no hidden fees. View our service packages for detailed pricing.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-body font-medium hover:underline"
          >
            View pricing & packages
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl md:text-display font-semibold mb-4">
            Ready to Build Something Great?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Tell us about your project. We&apos;ll respond within 48 hours with
            an initial assessment and next steps.
          </p>
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-md font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all"
          >
            Start Your Project
            <ArrowRightIcon size={20} />
          </Link>
        </div>
      </Section>
    </>
  );
}
