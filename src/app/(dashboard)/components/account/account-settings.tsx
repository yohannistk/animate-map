"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Trash2, TriangleAlert, X } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import type { DashboardUser } from "@/app/(dashboard)/types/dashboard";
import { getInitials } from "@/app/(dashboard)/utils/dashboard";
import { authLabelClass } from "@/components/auth/auth-ui";
import { FormError } from "@/components/ui/form-error";
import {
  deleteAccountSchema,
  updateAccountDetailsSchema,
  updatePasswordSchema,
  type DeleteAccountFormValues,
  type UpdateAccountDetailsFormValues,
  type UpdatePasswordFormValues,
} from "@/lib/validations/auth";

const inputBaseClass =
  "w-full min-h-12 rounded-[12px] border border-line bg-card-surface py-2 font-body text-[15px] leading-[22px] text-ink placeholder:text-ink-muted/60 transition-colors duration-150 ease-out focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-60";

const fieldInputClass = `${inputBaseClass} pl-4 pr-4`;

const readOnlyInputClass =
  "w-full min-h-12 cursor-not-allowed rounded-[12px] border border-line bg-surface-low py-2 pl-4 pr-4 font-body text-[15px] leading-[22px] text-ink-muted focus:outline-none";

const primaryButtonClass =
  "inline-flex min-h-12 items-center justify-center rounded-[12px] bg-brand px-6 py-2 font-body text-[15px] leading-5 font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-card-surface active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60";

const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-[12px] border border-line bg-card-surface px-6 py-2 font-body text-[13px] leading-[18px] font-medium tracking-[0.1px] text-ink transition-colors duration-150 ease-out hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-60";

