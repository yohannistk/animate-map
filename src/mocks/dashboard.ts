import type {
  DashboardActivity,
  DashboardMetric,
} from "@/app/(dashboard)/types/dashboard";
import { Film, Map, Pencil, Route } from "lucide-react";

export const metrics: DashboardMetric[] = [
  {
    label: "Total projects",
    value: "6",
    caption: "Active map sequences",
    icon: Map,
  },
  {
    label: "Exported",
    value: "3",
    caption: "Rendered videos",
    icon: Film,
  },
];

export const activity: DashboardActivity[] = [
  {
    title: "Pacific Crest Trail Flyover",
    meta: "Updated 14 waypoints · 2 hours ago",
    icon: Route,
    muted: false,
    badge: null,
  },
  {
    title: "Tokyo Rail Transit Pulse",
    meta: "Exported 4K MP4 · Yesterday",
    icon: Film,
    muted: false,
    badge: "Exported",
  },
  {
    title: "Lisbon Tram 28 Route",
    meta: "Edited 9 waypoints · Dec 10",
    icon: Pencil,
    muted: true,
    badge: null,
  },
];
