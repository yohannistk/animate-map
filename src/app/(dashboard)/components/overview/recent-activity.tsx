import Link from "next/link";

import { overviewCopy } from "@/app/(dashboard)/constants/overview";
import type { DashboardActivity } from "@/app/(dashboard)/types/dashboard";

export function RecentActivity({
  activity,
}: {
  activity: DashboardActivity[];
}) {
  return (
    <section className="flex flex-col gap-4 rounded-[16px] border border-line bg-card-surface p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-[22px] leading-7 font-semibold text-ink">
          {overviewCopy.activityTitle}
        </h2>
        <Link
          href={overviewCopy.exportsHref}
          className="rounded-sm text-[13px] leading-[18px] font-medium tracking-[0.1px] text-brand underline underline-offset-4 hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {overviewCopy.exportsCta}
        </Link>
      </div>

      <div className="divide-y divide-line/60">
        {activity.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between gap-4 py-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-[12px] ${
                    item.muted
                      ? "bg-surface text-ink-muted"
                      : "bg-sage/70 text-brand"
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[16px] leading-[22px] font-semibold text-ink">
                    {item.title}
                  </span>
                  <span className="text-[13px] leading-[18px] text-ink-muted">
                    {item.meta}
                  </span>
                </div>
              </div>
              {item.badge ? (
                <span className="shrink-0 rounded-full bg-sage/70 px-2 py-1 text-[12px] leading-4 font-medium text-brand">
                  {item.badge}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
