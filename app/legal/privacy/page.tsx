import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for ScottBertrand.com. Learn how we collect, use, and protect your personal information.",
  path: "/legal/privacy",
});

/**
 * Privacy Policy Page
 */
export default function PrivacyPage() {
  return (
    <Section>
      <article className="max-w-3xl">
        <header className="mb-12">
          <h1 className="text-display font-semibold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">
            Last updated: January 2025
          </p>
        </header>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Overview</h2>
            <p className="text-muted-foreground">
              ScottBertrand (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
              respects your privacy and is committed to protecting your personal
              information. This Privacy Policy explains how we collect, use, and
              safeguard your information when you visit our website or use our
              services.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Information We Collect
            </h2>

            <h3 className="text-heading-sm font-semibold mb-3 mt-6">
              Information You Provide
            </h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                Name and contact information when you submit a project request
              </li>
              <li>Business information related to your project</li>
              <li>Communication history when you contact us</li>
            </ul>

            <h3 className="text-heading-sm font-semibold mb-3 mt-6">
              Information Collected Automatically
            </h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                Page views and site interactions via privacy-focused analytics
              </li>
              <li>Device and browser information</li>
              <li>Approximate geographic location (country/region level)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              How We Use Your Information
            </h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>To respond to your inquiries and project requests</li>
              <li>To provide and improve our services</li>
              <li>To communicate about projects and services</li>
              <li>To analyze website performance and user experience</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Information Sharing
            </h2>
            <p className="text-muted-foreground mb-4">
              We do not sell, trade, or rent your personal information. We may
              share information with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                Service providers who assist in our operations (analytics,
                hosting)
              </li>
              <li>Legal authorities when required by law</li>
              <li>Professional advisors as needed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Cookies & Tracking
            </h2>
            <p className="text-muted-foreground">
              We use privacy-focused analytics (Cloudflare Web Analytics) that
              does not use cookies or track users across websites. We do not use
              advertising trackers or third-party tracking cookies.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Data Security</h2>
            <p className="text-muted-foreground">
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. All data transmission is
              encrypted using HTTPS.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Withdraw consent where applicable</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              To exercise these rights, please contact us using the information
              below.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Changes to This Policy
            </h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. We will
              notify you of any material changes by posting the updated policy
              on this page with a new &quot;last updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Contact</h2>
            <p className="text-muted-foreground">
              For questions about this Privacy Policy or our privacy practices,
              please contact us at{" "}
              <a
                href="mailto:hello@scottbertrand.com"
                className="text-foreground hover:underline"
              >
                hello@scottbertrand.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </Section>
  );
}
