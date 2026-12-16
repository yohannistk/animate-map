import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AccountSettings } from "@/app/(dashboard)/components/account/account-settings";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function DashboardAccountPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <AccountSettings
      user={{ name: session.user.name, email: session.user.email }}
    />
  );
}
