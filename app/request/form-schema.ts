/**
 * Request Form Schema
 *
 * Zod validation schema for the project request form.
 */

import { z } from "zod";

/**
 * Project type options
 */
export const projectTypes = [
  { value: "new-website", label: "New Website" },
  { value: "redesign", label: "Website Redesign" },
  { value: "web-app", label: "Web Application" },
  { value: "branding", label: "Brand Identity" },
  { value: "other", label: "Other" },
] as const;

/**
 * Budget range options
 */
export const budgetRanges = [
  { value: "5k-10k", label: "$5,000 – $10,000 CAD" },
  { value: "10k-20k", label: "$10,000 – $20,000 CAD" },
  { value: "20k-50k", label: "$20,000 – $50,000 CAD" },
  { value: "50k+", label: "$50,000+ CAD" },
  { value: "unsure", label: "Not sure yet" },
] as const;

/**
 * Timeline options
 */
export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-2-months", label: "1-2 months" },
  { value: "3-6-months", label: "3-6 months" },
  { value: "flexible", label: "Flexible" },
] as const;

/**
 * Form schema
 */
export const requestFormSchema = z.object({
  // Contact info
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  company: z
    .string()
    .max(100, "Company name must be less than 100 characters")
    .optional(),
  website: z
    .string()
    .url("Please enter a valid URL")
    .optional()
    .or(z.literal("")),

  // Project info
  projectType: z.enum(
    projectTypes.map((t) => t.value) as [string, ...string[]],
    { errorMap: () => ({ message: "Please select a project type" }) }
  ),
  budget: z.enum(
    budgetRanges.map((b) => b.value) as [string, ...string[]],
    { errorMap: () => ({ message: "Please select a budget range" }) }
  ),
  timeline: z.enum(
    timelineOptions.map((t) => t.value) as [string, ...string[]],
    { errorMap: () => ({ message: "Please select a timeline" }) }
  ),

  // Description
  description: z
    .string()
    .min(50, "Please provide at least 50 characters describing your project")
    .max(5000, "Description must be less than 5000 characters"),

  // How did you hear about us
  referralSource: z
    .string()
    .max(200, "Please keep this under 200 characters")
    .optional(),
});

export type RequestFormData = z.infer<typeof requestFormSchema>;

/**
 * Form field names for type safety
 */
export type RequestFormField = keyof RequestFormData;
