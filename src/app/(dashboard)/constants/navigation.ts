import type { DashboardNavItem } from "@/app/(dashboard)/types/dashboard";
import { BookOpen, CircleUser, Film, Globe, LayoutDashboard, Map } from "lucide-react";

export const navItems: DashboardNavItem[] = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: Map, badge: "6" },
  { href: "/exports", label: "Exports", icon: Film },
  { href: "/community", label: "Community", icon: Globe },
  { href: "/guide", label: "Guide", icon: BookOpen },
  { href: "/account", label: "Account", icon: CircleUser },
];
