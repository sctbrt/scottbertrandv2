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
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
            Start a Project
          </p>
          <h1 className="text-display font-semibold mb-4">
            Let&apos;s Build Something Great
          </h1>
          <p className="text-body-lg text-muted-foreground">
            Tell me about your project. The more detail you provide, the better
            I can assess fit and provide an accurate proposal. I respond to all
            inquiries within 48 business hours.
          </p>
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
          <h2 className="text-heading font-semibold mb-2">
            Prefer Email?
          </h2>
          <p className="text-muted-foreground">
            You can also reach out directly at{" "}
            <a
              href="mailto:hello@scottbertrand.com"
              className="text-foreground font-medium hover:underline"
            >
              hello@scottbertrand.com
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