function PasswordField({
  id,
  label,
  placeholder,
  autoComplete,
  helper,
  error,
  ...inputProps
}: React.ComponentProps<"input"> & {
  id: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  helper?: string;
  error?: string;
}) {
  const [visible, setVisible] = useState(false);
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor={id} className={authLabelClass}>
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputBaseClass} pl-4 pr-12`}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1 inline-flex size-10 items-center justify-center rounded-[8px] text-ink-muted transition-colors duration-150 ease-out hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {visible ? (
            <EyeOff className="size-5" aria-hidden="true" />
          ) : (
            <Eye className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
      {helper ? (
        <span
          id={helperId}
          className="font-body text-[13px] leading-[18px] text-ink-muted"
        >
          {helper}
        </span>
      ) : null}
      <FormError id={`${id}-error`} message={error} />
    </div>
  );
}

export function AccountSettings({ user }: { user: DashboardUser }) {
  const router = useRouter();

  const [displayName, setDisplayName] = useState(user.name);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const deleteInputRef = useRef<HTMLInputElement>(null);

  const detailsForm = useForm<UpdateAccountDetailsFormValues>({
    resolver: zodResolver(updateAccountDetailsSchema),
    defaultValues: { name: user.name },
    mode: "onTouched",
  });

  const passwordForm = useForm<UpdatePasswordFormValues>({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const deleteForm = useForm<DeleteAccountFormValues>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { confirm: "" },
    mode: "onTouched",
  });

  const detailsPending = detailsForm.formState.isSubmitting;
  const passwordPending = passwordForm.formState.isSubmitting;
  const deletePending = deleteForm.formState.isSubmitting;
  const deleteConfirm = useWatch({
    control: deleteForm.control,
    name: "confirm",
    defaultValue: "",
  });
  const deleteConfirmed = deleteConfirm.trim() === "DELETE";

  const {
    ref: confirmFieldRef,
    ...confirmFieldProps
  } = deleteForm.register("confirm");

  useEffect(() => {
    if (!deleteOpen) return;

    deleteInputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deletePending) setDeleteOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [deleteOpen, deletePending]);

  useEffect(() => {
    if (!deleteOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [deleteOpen]);

  const onUpdateDetails = detailsForm.handleSubmit(async (values) => {
    try {
      const { error } = await authClient.updateUser({ name: values.name });

      if (error) {
        toast.error(error.message ?? "Unable to update account details.");
        return;
      }

      setDisplayName(values.name);
      detailsForm.reset({ name: values.name });
      toast.success("Your account details have been updated.");
      router.refresh();
    } catch {
      toast.error("Unable to update account details.");
    }
  });

  const onUpdatePassword = passwordForm.handleSubmit(async (values) => {
    try {
      const { error } = await authClient.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });

      if (error) {
        toast.error(error.message ?? "Unable to update password.");
        return;
      }

      passwordForm.reset();
      toast.success("Your password has been updated.");
    } catch {
      toast.error("Unable to update password.");
    }
  });

  function openDeleteModal() {
    deleteForm.reset({ confirm: "" });
    setDeleteOpen(true);
  }

  function closeDeleteModal() {
    if (deletePending) return;
    setDeleteOpen(false);
  }

  const onDeleteAccount = deleteForm.handleSubmit(async () => {
    try {
      const { error } = await authClient.deleteUser();

      if (error) {
        toast.error(error.message ?? "Unable to delete account.");
        return;
      }

      toast.success("Your account has been deleted.");
      router.push("/sign-in");
      router.refresh();
    } catch {
      toast.error("Unable to delete account.");
    }
  });

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <section className="flex flex-col gap-1">
        <h1 className="text-balance font-display text-[28px] leading-[34px] font-semibold tracking-[-0.25px] text-ink sm:text-[34px] sm:leading-10">
          Account settings
        </h1>
        <p className="max-w-prose text-pretty font-body text-[15px] leading-[22px] text-ink-muted">
          Update your profile details, change your password, or delete your
          account.
        </p>
      </section>

      <section
        aria-labelledby="account-details-heading"
        className="flex flex-col gap-4 rounded-[16px] border border-line bg-card-surface p-6"
      >
        <div className="flex flex-col gap-4 border-b border-line/60 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sage font-body text-[15px] leading-5 font-semibold text-brand">
              {getInitials(displayName)}
            </span>
            <div className="flex flex-col">
              <h2
                id="account-details-heading"
                className="font-display text-[22px] leading-7 font-semibold text-ink"
              >
                Account details
              </h2>
              <p className="font-body text-[13px] leading-[18px] text-ink-muted">
                Your name and email appear on shared map templates and exports.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={onUpdateDetails}
          noValidate
          className="flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex w-full flex-col gap-1">
              <label htmlFor="account-name" className={authLabelClass}>
                Full name
              </label>
              <input
                id="account-name"
                type="text"
                autoComplete="name"
                aria-invalid={
                  detailsForm.formState.errors.name ? true : undefined
                }
                aria-describedby={
                  detailsForm.formState.errors.name
                    ? "account-name-error"
                    : undefined
                }
                className={fieldInputClass}
                {...detailsForm.register("name")}
              />
              <FormError
                id="account-name-error"
                message={detailsForm.formState.errors.name?.message}
              />
            </div>

            <div className="flex w-full flex-col gap-1">
              <label htmlFor="account-email" className={authLabelClass}>
                Email address
              </label>
              <input
                id="account-email"
                name="email"
                type="email"
                value={user.email}
                readOnly
                inputMode="email"
                autoComplete="email"
                title="Email address cannot be changed here"
                className={readOnlyInputClass}
              />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={detailsPending}
              className={primaryButtonClass}
            >
              {detailsPending ? "Saving…" : "Save details"}
            </button>
          </div>
        </form>
      </section>

      <section
        aria-labelledby="password-heading"
        className="flex flex-col gap-4 rounded-[16px] border border-line bg-card-surface p-6"
      >
        <div className="flex flex-col gap-1 border-b border-line/60 pb-4">
          <h2
            id="password-heading"
            className="font-display text-[22px] leading-7 font-semibold text-ink"
          >
            Update password
          </h2>
          <p className="font-body text-[13px] leading-[18px] text-ink-muted">
            Choose a strong password with at least 8 characters to keep your
            workspace secure.
          </p>
        </div>

        <form
          onSubmit={onUpdatePassword}
          noValidate
          className="flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PasswordField
              id="current-password"
              label="Current password"
              placeholder="Enter current password"
              autoComplete="current-password"
              error={passwordForm.formState.errors.currentPassword?.message}
              {...passwordForm.register("currentPassword")}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PasswordField
              id="new-password"
              label="New password"
              placeholder="Create new password"
              autoComplete="new-password"
              helper="At least 8 characters."
              error={passwordForm.formState.errors.newPassword?.message}
              {...passwordForm.register("newPassword")}
            />
            <PasswordField
              id="confirm-password"
              label="Confirm new password"
              placeholder="Re-enter new password"
              autoComplete="new-password"
              error={passwordForm.formState.errors.confirmPassword?.message}
              {...passwordForm.register("confirmPassword")}
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={passwordPending}
              className={primaryButtonClass}
            >
              {passwordPending ? "Updating…" : "Update password"}
            </button>
          </div>
        </form>
      </section>

      <section
        aria-labelledby="danger-zone-heading"
        className="flex flex-col gap-4 rounded-[16px] border border-danger/40 bg-card-surface p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <TriangleAlert
                className="size-5 shrink-0 text-danger"
                aria-hidden="true"
              />
              <h2
                id="danger-zone-heading"
                className="font-display text-[22px] leading-7 font-semibold text-danger"
              >
                Danger zone
              </h2>
            </div>
            <p className="max-w-prose text-pretty font-body text-[13px] leading-[18px] text-ink-muted">
              Permanently delete your Animate Map account, all your map
              projects, and rendered exports. This action cannot be undone.
            </p>
          </div>
          <button
            type="button"
            onClick={openDeleteModal}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1 rounded-[12px] border border-danger bg-danger-soft px-6 py-2 font-body text-[15px] leading-5 font-semibold text-danger transition-colors duration-150 ease-out hover:bg-danger hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger focus-visible:ring-offset-2 focus-visible:ring-offset-card-surface active:scale-[0.99]"
          >
            <Trash2 className="size-5" aria-hidden="true" />
            Delete account
          </button>
        </div>
      </section>

      {deleteOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget && !deletePending) {
              closeDeleteModal();
            }
          }}
        >
          <div className="flex w-full max-w-md flex-col gap-6 rounded-[16px] border border-line bg-card-surface p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="delete-modal-title"
                  className="font-display text-[22px] leading-7 font-semibold text-danger"
                >
                  Delete account
                </h2>
                <p className="text-pretty font-body text-[13px] leading-[18px] text-ink-muted">
                  All projects, waypoint tracks, and exported videos will be
                  permanently removed.
                </p>
              </div>
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={deletePending}
                aria-label="Close delete confirmation"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-[8px] text-ink-muted transition-colors duration-150 ease-out hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-60"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={onDeleteAccount}
              noValidate
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="delete-confirm" className={authLabelClass}>
                  Type DELETE to confirm
                </label>
                <input
                  {...confirmFieldProps}
                  ref={(element) => {
                    confirmFieldRef(element);
                    deleteInputRef.current = element;
                  }}
                  id="delete-confirm"
                  type="text"
                  placeholder="DELETE"
                  autoComplete="off"
                  aria-invalid={
                    deleteForm.formState.errors.confirm ? true : undefined
                  }
                  aria-describedby={
                    deleteForm.formState.errors.confirm
                      ? "delete-confirm-error"
                      : undefined
                  }
                  className="w-full min-h-12 rounded-[12px] border border-line bg-card-surface py-2 pl-4 pr-4 font-mono text-[13px] leading-[18px] text-ink placeholder:text-ink-muted/60 transition-colors duration-150 ease-out focus:border-danger focus:ring-2 focus:ring-danger/20 focus:outline-none aria-invalid:border-danger aria-invalid:ring-danger/20"
                />
                <FormError
                  id="delete-confirm-error"
                  message={deleteForm.formState.errors.confirm?.message}
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={closeDeleteModal}
                  disabled={deletePending}
                  className={secondaryButtonClass}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!deleteConfirmed || deletePending}
                  className="inline-flex min-h-11 items-center justify-center rounded-[12px] bg-danger px-6 py-2 font-body text-[15px] leading-5 font-semibold text-white transition-colors duration-150 ease-out hover:bg-danger/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger focus-visible:ring-offset-2 focus-visible:ring-offset-card-surface disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deletePending ? "Deleting…" : "Permanently delete"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
