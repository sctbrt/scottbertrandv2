import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout";
import { RequestForm } from "./request-form";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Request a Project",
  description:
    "Start your project with ScottBertrand. Tell us about your goals and we'll respond within 48 hours.",
  path: "/request",
});

/**
 * Request Page
 */
export default function RequestPage() {
  return (
    <>
      {/* Header */}
      <Section>
        <div className="max-w-2xl">
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
            Start a Project
          </p>
          <h1 className="text-display font-semibold mb-6">
            Tell me what you&apos;re building.
          </h1>
          <p className="text-body-lg text-muted-foreground mb-8">
            Every successful system starts with understanding. Share your challenges,
            goals, and vision. I&apos;ll respond within 48 hours with an honest
            assessment of how I can help.
          </p>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-body-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              No obligation
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              48-hour response
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Tailored proposal
            </span>
          </div>
        </div>
      </Section>

      {/* Form */}
      <Section className="pt-0">
        <div className="max-w-2xl">
          <RequestForm />
        </div>
      </Section>

      {/* Alternative contact */}
      <Section className="bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading font-semibold mb-3">
            Prefer a direct conversation?
          </h2>
          <p className="text-muted-foreground">
            Email me at{" "}
            <a
              href="mailto:hello@scottbertrand.com"
              className="text-foreground font-medium hover:underline"
            >
              hello@scottbertrand.com
            </a>
            {" "}— I read every message personally.
          </p>
        </div>
      </Section>
    </>
  );
}
