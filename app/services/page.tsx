import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata, generateServiceSchema, JsonLd } from "@/lib/seo";
import { Section } from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export const metadata: Metadata = generatePageMetadata({
  title: "Services & Pricing",
  description:
    "Three structured packages for brand and web systems. Transparent CAD pricing, clear deliverables, no surprises.",
  path: "/services",
});

const packages = [
  {
    id: "foundation",
    name: "Foundation",
    price: "$5,000 – $8,000",
    timeline: "2–3 weeks",
    idealFor: "New businesses, side projects, or complete refreshes that need a professional starting point.",
    description:
      "A solid web presence built on proper foundations. No templates—custom design and clean code from day one.",
    deliverables: [
      "5-page responsive website",
      "Custom design (not templates)",
      "Mobile-first development",
      "Basic SEO setup",
      "Contact form",
      "Analytics integration",
      "1 revision round",
    ],
    outcomes: [
      "Professional online presence",
      "Mobile-ready from launch",
      "Fast load times",
    ],
    notIncluded: ["CMS", "E-commerce", "Ongoing maintenance"],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$12,000 – $20,000",
    timeline: "4–6 weeks",
    idealFor: "Scaling businesses that need a conversion-focused system with room to grow.",
    description:
      "A complete brand and web system designed to convert. CMS for easy updates, performance optimized, built to scale.",
    deliverables: [
      "Up to 15 pages",
      "Custom design system",
      "CMS integration",
      "Advanced SEO optimization",
      "Performance optimization",
      "Form automation",
      "2 revision rounds",
      "30-day post-launch support",
    ],
    outcomes: [
      "Higher conversion rates",
      "Easy content management",
      "Scalable architecture",
    ],
    notIncluded: ["E-commerce (add-on available)", "Custom integrations"],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$30,000 – $75,000",
    timeline: "8–16 weeks",
    idealFor: "Complex requirements that demand custom architecture, integrations, or app-like functionality.",
    description:
      "Full-scale web application development. Custom everything—architecture, integrations, and ongoing partnership.",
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
    outcomes: [
      "Mission-critical reliability",
      "Custom business logic",
      "Long-term scalability",
    ],
    notIncluded: ["Ongoing hosting (quoted separately)"],
  },
];

const faqs = [
  {
    question: "What's included in every package?",
    answer:
      "Design, development, testing, and deployment. You own 100% of the code and assets—no licensing fees, no lock-in. Hosting and domain costs are separate (typically $10-50/month).",
  },
  {
    question: "How does payment work?",
    answer:
      "50% deposit to begin, 50% before launch. For Enterprise projects, we can structure milestone-based payments. All prices are in CAD.",
  },
  {
    question: "What if my project doesn't fit a package?",
    answer:
      "Most projects are custom-scoped anyway. Packages give you a starting framework, but every proposal is tailored to your specific needs. Tell me what you're building and I'll quote accordingly.",
  },
  {
    question: "What happens after launch?",
    answer:
      "All packages include post-launch support as specified. After that, I offer hourly support ($150/hr) or monthly retainers starting at $500/month for ongoing maintenance, updates, and priority access.",
  },
  {
    question: "What's your refund policy?",
    answer:
      "Full refund if work hasn't started. Once we begin, the deposit covers work completed to date. I'm committed to your satisfaction—if something isn't right, we'll work together to fix it.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={generateServiceSchema({
          name: "Brand & Web Systems Services",
          description:
            "Custom brand and web system development with transparent pricing.",
        })}
      />

      {/* Hero */}
      <Section>
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
            Services & Pricing
          </p>
          <h1 className="text-display font-semibold mb-6">
            Clear packages.
            <br />
            <span className="text-muted-foreground">Honest pricing.</span>
          </h1>
          <p className="text-body-lg text-muted-foreground">
            Three structured packages to match your stage and needs. No hidden
            fees, no vague &quot;it depends.&quot; If your project doesn&apos;t
            fit a package, I&apos;ll scope it custom.
          </p>
        </div>
      </Section>

      {/* Packages */}
      <Section className="pt-0">
        <div className="space-y-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={cn(
                "relative rounded-xl border",
                "overflow-hidden",
                pkg.popular
                  ? "border-primary bg-primary/[0.02]"
                  : "border-border"
              )}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0">
                  <Badge className="rounded-none rounded-bl-lg">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="grid lg:grid-cols-[1fr,2fr] gap-8 p-8 lg:p-10">
                {/* Left: Summary */}
                <div>
                  <h2 className="text-heading-xl font-semibold mb-2">
                    {pkg.name}
                  </h2>
                  <p className="text-display font-semibold text-primary mb-1">
                    {pkg.price}
                  </p>
                  <p className="text-body-sm text-muted-foreground mb-6">
                    {pkg.timeline} • CAD
                  </p>

                  <p className="text-body-sm text-muted-foreground mb-6">
                    {pkg.description}
                  </p>

                  <Link
                    href="/request"
                    className={cn(
                      "group inline-flex items-center justify-center gap-2",
                      "w-full h-11 rounded-md",
                      "font-medium transition-all",
                      pkg.popular
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border hover:bg-secondary"
                    )}
                  >
                    Get Started
                    <ArrowRightIcon
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>

                {/* Right: Details */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Ideal for */}
                  <div className="md:col-span-2">
                    <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Ideal For
                    </p>
                    <p className="text-body">{pkg.idealFor}</p>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-3">
                      What You Get
                    </p>
                    <ul className="space-y-2">
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-body-sm"
                        >
                          <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcomes + Not included */}
                  <div className="space-y-6">
                    <div>
                      <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-3">
                        Outcomes
                      </p>
                      <ul className="space-y-2">
                        {pkg.outcomes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-body-sm font-medium"
                          >
                            <span className="text-primary">→</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-2">
                        Not Included
                      </p>
                      <p className="text-body-sm text-muted-foreground">
                        {pkg.notIncluded.join(" • ")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Custom */}
      <Section className="bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
            Don&apos;t see what you need?
          </p>
          <h2 className="text-heading-xl font-semibold mb-4">
            Every project is custom-scoped.
          </h2>
          <p className="text-muted-foreground mb-6">
            These packages are starting points, not limitations. Tell me what
            you&apos;re building and I&apos;ll put together a proposal that fits
            your exact requirements.
          </p>
          <Link
            href="/request"
            className="inline-flex items-center gap-2 text-body font-medium hover:gap-3 transition-all"
          >
            Request a custom quote
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-caption font-medium text-muted-foreground uppercase tracking-wide mb-4">
              Questions
            </p>
            <h2 className="text-heading-xl font-semibold">
              Frequently Asked
            </h2>
          </div>

          <div className="space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-heading-sm font-semibold mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl md:text-display font-semibold mb-6">
            Ready to invest in a system that works?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-10">
            Tell me about your project. I&apos;ll respond within 48 hours with
            an honest assessment and a tailored proposal.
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
