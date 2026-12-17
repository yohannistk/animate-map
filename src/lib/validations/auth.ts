import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .pipe(z.email("Enter a valid email address."));

const nameSchema = z
  .string()
  .trim()
  .min(1, "Full name is required.")
  .max(80, "Full name must be 80 characters or fewer.");

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required."),
});

export const signUpSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be 128 characters or fewer."),
});

export const updateAccountDetailsSchema = z.object({
  name: nameSchema,
});

export const updatePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters.")
      .max(128, "New password must be 128 characters or fewer."),
    confirmPassword: z.string().min(1, "Please confirm your new password."),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "New password and confirmation do not match.",
  });

export const deleteAccountSchema = z.object({
  confirm: z
    .string()
    .trim()
    .refine((value: string): boolean => value === "DELETE", {
      message: 'Type "DELETE" to confirm.',
    }),
});

export type SignInFormValues = z.infer<typeof signInSchema>;
export type SignUpFormValues = z.infer<typeof signUpSchema>;
export type UpdateAccountDetailsFormValues = z.infer<
  typeof updateAccountDetailsSchema
>;
export type UpdatePasswordFormValues = z.infer<typeof updatePasswordSchema>;
export type DeleteAccountFormValues = z.infer<typeof deleteAccountSchema>;
