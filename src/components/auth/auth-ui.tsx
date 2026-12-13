import Link from "next/link";
import { CircleAlert } from "lucide-react";

export const authLabelClass =
  "font-body text-[13px] leading-[18px] font-medium tracking-[0.1px] text-ink";

export const authInputClass =
  "w-full min-h-12 rounded-[12px] border border-line bg-card-surface px-4 py-2 font-body text-[15px] leading-[22px] text-ink placeholder:text-ink-muted/60 transition-colors duration-150 ease-out focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none aria-invalid:border-danger aria-invalid:ring-danger/20";

export const authButtonClass =
  "inline-flex w-full min-h-12 items-center justify-center rounded-[12px] bg-brand px-6 py-2 font-body text-[15px] leading-5 font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60";

export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 rounded-[16px] border border-line bg-card-surface p-6 sm:p-8">
      <header className="flex items-center">
        <Link
          href="/"
          className="rounded-sm font-display text-[22px] leading-7 font-semibold tracking-[-0.25px] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          Animate Map
        </Link>
      </header>
      <main className="flex flex-col gap-6">{children}</main>
    </div>
  );
}

export function AuthHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="flex flex-col gap-1">
      <h1 className="text-balance font-display text-[28px] leading-[34px] font-semibold tracking-[-0.25px] text-ink sm:text-[34px] sm:leading-10">
        {title}
      </h1>
      <p className="text-pretty font-body text-[15px] leading-[22px] text-ink-muted">
        {description}
      </p>
    </section>
  );
}

export function AuthError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-[12px] border border-danger/30 bg-danger-soft/50 p-4"
    >
      <CircleAlert
        className="mt-0.5 size-5 shrink-0 text-danger"
        aria-hidden="true"
      />
      <p className="flex-1 font-body text-[13px] leading-[18px] text-ink">
        {message}
      </p>
    </div>
  );
}

export function AuthFooter({
  prompt,
  href,
  linkLabel,
}: {
  prompt: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <footer className="flex items-center justify-center gap-1 border-t border-line/60 pt-6 font-body text-[13px] leading-[18px]">
      <span className="text-ink-muted">{prompt}</span>
      <Link
        href={href}
        className="rounded-sm font-medium text-brand underline underline-offset-4 hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {linkLabel}
      </Link>
    </footer>
  );
}
