import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { headers } from "next/headers";

export const instant = false;

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      {session ? (
        <Button asChild size="lg">
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      ) : (
        <div className="flex gap-4">
          <Button variant="outline" asChild size="lg">
            <Link href="/sign-in">Sign in</Link>
          </Button>
          <Button asChild size="lg">
            <Link href="/sign-up">Sign up</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

