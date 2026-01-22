/**
 * Icon Components
 *
 * Minimal icon set for navigation and UI elements.
 * Using inline SVGs for zero dependencies and optimal performance.
 */

import { type SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

const defaultProps: Partial<IconProps> = {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  strokeWidth: 1.5,
  stroke: "currentColor",
};

function createIcon(paths: React.ReactNode, displayName: string) {
  const Icon = ({ className, size = 24, ...props }: IconProps) => (
    <svg
      {...defaultProps}
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      {...props}
    >
      {paths}
    </svg>
  );
  Icon.displayName = displayName;
  return Icon;
}

export const HomeIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
  />,
  "HomeIcon"
);

export const GridIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
  />,
  "GridIcon"
);

export const PackageIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
  />,
  "PackageIcon"
);

export const WorkflowIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
  />,
  "WorkflowIcon"
);

export const UserIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
  />,
  "UserIcon"
);

export const MessageIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
  />,
  "MessageIcon"
);

export const MenuIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
  />,
  "MenuIcon"
);

export const CloseIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M6 18 18 6M6 6l12 12"
  />,
  "CloseIcon"
);

export const ChevronLeftIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M15.75 19.5 8.25 12l7.5-7.5"
  />,
  "ChevronLeftIcon"
);

export const ChevronRightIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m8.25 4.5 7.5 7.5-7.5 7.5"
  />,
  "ChevronRightIcon"
);

export const ChevronDownIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m19.5 8.25-7.5 7.5-7.5-7.5"
  />,
  "ChevronDownIcon"
);

export const SunIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  />,
  "SunIcon"
);

export const MoonIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  />,
  "MoonIcon"
);

export const ArrowRightIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
  />,
  "ArrowRightIcon"
);

export const ExternalLinkIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
  />,
  "ExternalLinkIcon"
);

export const SettingsIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
  />,
  "SettingsIcon"
);

export const SidebarLeftIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M3.75 3.75v16.5h16.5V3.75H3.75Zm4.5 0v16.5"
  />,
  "SidebarLeftIcon"
);

export const SidebarRightIcon = createIcon(
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M3.75 3.75v16.5h16.5V3.75H3.75Zm12 0v16.5"
  />,
  "SidebarRightIcon"
);

/**
 * Icon name to component mapping
 */
export const iconMap = {
  home: HomeIcon,
  grid: GridIcon,
  package: PackageIcon,
  workflow: WorkflowIcon,
  user: UserIcon,
  message: MessageIcon,
  menu: MenuIcon,
  close: CloseIcon,
  "chevron-left": ChevronLeftIcon,
  "chevron-right": ChevronRightIcon,
  "chevron-down": ChevronDownIcon,
  sun: SunIcon,
  moon: MoonIcon,
  "arrow-right": ArrowRightIcon,
  "external-link": ExternalLinkIcon,
  settings: SettingsIcon,
  "sidebar-left": SidebarLeftIcon,
  "sidebar-right": SidebarRightIcon,
} as const;

export type IconName = keyof typeof iconMap;

/**
 * Dynamic icon component
 */
export function Icon({
  name,
  ...props
}: { name: IconName } & IconProps) {
  const IconComponent = iconMap[name];
  return <IconComponent {...props} />;
}
