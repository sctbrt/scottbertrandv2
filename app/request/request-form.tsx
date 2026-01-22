"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/ui/form-field";
import { trackFormStart, trackFormSubmit, trackFormError } from "@/lib/analytics";
import {
  requestFormSchema,
  projectTypes,
  budgetRanges,
  timelineOptions,
  type RequestFormData,
  type RequestFormField,
} from "./form-schema";

/**
 * Form state type
 */
type FormState = "idle" | "submitting" | "success" | "error";

/**
 * Field errors type
 */
type FieldErrors = Partial<Record<RequestFormField, string>>;

/**
 * RequestForm Component
 *
 * Validated contact form with replaceable submission handler.
 */
export function RequestForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [hasStarted, setHasStarted] = useState(false);

  // Track form start on first interaction
  const handleFieldFocus = () => {
    if (!hasStarted) {
      setHasStarted(true);
      trackFormStart("request-form");
    }
  };

  // Validate form data
  const validateForm = (formData: FormData): RequestFormData | null => {
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string || undefined,
      website: formData.get("website") as string || undefined,
      projectType: formData.get("projectType") as string,
      budget: formData.get("budget") as string,
      timeline: formData.get("timeline") as string,
      description: formData.get("description") as string,
      referralSource: formData.get("referralSource") as string || undefined,
    };

    const result = requestFormSchema.safeParse(data);

    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as RequestFormField;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = err.message;
        }
      });
      setErrors(fieldErrors);
      trackFormError("request-form", "validation");
      return null;
    }

    setErrors({});
    return result.data;
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");

    const formData = new FormData(e.currentTarget);
    const validatedData = validateForm(formData);

    if (!validatedData) {
      setFormState("idle");
      return;
    }

    try {
      // REPLACEABLE: This is where you connect your submission handler
      // Options:
      // 1. Vercel Edge Functions
      // 2. Cloudflare Workers
      // 3. Third-party form service (Formspree, etc.)
      // 4. Direct API call to your backend

      // Simulated API call - replace with actual implementation
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // For demo purposes, log the data
      console.info("Form submitted:", validatedData);

      trackFormSubmit("request-form");
      setFormState("success");
    } catch (error) {
      console.error("Form submission error:", error);
      trackFormError("request-form", "submission");
      setFormState("error");
    }
  };

  // Success state
  if (formState === "success") {
    return (
      <div className="text-center py-12 px-6 bg-secondary/50 rounded-lg">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-heading-lg font-semibold mb-2">
          Request Received
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Thank you for your interest. I&apos;ll review your project details and
          respond within 48 business hours with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Error banner */}
      {formState === "error" && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-body-sm text-destructive">
            Something went wrong. Please try again or email{" "}
            <a
              href="mailto:hello@scottbertrand.com"
              className="underline"
            >
              hello@scottbertrand.com
            </a>{" "}
            directly.
          </p>
        </div>
      )}

      {/* Contact Information */}
      <fieldset className="space-y-4">
        <legend className="text-heading-sm font-semibold mb-4">
          Contact Information
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            id="name"
            label="Full Name"
            required
            error={errors.name}
          >
            <Input
              id="name"
              name="name"
              placeholder="Your name"
              error={!!errors.name}
              onFocus={handleFieldFocus}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </FormField>

          <FormField
            id="email"
            label="Email Address"
            required
            error={errors.email}
          >
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              error={!!errors.email}
              onFocus={handleFieldFocus}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </FormField>

          <FormField
            id="company"
            label="Company Name"
            error={errors.company}
          >
            <Input
              id="company"
              name="company"
              placeholder="Your company (optional)"
              error={!!errors.company}
              onFocus={handleFieldFocus}
            />
          </FormField>

          <FormField
            id="website"
            label="Current Website"
            error={errors.website}
            hint="If you have an existing site"
          >
            <Input
              id="website"
              name="website"
              type="url"
              placeholder="https://..."
              error={!!errors.website}
              onFocus={handleFieldFocus}
            />
          </FormField>
        </div>
      </fieldset>

      {/* Project Details */}
      <fieldset className="space-y-4">
        <legend className="text-heading-sm font-semibold mb-4">
          Project Details
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            id="projectType"
            label="Project Type"
            required
            error={errors.projectType}
          >
            <Select
              id="projectType"
              name="projectType"
              error={!!errors.projectType}
              onFocus={handleFieldFocus}
            >
              <option value="">Select type...</option>
              {projectTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField
            id="budget"
            label="Budget Range"
            required
            error={errors.budget}
          >
            <Select
              id="budget"
              name="budget"
              error={!!errors.budget}
              onFocus={handleFieldFocus}
            >
              <option value="">Select range...</option>
              {budgetRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField
            id="timeline"
            label="Timeline"
            required
            error={errors.timeline}
          >
            <Select
              id="timeline"
              name="timeline"
              error={!!errors.timeline}
              onFocus={handleFieldFocus}
            >
              <option value="">Select timeline...</option>
              {timelineOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </FormField>
        </div>

        <FormField
          id="description"
          label="Project Description"
          required
          error={errors.description}
          hint="Tell us about your goals, challenges, and what success looks like"
        >
          <Textarea
            id="description"
            name="description"
            placeholder="Describe your project in detail..."
            rows={6}
            error={!!errors.description}
            onFocus={handleFieldFocus}
            aria-describedby={
              errors.description ? "description-error" : "description-hint"
            }
          />
        </FormField>
      </fieldset>

      {/* Additional */}
      <fieldset className="space-y-4">
        <FormField
          id="referralSource"
          label="How did you hear about us?"
          error={errors.referralSource}
        >
          <Input
            id="referralSource"
            name="referralSource"
            placeholder="Google, referral, social media, etc."
            error={!!errors.referralSource}
            onFocus={handleFieldFocus}
          />
        </FormField>
      </fieldset>

      {/* Submit */}
      <div className="pt-4">
        <Button
          type="submit"
          size="lg"
          isLoading={formState === "submitting"}
          className="w-full md:w-auto"
        >
          Submit Request
        </Button>
        <p className="mt-3 text-caption text-muted-foreground">
          By submitting, you agree to our{" "}
          <a href="/legal/privacy" className="underline hover:text-foreground">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
