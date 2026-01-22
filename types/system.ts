/**
 * System Types
 *
 * Type definitions for the Systems content model.
 * Systems represent case studies, projects, or product demonstrations.
 */

import { z } from "zod";

/**
 * System status indicates the current state of a system/project
 */
export const SystemStatus = z.enum(["Concept", "In Progress", "Shipped"]);
export type SystemStatus = z.infer<typeof SystemStatus>;

/**
 * Hero image for system pages
 */
export const SystemHero = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
});
export type SystemHero = z.infer<typeof SystemHero>;

/**
 * System frontmatter schema - validates MDX content
 */
export const SystemFrontmatter = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
  category: z.string().min(1),
  industries: z.array(z.string()).default([]),
  capabilities: z.array(z.string()).default([]),
  outcomes: z.array(z.string()).default([]),
  hero: SystemHero.optional(),
  featured: z.boolean().default(false),
  status: SystemStatus.default("Shipped"),
  localFocus: z.boolean().default(false),
  excerpt: z.string().optional(),
});
export type SystemFrontmatter = z.infer<typeof SystemFrontmatter>;

/**
 * Complete System type including content
 */
export interface System extends SystemFrontmatter {
  content: string;
  readingTime?: number;
}

/**
 * System card type for list views (subset of full System)
 */
export type SystemCard = Pick<
  System,
  | "title"
  | "slug"
  | "category"
  | "industries"
  | "capabilities"
  | "outcomes"
  | "hero"
  | "featured"
  | "status"
  | "excerpt"
>;

/**
 * Filter options for systems list
 */
export interface SystemFilters {
  category?: string;
  industry?: string;
  capability?: string;
  status?: SystemStatus;
  featured?: boolean;
}

/**
 * Sort options for systems list
 */
export type SystemSortField = "date" | "title" | "category";
export type SystemSortOrder = "asc" | "desc";

export interface SystemSort {
  field: SystemSortField;
  order: SystemSortOrder;
}
