import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata, generateServiceSchema, JsonLd } from "@/lib/seo";
import { formatPriceRange } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Services",
  description:
    "Web design and development packages with transparent pricing. From landing pages to full platform builds.",
  path: "/services",
});

/**
 * Service packages data
 */
const packages = [
  {
    id: "foundation",
    name: "Foundation",
    tagline: "For businesses starting fresh",
    description:
      "A professional web presence built on solid foundations. Perfect for new businesses or those ready for a complete refresh.",
    deliverables: [
      "5-page responsive website",
      "Mobile-optimized design",
      "Basic SEO setup",
      "Contact form integration",
      "Analytics installation",
      "1 round of revisions",
    ],
    timeline: { min: 2, max: 3, unit: "weeks" as const },
    price: { min: 5000, max: 8000 },
    exclusions: [
      "Custom illustrations",
      "E-commerce functionality",
      "CMS integration",
      "Ongoing maintenance",
    ],
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For businesses ready to scale",
    description:
      "A conversion-focused system with advanced features. Includes CMS for easy content management and performance optimization.",
    deliverables: [
      "Up to 15 pages",
      "Custom design system",
      "CMS integration",
      "Advanced SEO optimization",
      "Performance optimization",
      "Form automation",
      "2 rounds of revisions",
      "30-day post-launch support",
    ],
    timeline: { min: 4, max: 6, unit: "weeks" as const },
    price: { min: 12000, max: 20000 },
    exclusions: [
      "E-commerce (available as add-on)",
      "Custom integrations",
      "Ongoing retainer",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For complex requirements",
    description:
      "Full-scale web application development. Custom architecture, integrations, and ongoing partnership for mission-critical systems.",
    deliverables: [
      "Unlimited pages",
      "Custom web application",
      "API integrations",
      "E-commerce capability",
      "Advanced analytics",
      "Performance monitoring",
      "Unlimited revisions",
      "90-day post-launch support",
      "Documentation & training",
    ],
    timeline: { min: 8, max: 16, unit: "weeks" as const },
    price: { min: 30000, max: 75000 },
    exclusions: [
      "Ongoing hosting (quoted separately)",
      "Third-party subscription costs",
    ],
    popular: false,
  },
];

/**
 * FAQs data
 */
const faqs = [
  {
    question: "What's included in the price?",
    answer:
      "All packages include design, development, testing, and deployment. You own 100% of the code and assets. Hosting and domain costs are separate and typically run $10-50/month depending on your needs.",
  },
  {
    question: "How does payment work?",
    answer:
      "We require 50% upfront to begin work, with the remaining 50% due before launch. For Enterprise projects, we can discuss milestone-based payments.",
  },
  {
    question: "What if I need changes after launch?",
    answer:
      "All packages include post-launch support as specified. After that period, we offer hourly support at $150/hour or can discuss a retainer arrangement.",
  },
  {
    question: "Do you offer ongoing maintenance?",
    answer:
      "Yes, we offer monthly maintenance plans starting at $500/month. This includes security updates, performance monitoring, content updates, and priority support.",
  },
  {
    question: "What's your refund policy?",
    answer:
      "If we haven't started work, you'll receive a full refund. Once work begins, the deposit covers work completed to date. We're committed to your satisfaction and will work with you to resolve any concerns.",
  },
];

/**
 * Services Page
 */
export default function ServicesPage() {
  return (
    <>
      {/* JSON-LD */}
      <JsonLd
        data={generateServiceSchema({
          name: "Web Design & Development Services",
          description:
            "Professional web design and development services with transparent pricing.",
        })}
      />

      {/* Hero */}
      <Section>
        <SectionHeader
          subtitle="Services"
          title="Packages & Pricing"
          description="Transparent pricing for every stage of growth. No hidden fees, no surprises. Every project is scoped individually to match your exact needs."
        />
      </Section>

      {/* Packages */}
      <Section className="pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <Card
              key={pkg.id}
              className={cn(
                "relative flex flex-col",
                pkg.popular && "border-primary shadow-md"
              )}
            >
              {pkg.popular && (
                <Badge className="absolute -top-3 left-6">Most Popular</Badge>
              )}

              <CardHeader>
                <CardDescription>{pkg.tagline}</CardDescription>
                <CardTitle className="text-heading-lg">{pkg.name}</CardTitle>
                <p className="text-body-sm text-muted-foreground mt-2">
                  {pkg.description}
                </p>
              </CardHeader>

              <CardContent className="flex-1">
                {/* Price */}
                <div className="mb-6">
                  <p className="text-display font-semibold">
                    {formatPriceRange(pkg.price.min, pkg.price.max)}
                  </p>
                  <p className="text-body-sm text-muted-foreground">
                    {pkg.timeline.min}-{pkg.timeline.max} {pkg.timeline.unit}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="mb-6">
                  <h4 className="text-body-sm font-semibold mb-3">
                    What&apos;s included:
                  </h4>
                  <ul className="space-y-2">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-body-sm"
                      >
                        <span className="text-primary mt-0.5">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions */}
                <div>
                  <h4 className="text-body-sm font-semibold mb-3 text-muted-foreground">
                    Not included:
                  </h4>
                  <ul className="space-y-1">
                    {pkg.exclusions.map((item) => (
                      <li
                        key={item}
                        className="text-caption text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter>
                <Link
                  href="/request"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 w-full h-11 rounded-md font-medium transition-all",
                    pkg.popular
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border hover:bg-secondary"
                  )}
                >
                  Get Started
                  <ArrowRightIcon size={16} />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      {/* Custom quote note */}
      <Section className="py-8 bg-secondary/30">
        <div className="text-center">
          <p className="text-body text-muted-foreground">
            Need something different? Every project is unique.{" "}
            <Link href="/request" className="font-medium hover:underline">
              Request a custom quote
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <SectionHeader
          title="Frequently Asked Questions"
          align="center"
        />

        <div className="max-w-2xl mx-auto space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-border pb-6">
              <h3 className="text-heading-sm font-semibold mb-2">
                {faq.question}
              </h3>
              <p className="text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl font-semibold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Tell us about your project and we&apos;ll put together a proposal
            tailored to your needs.
          </p>
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-md font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all"
          >
            Request a Proposal
            <ArrowRightIcon size={20} />
          </Link>
        </div>
      </Section>
    </>
  );
}
