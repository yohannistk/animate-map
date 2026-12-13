import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

import type { DashboardPlaceholderPage } from "@/app/(dashboard)/types/dashboard";

export function NotImplemented({
  title,
  description,
}: DashboardPlaceholderPage) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-[16px] border border-line bg-card-surface text-brand">
        <Construction className="size-6" aria-hidden="true" />
      </span>
      <span className="rounded-full bg-sage/70 px-3 py-1 text-[12px] leading-4 font-medium text-brand">
        Not implemented
      </span>
      <h1 className="font-display text-[28px] leading-[34px] font-semibold tracking-[-0.25px] text-ink">
        {title}
      </h1>
      <p className="max-w-sm text-pretty font-body text-[15px] leading-[22px] text-ink-muted">
        {description}
      </p>
      <Link
        href="/overview"
        className="mt-2 inline-flex min-h-10 items-center gap-1.5 rounded-[12px] border border-line bg-card-surface px-4 py-2 font-body text-[13px] leading-[18px] font-medium text-ink hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to overview
      </Link>
    </div>
  );
}
