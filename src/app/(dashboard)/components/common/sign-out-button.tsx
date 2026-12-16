"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoaderCircle, LogOut } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onSignOut() {
    setPending(true);

    try {
      const result = await authClient.signOut();

      if (result.error) {
        toast.error(
          result.error.message ?? "Unable to sign out. Please try again.",
        );
        return;
      }

      router.push("/sign-in");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onSignOut}
      disabled={pending}
      aria-label="Sign out"
      title="Sign out"
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] text-ink-muted transition-colors duration-150 ease-out hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-60"
    >
      {pending ? (
        <LoaderCircle className="size-[18px] animate-spin" aria-hidden="true" />
      ) : (
        <LogOut className="size-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
