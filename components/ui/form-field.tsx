import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

/**
 * FormField Props
 */
export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

/**
 * FormField Component
 *
 * Wrapper for form inputs with label, error, and hint text.
 */
export function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  className,
  children,
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>

      {children}

      {hint && !error && (
        <p id={hintId} className="text-caption text-muted-foreground">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="text-caption text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
