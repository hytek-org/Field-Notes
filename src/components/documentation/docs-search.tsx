"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, FileText } from "lucide-react";
import type { DocSearchEntry } from "@/lib/documentation/docs-loader";

export function DocsSearch({ entries }: { entries: DocSearchEntry[] }) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  React.useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 6).map((entry) => ({ entry, heading: null as { id: string; text: string } | null }));

    return entries
      .map((entry) => {
        const titleMatch = entry.title.toLowerCase().includes(q);
        const descMatch = entry.description.toLowerCase().includes(q);
        const headingMatch = entry.headings.find((h) =>
          h.text.toLowerCase().includes(q),
        );
        const bodyMatch = entry.excerpt.toLowerCase().includes(q);
        if (!titleMatch && !descMatch && !headingMatch && !bodyMatch) {
          return null;
        }
        return { entry, heading: headingMatch ?? null };
      })
      .filter(
        (
          item,
        ): item is {
          entry: DocSearchEntry;
          heading: { id: string; text: string } | null;
        } => Boolean(item),
      );
  }, [entries, query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-full items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground sm:max-w-xs"
      >
        <span className="inline-flex items-center gap-2">
          <Search className="h-4 w-4" />
          Search documentation...
        </span>
        <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
          Ctrl K
        </kbd>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
          className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search titles, headings, and guides..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                  No documentation matches “{query}”.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map(({ entry, heading }) => {
                    const href = heading
                      ? `/documentation/${entry.slug}#${heading.id}`
                      : `/documentation/${entry.slug}`;
                    return (
                      <li key={`${entry.slug}-${heading?.id ?? "root"}`}>
                        <Link
                          href={href}
                          onClick={() => {
                            setOpen(false);
                            setQuery("");
                          }}
                          className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                        >
                          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground">
                              {entry.title}
                              {heading ? (
                                <span className="font-normal text-muted-foreground">
                                  {" "}
                                  / {heading.text}
                                </span>
                              ) : null}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                              {entry.description}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
