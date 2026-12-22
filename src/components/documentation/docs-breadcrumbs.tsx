import Link from "next/link";
import { ChevronRight } from "lucide-react";

type DocsBreadcrumbsProps = {
  category: string;
  title: string;
};

export function DocsBreadcrumbs({ category, title }: DocsBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <li>
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
        </li>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <li>
          <Link href="/documentation" className="hover:text-foreground">
            Documentation
          </Link>
        </li>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <li>{category}</li>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <li className="font-medium text-foreground">{title}</li>
      </ol>
    </nav>
  );
}
