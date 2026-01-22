"use client";

import {
  useEffect,
  useCallback,
  type ReactNode,
  type HTMLAttributes,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

/**
 * Drawer Position
 */
export type DrawerPosition = "left" | "right" | "top" | "bottom";

/**
 * Drawer Props
 */
export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  position?: DrawerPosition;
  className?: string;
  overlayClassName?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

/**
 * Position-based styles
 */
const positionStyles: Record<
  DrawerPosition,
  { container: string; panel: string; openAnimation: string }
> = {
  left: {
    container: "justify-start",
    panel: "h-full w-full max-w-sm",
    openAnimation: "animate-[slideInLeft_200ms_ease-out]",
  },
  right: {
    container: "justify-end",
    panel: "h-full w-full max-w-sm",
    openAnimation: "animate-[slideInRight_200ms_ease-out]",
  },
  top: {
    container: "items-start",
    panel: "w-full max-h-[85vh]",
    openAnimation: "animate-[slideInTop_200ms_ease-out]",
  },
  bottom: {
    container: "items-end",
    panel: "w-full max-h-[85vh]",
    openAnimation: "animate-[slideInBottom_200ms_ease-out]",
  },
};

/**
 * Drawer Component
 *
 * Slide-out panel for navigation and supplementary content.
 */
export function Drawer({
  isOpen,
  onClose,
  children,
  position = "right",
  className,
  overlayClassName,
  closeOnOverlayClick = true,
  closeOnEscape = true,
}: DrawerProps) {
  // Handle escape key
  const handleEscape = useCallback(
    (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === "Escape") {
        onClose();
      }
    },
    [closeOnEscape, onClose]
  );

  // Handle overlay click
  const handleOverlayClick = useCallback(() => {
    if (closeOnOverlayClick) {
      onClose();
    }
  }, [closeOnOverlayClick, onClose]);

  // Set up event listeners and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  if (typeof document === "undefined") return null;

  const styles = positionStyles[position];

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[var(--z-modal)]",
        "flex",
        styles.container,
        "animate-fade-in"
      )}
      role="dialog"
      aria-modal="true"
    >
      {/* Overlay */}
      <div
        className={cn(
          "absolute inset-0",
          "bg-black/50 backdrop-blur-sm",
          overlayClassName
        )}
        onClick={handleOverlayClick}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={cn(
          "relative",
          "bg-background shadow-xl",
          "overflow-y-auto",
          styles.panel,
          styles.openAnimation,
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

/**
 * DrawerHeader Component
 */
export function DrawerHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-2 p-6", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * DrawerTitle Component
 */
export function DrawerTitle({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-heading font-semibold", className)}
      {...props}
    >
      {children}
    </h2>
  );
}

/**
 * DrawerBody Component
 */
export function DrawerBody({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex-1 p-6 pt-0", className)} {...props}>
      {children}
    </div>
  );
}

/**
 * DrawerFooter Component
 */
export function DrawerFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("p-6 pt-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * DrawerClose Component
 */
export function DrawerClose({
  className,
  onClose,
  ...props
}: HTMLAttributes<HTMLButtonElement> & { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      className={cn(
        "absolute right-4 top-4",
        "p-2 rounded-md",
        "text-muted-foreground",
        "transition-colors hover:bg-secondary hover:text-foreground",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        className
      )}
      aria-label="Close"
      {...props}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  );
}
