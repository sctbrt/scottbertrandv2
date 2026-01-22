import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata, generatePersonSchema, JsonLd } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/layout";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "About",
  description:
    "Learn about Scott Bertrand and the philosophy behind building brand and web systems that convert.",
  path: "/about",
});

/**
 * Values data
 */
const values = [
  {
    title: "Clarity Over Complexity",
    description:
      "Every decision we make is filtered through one question: does this serve the user? We eliminate noise and focus on what matters.",
  },
  {
    title: "Strategy Before Pixels",
    description:
      "Design without strategy is decoration. We start with your business goals and work backward to create solutions that drive results.",
  },
  {
    title: "Built to Last",
    description:
      "We write code that future developers will thank us for. Clean architecture, proper documentation, and scalable foundations.",
  },
  {
    title: "Honest Partnership",
    description:
      "No jargon, no hidden agendas. We tell you what you need to hear, not what you want to hear. That's how great work gets made.",
  },
];

/**
 * About Page
 */
export default function AboutPage() {
  return (
    <>
      {/* JSON-LD */}
      <JsonLd data={generatePersonSchema()} />

      {/* Hero */}
      <Section>
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
            About
          </p>
          <h1 className="text-display font-semibold mb-6">
            Building systems that work as hard as you do.
          </h1>
          <p className="text-body-lg text-muted-foreground">
            I&apos;m Scott Bertrand—a designer and developer focused on creating
            brand and web systems that convert visitors into customers.
          </p>
        </div>
      </Section>

      {/* Story */}
      <Section className="pt-0">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Photo placeholder */}
          <div className="aspect-square w-full max-w-md bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
            <span>Photo</span>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            <h2 className="text-heading-xl font-semibold">The Story</h2>

            <div className="space-y-4 text-muted-foreground">
              <p>
                I started building websites in 2008 when &quot;responsive
                design&quot; wasn&apos;t even a term yet. Over the years,
                I&apos;ve watched countless businesses struggle with the same
                problem: beautifully designed websites that don&apos;t convert.
              </p>

              <p>
                The disconnect between design and business outcomes frustrated
                me. So I developed a systems-based approach that bridges the
                gap—where every design decision is tied to a business goal, and
                every line of code serves a purpose.
              </p>

              <p>
                Today, I work with businesses ready to stop settling for
                &quot;good enough.&quot; Whether it&apos;s a startup launching
                their first site or an established company rebuilding their
                digital presence, the goal is always the same: create something
                that looks premium, performs exceptionally, and drives
                measurable results.
              </p>

              <p>
                Based in Canada. Working with clients worldwide.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-secondary/30">
        <SectionHeader
          subtitle="Philosophy"
          title="How We Think"
          description="The principles that guide every project."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {values.map((value) => (
            <div key={value.title}>
              <h3 className="text-heading-sm font-semibold mb-2">
                {value.title}
              </h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Capabilities */}
      <Section>
        <SectionHeader
          subtitle="Capabilities"
          title="What I Do"
          description="Full-stack expertise across the entire product lifecycle."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { category: "Strategy", items: ["Brand Strategy", "UX Research", "Information Architecture", "Conversion Optimization"] },
            { category: "Design", items: ["Brand Identity", "Web Design", "Design Systems", "Prototyping"] },
            { category: "Development", items: ["React / Next.js", "TypeScript", "Headless CMS", "API Integration"] },
            { category: "Growth", items: ["SEO", "Analytics", "Performance", "A/B Testing"] },
          ].map((group) => (
            <div key={group.category}>
              <h3 className="text-body-sm font-semibold mb-4">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-body-sm text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl font-semibold mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-body-lg text-muted-foreground mb-8">
            Whether you have a clear project in mind or just want to explore
            possibilities, I&apos;d love to hear from you.
          </p>
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-md font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all"
          >
            Get in Touch
            <ArrowRightIcon size={20} />
          </Link>
        </div>
      </Section>
    </>
  );
}
