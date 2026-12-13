import type { LucideIcon } from "lucide-react";

export type DashboardUser = {
  name: string;
  email: string;
};

export type DashboardNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
};

export type DashboardMetric = {
  label: string;
  value: string;
  caption: string;
  icon: LucideIcon;
};

export type DashboardActivity = {
  title: string;
  meta: string;
  icon: LucideIcon;
  muted: boolean;
  badge: string | null;
};

export type DashboardPlaceholderPage = {
  title: string;
  description: string;
};
