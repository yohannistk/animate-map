import type { DashboardPlaceholderPage } from "@/app/(dashboard)/types/dashboard";

export const placeholderPages = {
  projects: {
    title: "Projects",
    description:
      "Manage your animated routes, camera flyovers, and render-ready sequences.",
  },
  exports: {
    title: "Exports",
    description:
      "Download your rendered map animations in MP4, WebM, or transparent overlay formats.",
  },
  community: {
    title: "Community",
    description:
      "Explore routes and camera presets shared by Animate Map creators.",
  },
  guide: {
    title: "Guide",
    description:
      "Everything you need to turn GPX tracks or custom pins into smooth map animations.",
  },
} satisfies Record<string, DashboardPlaceholderPage>;
