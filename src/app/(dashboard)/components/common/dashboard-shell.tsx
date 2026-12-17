"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { Menu, Plus, X } from "lucide-react";

import { SignOutButton } from "@/app/(dashboard)/components/common/sign-out-button";
import { navItems } from "@/app/(dashboard)/constants/navigation";
import type { DashboardUser } from "@/app/(dashboard)/types/dashboard";
import { getInitials } from "@/app/(dashboard)/utils/dashboard";

export function DashboardShell({
  user,
  children,
}: {
  user: DashboardUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="flex h-dvh overflow-hidden bg-paper font-body text-ink antialiased">
      {open ? (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        aria-label="Workspace navigation"
        className={`${
          open ? "flex" : "hidden"
        } fixed inset-y-0 left-0 z-40 w-64 flex-col justify-between overflow-y-auto overscroll-contain scrollbar-none border-r border-line bg-card-surface p-4 lg:static lg:flex lg:shrink-0`}
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between px-2 pt-1">
            <Link
              href="/overview"
              onClick={() => setOpen(false)}
              className="rounded-sm font-display text-[22px] leading-7 font-semibold tracking-[-0.25px] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
            >
              Animate Map
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation drawer"
              className="inline-flex size-8 items-center justify-center rounded-[8px] text-ink-muted hover:bg-surface hover:text-ink lg:hidden"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <Link
            href="/projects"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-[12px] bg-brand px-4 py-2 text-[15px] leading-5 font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-card-surface active:scale-[0.99]"
          >
            <Plus className="size-5" aria-hidden="true" />
            New project
          </Link>

          <nav aria-label="Primary" className="flex flex-col gap-1">
            <span className="px-2 pb-1 text-[12px] leading-4 font-medium tracking-[0.2px] text-ink-muted">
              Workspace
            </span>
            {navItems.map((item) => {
              const active =
                item.href === "/overview"
                  ? pathname === "/overview"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Fragment key={item.href}>
                  {item.href === "/account" ? (
                    <div
                      className="mx-2 border-t border-line"
                      aria-hidden="true"
                    />
                  ) : null}
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-[12px] px-2 py-2 text-left text-[13px] leading-[18px] font-medium tracking-[0.1px] transition-colors duration-150 ease-out ${
                      active
                        ? "bg-sage/70 text-brand"
                        : "text-ink-muted hover:bg-surface-low hover:text-ink"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge ? (
                      <span className="rounded-full bg-card-surface px-1 py-0.5 text-[12px] leading-4 font-medium tabular-nums text-ink-muted">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                </Fragment>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sage text-[12px] leading-4 font-medium text-brand">
              {getInitials(user.name)}
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] leading-[18px] font-medium text-ink">
                {user.name}
              </span>
              <span className="truncate text-[13px] leading-[18px] text-ink-muted">
                {user.email}
              </span>
            </div>
          </div>
          <SignOutButton />
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-line bg-paper/95 px-6 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation drawer"
            className="inline-flex size-9 items-center justify-center rounded-[12px] border border-line bg-card-surface text-ink"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <span className="font-display text-[22px] leading-7 font-semibold tracking-[-0.25px] text-ink">
            Animate Map
          </span>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain scrollbar-none">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
