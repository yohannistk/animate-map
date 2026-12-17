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
  signUpSchema,
  type SignUpFormValues,
} from "@/lib/validations/auth";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const { error } = await authClient.signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
      });

      if (error) {
        toast.error(error.message ?? "Unable to create your account.");
        return;
      }

      router.push("/overview");
      router.refresh();
    } catch {
      toast.error("Unable to create your account. Please try again.");
    }
  });

  return (
    <AuthCard>
      <AuthHeading
        title="Create your account"
        description="Sign up for Animate Map with your email and a password."
      />

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className={authLabelClass}>
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Claire Donovan"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={authInputClass}
            {...register("name")}
          />
          <FormError id="name-error" message={errors.name?.message} />
        </div>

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
          <label htmlFor="password" className={authLabelClass}>
            Password
          </label>
          <div className="relative flex items-center">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              aria-describedby={
                errors.password
                  ? "password-hint password-error"
                  : "password-hint"
              }
              aria-invalid={errors.password ? true : undefined}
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
          <p
            id="password-hint"
            className="font-body text-[13px] leading-[18px] text-ink-muted"
          >
            At least 8 characters.
          </p>
          <FormError id="password-error" message={errors.password?.message} />
        </div>

        <button
          type="submit"
          className={`${authButtonClass} mt-1`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating account…" : "Create account"}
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
