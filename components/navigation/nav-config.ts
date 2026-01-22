/**
 * Navigation Configuration
 *
 * Centralized navigation structure and route definitions.
 */

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  description?: string;
  children?: NavItem[];
  external?: boolean;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

/**
 * Primary navigation items
 */
export const primaryNav: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: "home",
    description: "Return to homepage",
  },
  {
    label: "Systems",
    href: "/systems",
    icon: "grid",
    description: "View our work",
  },
  {
    label: "Services",
    href: "/services",
    icon: "package",
    description: "What we offer",
  },
  {
    label: "Process",
    href: "/process",
    icon: "workflow",
    description: "How we work",
  },
  {
    label: "About",
    href: "/about",
    icon: "user",
    description: "Who we are",
  },
];

/**
 * Secondary/utility navigation
 */
export const secondaryNav: NavItem[] = [
  {
    label: "Request",
    href: "/request",
    icon: "message",
    description: "Start a project",
  },
];

/**
 * Footer navigation sections
 */
export const footerNav: NavSection[] = [
  {
    title: "Navigation",
    items: [
      { label: "Home", href: "/" },
      { label: "Systems", href: "/systems" },
      { label: "Services", href: "/services" },
      { label: "Process", href: "/process" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Contact",
    items: [
      { label: "Request a Project", href: "/request" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
    ],
  },
];

/**
 * Icon map for navigation items
 */
export const navIcons: Record<string, React.FC<{ className?: string }>> = {};
