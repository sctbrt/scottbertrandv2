import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Page metadata
 */
export const metadata: Metadata = generatePageMetadata({
  title: "Process",
  description:
    "Our proven six-phase process ensures every project is delivered on time, on budget, and exceeds expectations.",
  path: "/process",
});

/**
 * Process phases data
 */
const phases = [
  {
    number: "01",
    title: "Intake",
    duration: "1-2 days",
    description:
      "We start with a discovery conversation to understand your business, goals, and challenges. You'll share your vision, and we'll assess fit and scope.",
    activities: [
      "Initial consultation call",
      "Requirements gathering",
      "Scope assessment",
      "Proposal & timeline",
    ],
    clientRole:
      "Share your goals, brand materials, and any reference sites you admire. Be ready to discuss budget and timeline expectations.",
  },
  {
    number: "02",
    title: "Audit",
    duration: "3-5 days",
    description:
      "For existing properties, we conduct a comprehensive audit. For new builds, we research your industry, competitors, and target audience.",
    activities: [
      "Technical audit (if applicable)",
      "Competitor analysis",
      "User journey mapping",
      "Content inventory",
    ],
    clientRole:
      "Provide access to existing analytics, customer insights, and any research you have. Share what's working and what isn't.",
  },
  {
    number: "03",
    title: "Build",
    duration: "2-8 weeks",
    description:
      "This is where strategy becomes reality. We design, develop, and iterate—keeping you involved at key milestones for feedback.",
    activities: [
      "Design concepts & iterations",
      "Development sprints",
      "Content integration",
      "Progress reviews",
    ],
    clientRole:
      "Review deliverables promptly at each milestone. Provide consolidated feedback within agreed timelines to keep the project moving.",
  },
  {
    number: "04",
    title: "QA",
    duration: "3-5 days",
    description:
      "Rigorous testing across devices, browsers, and scenarios. We ensure everything works flawlessly before it goes live.",
    activities: [
      "Cross-browser testing",
      "Mobile responsiveness",
      "Performance optimization",
      "Accessibility checks",
    ],
    clientRole:
      "Review the staging site and report any issues. This is your final opportunity for revisions before launch.",
  },
  {
    number: "05",
    title: "Launch",
    duration: "1-2 days",
    description:
      "A coordinated launch with DNS setup, monitoring, and verification. We ensure a smooth transition with zero downtime.",
    activities: [
      "DNS configuration",
      "SSL setup",
      "Launch monitoring",
      "Post-launch verification",
    ],
    clientRole:
      "Coordinate any internal announcements. Be available for quick decisions if any last-minute issues arise.",
  },
  {
    number: "06",
    title: "Support",
    duration: "30-90 days",
    description:
      "Post-launch support to address any issues and ensure everything runs smoothly. Includes training and documentation handoff.",
    activities: [
      "Bug fixes & adjustments",
      "Analytics monitoring",
      "Performance review",
      "Documentation & training",
    ],
    clientRole:
      "Report any issues promptly. Attend training sessions and review documentation. Provide feedback on the overall experience.",
  },
];

/**
 * Communication expectations
 */
const expectations = [
  {
    title: "Response Times",
    description:
      "We respond to all communications within 24 business hours. Urgent matters are addressed same-day when possible.",
  },
  {
    title: "Status Updates",
    description:
      "You'll receive weekly progress updates during the Build phase, including completed work, upcoming tasks, and any blockers.",
  },
  {
    title: "Meetings",
    description:
      "Scheduled meetings are kept focused and efficient. We send agendas in advance and follow up with action items.",
  },
  {
    title: "Feedback Cycles",
    description:
      "We allow 3 business days for feedback at each milestone. Consolidated feedback helps us move efficiently.",
  },
];

/**
 * Process Page
 */
export default function ProcessPage() {
  return (
    <>
      {/* Hero */}
      <Section>
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
            Process
          </p>
          <h1 className="text-display font-semibold mb-6">
            Systematic execution.
            <br />
            <span className="text-muted-foreground">Predictable outcomes.</span>
          </h1>
          <p className="text-body-lg text-muted-foreground">
            No surprises, no endless revisions, no scope creep. Six proven phases that
            transform your vision into a high-performing system—on time and on budget.
          </p>
        </div>
      </Section>

      {/* Timeline */}
      <Section className="pt-0">
        <div className="space-y-8">
          {phases.map((phase, index) => (
            <div
              key={phase.number}
              className={cn(
                "relative pl-8 md:pl-12",
                // Timeline line
                index !== phases.length - 1 &&
                  "before:absolute before:left-3 md:before:left-5 before:top-12 before:bottom-0 before:w-px before:bg-border"
              )}
            >
              {/* Phase number indicator */}
              <div
                className={cn(
                  "absolute left-0 top-0",
                  "w-6 h-6 md:w-10 md:h-10",
                  "rounded-full",
                  "bg-primary text-primary-foreground",
                  "flex items-center justify-center",
                  "text-caption md:text-body-sm font-semibold"
                )}
              >
                {phase.number}
              </div>

              <Card>
                <CardHeader>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <CardTitle className="text-heading-lg">
                      {phase.title}
                    </CardTitle>
                    <span className="text-body-sm text-muted-foreground">
                      {phase.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-2">
                    {phase.description}
                  </p>
                </CardHeader>

                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Activities */}
                    <div>
                      <h4 className="text-body-sm font-semibold mb-3">
                        What we do:
                      </h4>
                      <ul className="space-y-2">
                        {phase.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-start gap-2 text-body-sm text-muted-foreground"
                          >
                            <span className="text-primary mt-0.5">→</span>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Client role */}
                    <div>
                      <h4 className="text-body-sm font-semibold mb-3">
                        Your role:
                      </h4>
                      <p className="text-body-sm text-muted-foreground">
                        {phase.clientRole}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* Communication Expectations */}
      <Section className="bg-secondary/30">
        <SectionHeader
          subtitle="Communication"
          title="What to Expect"
          description="Clear communication is the foundation of successful projects. Here's how we stay aligned throughout the process."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {expectations.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle className="text-heading-sm">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-body-sm text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-heading-xl md:text-display font-semibold mb-6">
            Ready to stop guessing and start building?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-10">
            Every project starts with understanding. Tell me what you&apos;re building
            and I&apos;ll show you exactly how we&apos;ll get there together.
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
