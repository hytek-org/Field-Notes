import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { DocDefinition } from "@/lib/documentation/docs-config";

type DocsPaginationProps = {
  previous: DocDefinition | null;
  next: DocDefinition | null;
};

export function DocsPagination({ previous, next }: DocsPaginationProps) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Documentation pagination"
      className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={`/documentation/${previous.slug}`}
          className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <p className="mt-1 font-display text-base font-medium text-foreground">
            {previous.title}
          </p>
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
            {previous.description}
          </p>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/documentation/${next.slug}`}
          className="group rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-foreground/30"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            Next
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <p className="mt-1 font-display text-base font-medium text-foreground">
            {next.title}
          </p>
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
            {next.description}
          </p>
        </Link>
      ) : null}
    </nav>
  );
}
