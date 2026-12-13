import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { overviewCopy } from "@/app/(dashboard)/constants/overview";

export function OverviewHeader({
  greeting,
  name,
}: {
  greeting: string;
  name: string;
}) {
  return (
    <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="flex flex-col gap-1">
        <h1 className="text-balance font-display text-[28px] leading-[34px] font-semibold tracking-[-0.25px] text-ink sm:text-[34px] sm:leading-10">
          {greeting}, {name}
        </h1>
        <p className="text-pretty font-body text-[15px] leading-[22px] text-ink-muted">
          {overviewCopy.description}
        </p>
      </div>
      <Link
        href={overviewCopy.projectsHref}
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-[12px] border border-line bg-card-surface px-4 py-2 font-body text-[13px] leading-[18px] font-medium tracking-[0.1px] text-ink transition-colors duration-150 ease-out hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <span>{overviewCopy.projectsCta}</span>
        <ArrowRight className="size-[18px]" aria-hidden="true" />
      </Link>
    </section>
  );
}
