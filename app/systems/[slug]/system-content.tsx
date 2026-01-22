"use client";

import { cn } from "@/lib/utils";

/**
 * SystemContent Props
 */
interface SystemContentProps {
  content: string;
}

/**
 * SystemContent Component
 *
 * Renders MDX content with prose styling.
 * In a full implementation, this would use MDX rendering.
 * For now, it displays the raw markdown content with basic styling.
 */
export function SystemContent({ content }: SystemContentProps) {
  // Simple markdown to HTML conversion for headings and paragraphs
  const formattedContent = content
    .split("\n\n")
    .map((block, index) => {
      const trimmed = block.trim();

      // H2 headings
      if (trimmed.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="text-heading-lg font-semibold mt-12 mb-4 first:mt-0"
          >
            {trimmed.replace("## ", "")}
          </h2>
        );
      }

      // H3 headings
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={index} className="text-heading font-semibold mt-8 mb-3">
            {trimmed.replace("### ", "")}
          </h3>
        );
      }

      // Lists
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split("\n").map((line) =>
          line.replace(/^[-*]\s+/, "").replace(/\*\*([^*]+)\*\*/g, "$1")
        );
        return (
          <ul key={index} className="list-disc list-inside space-y-2 my-4">
            {items.map((item, i) => (
              <li key={i} className="text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        );
      }

      // Numbered lists
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed.split("\n").map((line) =>
          line.replace(/^\d+\.\s+/, "").replace(/\*\*([^*]+)\*\*/g, "$1")
        );
        return (
          <ol key={index} className="list-decimal list-inside space-y-2 my-4">
            {items.map((item, i) => (
              <li key={i} className="text-muted-foreground">
                {item}
              </li>
            ))}
          </ol>
        );
      }

      // Regular paragraphs
      if (trimmed) {
        // Remove markdown bold syntax for display
        const cleanText = trimmed.replace(/\*\*([^*]+)\*\*/g, "$1");
        return (
          <p key={index} className="text-muted-foreground my-4">
            {cleanText}
          </p>
        );
      }

      return null;
    })
    .filter(Boolean);

  return (
    <article
      className={cn(
        "prose prose-neutral dark:prose-invert max-w-none",
        // Override prose styles with our tokens
        "[&>h2]:text-heading-lg [&>h2]:font-semibold",
        "[&>h3]:text-heading [&>h3]:font-semibold",
        "[&>p]:text-muted-foreground [&>p]:leading-relaxed",
        "[&>ul]:text-muted-foreground",
        "[&>ol]:text-muted-foreground"
      )}
    >
      {formattedContent}
    </article>
  );
}
