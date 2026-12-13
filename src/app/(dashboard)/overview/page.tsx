import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { OverviewHeader } from "@/app/(dashboard)/components/overview/overview-header";
import { OverviewMetrics } from "@/app/(dashboard)/components/overview/overview-metrics";
import { RecentActivity } from "@/app/(dashboard)/components/overview/recent-activity";
import { getGreeting } from "@/app/(dashboard)/utils/dashboard";
import { auth } from "@/lib/auth";
import { activity, metrics } from "@/mocks/dashboard";

export const instant = false;

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const name = session.user.name || "there";

  return (
    <>
      <OverviewHeader greeting={getGreeting()} name={name} />
      <OverviewMetrics metrics={metrics} />
      <RecentActivity activity={activity} />
    </>
  );
}
