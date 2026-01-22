/**
 * Services Types
 *
 * Type definitions for service offerings, packages, and pricing.
 */

import { z } from "zod";

/**
 * Price range for service packages
 */
export const PriceRange = z.object({
  min: z.number().positive(),
  max: z.number().positive(),
  currency: z.literal("CAD").default("CAD"),
});
export type PriceRange = z.infer<typeof PriceRange>;

/**
 * Timeline range for service delivery
 */
export const TimelineRange = z.object({
  min: z.number().positive(),
  max: z.number().positive(),
  unit: z.enum(["days", "weeks", "months"]),
});
export type TimelineRange = z.infer<typeof TimelineRange>;

/**
 * Service package tier
 */
export const ServicePackage = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  deliverables: z.array(z.string()).min(1),
  timeline: TimelineRange,
  price: PriceRange,
  exclusions: z.array(z.string()).default([]),
  popular: z.boolean().default(false),
  cta: z.string().default("Get Started"),
});
export type ServicePackage = z.infer<typeof ServicePackage>;

/**
 * Service category grouping
 */
export const ServiceCategory = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  packages: z.array(ServicePackage).min(1),
});
export type ServiceCategory = z.infer<typeof ServiceCategory>;

/**
 * FAQ item for services page
 */
export const ServiceFAQ = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});
export type ServiceFAQ = z.infer<typeof ServiceFAQ>;

/**
 * Complete services page data
 */
export interface ServicesPageData {
  headline: string;
  subheadline: string;
  packages: ServicePackage[];
  faqs: ServiceFAQ[];
}
