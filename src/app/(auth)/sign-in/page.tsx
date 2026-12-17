"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  AuthCard,
  AuthFooter,
  AuthHeading,
  authButtonClass,
  authInputClass,
  authLabelClass,
} from "@/components/auth/auth-ui";
import { FormError } from "@/components/ui/form-error";
import { authClient } from "@/lib/auth-client";
import {
  signInSchema,
  type SignInFormValues,
} from "@/lib/validations/auth";

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const { error } = await authClient.signIn.email({
        email: values.email,
        password: values.password,
      });

      if (error) {
        toast.error(error.message ?? "Unable to sign in. Please try again.");
        return;
      }

      router.push("/overview");
      router.refresh();
    } catch {
      toast.error("Unable to sign in. Please try again.");
    }
  });

  return (
    <AuthCard>
      <AuthHeading
        title="Good to see you"
        description="Pick up where you left off in Animate Map."
      />

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className={authLabelClass}>
            Email address
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="claire@animatemap.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={authInputClass}
            {...register("email")}
          />
          <FormError id="email-error" message={errors.email?.message} />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="password" className={authLabelClass}>
              Password
            </label>
          </div>
          <div className="relative flex items-center">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={errors.password ? true : undefined}
              aria-describedby={
                errors.password ? "password-error" : undefined
              }
              className={`${authInputClass} pr-12`}
              {...register("password")}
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
          <FormError id="password-error" message={errors.password?.message} />
        </div>

        <button
          type="submit"
          className={`${authButtonClass} mt-1`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <AuthFooter
        prompt="New to Animate Map?"
        href="/sign-up"
        linkLabel="Create an account"
      />
    </AuthCard>
  );
}
