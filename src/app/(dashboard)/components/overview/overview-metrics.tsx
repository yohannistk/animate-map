import type { DashboardMetric } from "@/app/(dashboard)/types/dashboard";

export function OverviewMetrics({ metrics }: { metrics: DashboardMetric[] }) {
  return (
    <section
      aria-label="Account summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <div
            key={metric.label}
            className="flex flex-col gap-1 rounded-[16px] border border-line bg-card-surface p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] leading-[18px] font-medium tracking-[0.1px] text-ink-muted">
                {metric.label}
              </span>
              <Icon className="size-5 text-brand" aria-hidden="true" />
            </div>
            <span className="font-display text-[34px] leading-10 font-semibold tabular-nums text-ink">
              {metric.value}
            </span>
            <span className="text-[13px] leading-[18px] text-ink-muted">
              {metric.caption}
            </span>
          </div>
        );
      })}
    </section>
  );
}
