import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Terms of Service",
  description:
    "Terms of service for ScottBertrand.com. Understand your rights and obligations when using our services.",
  path: "/legal/terms",
});

/**
 * Terms of Service Page
 */
export default function TermsPage() {
  return (
    <Section>
      <article className="max-w-3xl">
        <header className="mb-12">
          <h1 className="text-display font-semibold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">
            Last updated: January 2025
          </p>
        </header>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Agreement to Terms
            </h2>
            <p className="text-muted-foreground">
              By accessing or using ScottBertrand.com (the &quot;Website&quot;),
              you agree to be bound by these Terms of Service. If you disagree
              with any part of these terms, you may not access the Website or
              use our services.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Services</h2>
            <p className="text-muted-foreground">
              ScottBertrand provides web design, development, and brand strategy
              services. Specific project terms, deliverables, timelines, and
              pricing are outlined in individual project agreements or proposals
              provided to clients.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Intellectual Property
            </h2>

            <h3 className="text-heading-sm font-semibold mb-3 mt-6">
              Client Materials
            </h3>
            <p className="text-muted-foreground mb-4">
              You retain ownership of all content, materials, and intellectual
              property you provide for projects. By providing materials, you
              grant us a license to use them solely for completing your project.
            </p>

            <h3 className="text-heading-sm font-semibold mb-3 mt-6">
              Deliverables
            </h3>
            <p className="text-muted-foreground">
              Upon full payment, you receive ownership of custom code, designs,
              and other deliverables created specifically for your project, as
              outlined in your project agreement.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Payment Terms
            </h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>50% deposit required to begin work</li>
              <li>Remaining balance due before final delivery</li>
              <li>All prices are in Canadian Dollars (CAD) unless stated</li>
              <li>Invoices are due within 14 days unless otherwise agreed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Project Process
            </h2>

            <h3 className="text-heading-sm font-semibold mb-3 mt-6">
              Client Responsibilities
            </h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Provide required materials and feedback within agreed timelines</li>
              <li>Designate a single point of contact for project decisions</li>
              <li>Review and approve deliverables at each milestone</li>
            </ul>

            <h3 className="text-heading-sm font-semibold mb-3 mt-6">
              Revisions
            </h3>
            <p className="text-muted-foreground">
              The number of revision rounds is specified in your project
              agreement. Additional revisions may incur extra charges at our
              standard hourly rate.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Limitation of Liability
            </h2>
            <p className="text-muted-foreground">
              To the maximum extent permitted by law, ScottBertrand shall not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages, or any loss of profits or revenues, whether
              incurred directly or indirectly.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Confidentiality
            </h2>
            <p className="text-muted-foreground">
              We treat all client information as confidential and will not
              disclose project details or business information to third parties
              without consent, except as required by law.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Termination</h2>
            <p className="text-muted-foreground">
              Either party may terminate a project with written notice. In the
              event of termination, payment is due for all work completed to
              date. Deposits are non-refundable once work has begun.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Governing Law
            </h2>
            <p className="text-muted-foreground">
              These Terms shall be governed by and construed in accordance with
              the laws of Canada, without regard to its conflict of law
              provisions.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">
              Changes to Terms
            </h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these Terms at any time. Changes
              become effective immediately upon posting. Your continued use of
              the Website constitutes acceptance of modified Terms.
            </p>
          </section>

          <section>
            <h2 className="text-heading-lg font-semibold mb-4">Contact</h2>
            <p className="text-muted-foreground">
              For questions about these Terms, please contact us at{" "}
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
