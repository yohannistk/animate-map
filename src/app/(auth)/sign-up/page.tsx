"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import {
  AuthCard,
  AuthError,
  AuthFooter,
  AuthHeading,
  authButtonClass,
  authInputClass,
  authLabelClass,
} from "@/components/auth/auth-ui";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    try {
      const formData = new FormData(event.currentTarget);
      const { error } = await authClient.signUp.email({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      });

      if (error) {
        setError(error.message ?? "Unable to create your account.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Unable to create your account. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthCard>
      <AuthHeading
        title="Create your account"
        description="Sign up for Animate Map with your email and a password."
      />

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className={authLabelClass}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Claire Donovan"
            required
            className={authInputClass}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className={authLabelClass}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="claire@animatemap.com"
            required
            className={authInputClass}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className={authLabelClass}>
            Password
          </label>
          <div className="relative flex items-center">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              aria-describedby="password-hint"
              minLength={8}
              required
              className={`${authInputClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-1 inline-flex size-10 items-center justify-center rounded-[8px] text-ink-muted transition-colors duration-150 ease-out hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {showPassword ? (
                <EyeOff className="size-5" aria-hidden="true" />
              ) : (
                <Eye className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
          <p
            id="password-hint"
            className="font-body text-[13px] leading-[18px] text-ink-muted"
          >
            At least 8 characters.
          </p>
        </div>

        {error ? <AuthError message={error} /> : null}

        <button
          type="submit"
          className={`${authButtonClass} mt-1`}
          disabled={pending}
        >
          {pending ? "Creating account…" : "Create account"}
        </button>
      </form>

      <AuthFooter
        prompt="Already have an account?"
        href="/sign-in"
        linkLabel="Sign in"
      />
    </AuthCard>
  );
}
