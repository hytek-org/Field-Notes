"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { DocsNavGroup } from "@/lib/documentation/docs-navigation";
import { cn } from "@/lib/utils";

type DocsSidebarProps = {
  groups: DocsNavGroup[];
  activeSlug?: string;
};

export function DocsSidebar({ groups, activeSlug }: DocsSidebarProps) {
  const [open, setOpen] = React.useState(false);

  const navContent = (
    <nav aria-label="Documentation Navigation" className="space-y-6">
      <div>
        <Link
          href="/documentation"
          onClick={() => setOpen(false)}
          className={cn(
            "block rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
            !activeSlug
              ? "bg-primary/10 text-primary"
              : "text-foreground hover:bg-muted",
          )}
        >
          Overview
        </Link>
      </div>
      {groups.map((group) => (
        <div key={group.title}>
          <p className="px-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {group.title}
          </p>
          <ul className="mt-2 space-y-1">
            {group.items.map((item) => {
              const active = item.slug === activeSlug;
              return (
                <li key={item.slug}>
                  <Link
                    href={`/documentation/${item.slug}`}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                      active
                        ? "bg-primary/10 font-medium text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Docs Menu
        </button>
        {open ? (
          <div className="mt-3 rounded-xl border border-border bg-card p-4">
            {navContent}
          </div>
        ) : null}
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-4">
          {navContent}
        </div>
      </aside>
    </>
  );
}
