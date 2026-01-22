import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, generateWebPageSchema, JsonLd } from "@/lib/seo";
import { getFeaturedSystems } from "@/lib/content";
import { Section } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Brand & Web Systems That Convert`,
  description:
    "I design and build interconnected brand, web, and conversion systems for businesses that refuse to settle. Systems thinking. Measurable outcomes. Premium execution.",
};

export default function HomePage() {
  const featuredSystems = getFeaturedSystems(3);

  return (
    <>
      <JsonLd
        data={generateWebPageSchema({
          title: `${siteConfig.name} | Brand & Web Systems`,
          description: siteConfig.description,
          url: siteConfig.url,
        })}
      />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="container">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <p className="text-body-sm font-medium text-muted-foreground mb-6 animate-fade-up">
              Brand & Web Systems Designer
            </p>

            {/* Headline */}
            <h1
              className={cn(
                "text-display-lg md:text-display-xl font-semibold",
                "leading-[1.1] tracking-tight",
                "mb-8",
                "animate-fade-up [animation-delay:100ms]"
              )}
            >
              Your website isn&apos;t working
              <br />
              <span className="text-muted-foreground">because it&apos;s not a system.</span>
            </h1>

            {/* Subheadline */}
            <p
              className={cn(
                "text-body-lg md:text-heading-sm text-muted-foreground",
                "max-w-2xl mb-10",
                "animate-fade-up [animation-delay:200ms]"
              )}
            >
              I build interconnected brand, web, and conversion systems for
              businesses that refuse to settle for &quot;good enough.&quot; Every
              pixel serves a purpose. Every line of code drives outcomes.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-up [animation-delay:300ms]">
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
                Start a Project
                <ArrowRightIcon
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/systems"
                className={cn(
                  "inline-flex items-center justify-center",
                  "h-12 px-6 rounded-md",
                  "font-medium",
                  "border border-border",
                  "transition-colors duration-200",
                  "hover:bg-secondary"
                )}
              >
                See the Work
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-up [animation-delay:500ms]">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-caption">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <Section className="border-t border-border">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Problem */}
          <div>
            <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
              The Problem
            </p>
            <h2 className="text-heading-xl font-semibold mb-6">
              Most websites are expensive brochures that don&apos;t convert.
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                You invested in design. Maybe even custom development. But
                visitors leave without taking action. Leads trickle in. Your
                brand doesn&apos;t feel cohesive across touchpoints.
              </p>
              <p>
                The problem isn&apos;t your business—it&apos;s that your digital
                presence was built as isolated pieces, not an integrated system.
              </p>
            </div>
          </div>

          {/* Solution */}
          <div>
            <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
              The Solution
            </p>
            <h2 className="text-heading-xl font-semibold mb-6">
              Systems that connect brand, web, and conversion.
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                I build digital ecosystems where every element reinforces the
                others. Your brand identity informs your web design. Your web
                architecture supports your conversion goals. Your messaging
                compounds across every touchpoint.
              </p>
              <p className="font-medium text-foreground">
                The result: a cohesive presence that looks premium, performs
                fast, and actually moves the needle.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Three Pillars */}
      <Section className="bg-secondary/30">
        <div className="text-center mb-16">
          <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
            What I Build
          </p>
          <h2 className="text-heading-xl md:text-display font-semibold">
            Three Systems. One Ecosystem.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
          {[
            {
              number: "01",
              title: "Brand Systems",
              description:
                "Visual identity that communicates trust and authority. Logo, typography, color, imagery—all working together to make your business instantly recognizable and memorable.",
              outcomes: ["Consistent recognition", "Premium perception", "Trust at first glance"],
            },
            {
              number: "02",
              title: "Web Systems",
              description:
                "High-performance websites built on modern architecture. Fast, accessible, SEO-optimized, and engineered to scale with your business without technical debt.",
              outcomes: ["Sub-second loads", "Mobile-first design", "Future-proof code"],
            },
            {
              number: "03",
              title: "Conversion Systems",
              description:
                "Strategic user journeys that turn visitors into customers. Every page, every CTA, every interaction designed to guide users toward action.",
              outcomes: ["Clear user paths", "Optimized funnels", "Measurable results"],
            },
          ].map((pillar) => (
            <div
              key={pillar.number}
              className={cn(
                "bg-background p-8 md:p-10",
                "flex flex-col"
              )}
            >
              <span className="text-display text-muted-foreground/20 font-bold mb-4">
                {pillar.number}
              </span>
              <h3 className="text-heading-lg font-semibold mb-4">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground mb-6 flex-1">
                {pillar.description}
              </p>
              <ul className="space-y-2">
                {pillar.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-center gap-2 text-body-sm"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Featured Work */}
      <Section>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
              Selected Work
            </p>
            <h2 className="text-heading-xl md:text-display font-semibold">
              Systems in Action
            </h2>
          </div>
          <Link
            href="/systems"
            className="inline-flex items-center gap-2 text-body font-medium hover:gap-3 transition-all"
          >
            View all projects
            <ArrowRightIcon size={16} />
          </Link>
        </div>

        {featuredSystems.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSystems.map((system) => (
              <Link
                key={system.slug}
                href={`/systems/${system.slug}`}
                className="group block"
              >
                <Card
                  className={cn(
                    "h-full overflow-hidden",
                    "transition-all duration-300",
                    "hover:shadow-lg hover:-translate-y-1"
                  )}
                >
                  {/* Image placeholder */}
                  <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent",
                        "group-hover:from-primary/10 transition-colors duration-300"
                      )}
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-heading-sm font-semibold group-hover:text-muted-foreground transition-colors">
                        {system.title}
                      </h3>
                      <Badge variant="outline" className="shrink-0">
                        {system.category}
                      </Badge>
                    </div>
                    {system.excerpt && (
                      <p className="text-body-sm text-muted-foreground line-clamp-2">
                        {system.excerpt}
                      </p>
                    )}
                    {system.outcomes.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                        {system.outcomes.slice(0, 2).map((outcome) => (
                          <span
                            key={outcome}
                            className="text-caption text-muted-foreground"
                          >
                            {outcome}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="h-full">
                <div className="aspect-[16/10] bg-muted" />
                <CardContent className="p-6">
                  <div className="h-6 w-2/3 bg-muted rounded mb-3" />
                  <div className="h-4 w-full bg-muted/50 rounded mb-2" />
                  <div className="h-4 w-4/5 bg-muted/50 rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Section>

      {/* Process Preview */}
      <Section className="bg-secondary/30">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
            The Process
          </p>
          <h2 className="text-heading-xl md:text-display font-semibold mb-4">
            Systematic, not chaotic.
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Every project follows a proven six-phase process. No surprises, no
            scope creep, no endless revisions. Just focused execution from
            discovery to launch.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {["Intake", "Audit", "Build", "QA", "Launch", "Support"].map(
            (phase, i) => (
              <div
                key={phase}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-full",
                  "bg-background border border-border",
                  "text-body-sm"
                )}
              >
                <span className="text-muted-foreground">0{i + 1}</span>
                <span className="font-medium">{phase}</span>
              </div>
            )
          )}
        </div>

        <div className="text-center">
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-body font-medium hover:gap-3 transition-all"
          >
            See how it works
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </Section>

      {/* Investment Section */}
      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
              Investment
            </p>
            <h2 className="text-heading-xl md:text-display font-semibold mb-6">
              Projects from $5,000 CAD
            </h2>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                Every project is scoped individually based on your specific needs.
                No templates, no shortcuts, no surprise invoices.
              </p>
              <p>
                I offer three structured packages—Foundation, Growth, and
                Enterprise—plus custom engagements for unique requirements.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-body font-medium hover:gap-3 transition-all"
            >
              View packages & pricing
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Foundation", price: "$5K–$8K", desc: "New businesses" },
              { label: "Growth", price: "$12K–$20K", desc: "Scaling companies" },
              { label: "Enterprise", price: "$30K–$75K", desc: "Complex systems" },
              { label: "Custom", price: "Let's talk", desc: "Unique needs" },
            ].map((tier) => (
              <div
                key={tier.label}
                className={cn(
                  "p-5 rounded-lg border border-border",
                  "bg-secondary/30",
                  "hover:border-muted-foreground/30 transition-colors"
                )}
              >
                <p className="text-caption text-muted-foreground mb-1">
                  {tier.label}
                </p>
                <p className="text-heading-sm font-semibold mb-1">{tier.price}</p>
                <p className="text-caption text-muted-foreground">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl md:text-display font-semibold mb-6">
            Ready to build a system that works?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-10">
            Tell me about your project. I&apos;ll respond within 48 hours with an
            honest assessment—whether we&apos;re a fit or not.
          </p>
          <Link
            href="/request"
            className={cn(
              "group inline-flex items-center justify-center gap-2",
              "h-14 px-8 rounded-md",
              "text-body-lg font-medium",
              "bg-primary text-primary-foreground",
              "transition-all duration-200",
              "hover:gap-3"
            )}
          >
            Start Your Project
            <ArrowRightIcon
              size={20}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Section>
    </>
  );
}
