import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { DashboardShell } from "@/app/(dashboard)/components/common/dashboard-shell";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <DashboardShell
      user={{ name: session.user.name, email: session.user.email }}
    >
      {children}
    </DashboardShell>
  );
}
