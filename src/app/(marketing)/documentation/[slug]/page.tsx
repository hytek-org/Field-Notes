import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DOCS_INVENTORY, getDocBySlug } from "@/lib/documentation/docs-config";
import {
  getAllDocsSearchIndex,
  loadDocBySlug,
} from "@/lib/documentation/docs-loader";
import {
  getDocPagination,
  getDocsNavigation,
} from "@/lib/documentation/docs-navigation";
import { getMarketingMetadata } from "@/lib/marketing-seo";
import { DocsBreadcrumbs } from "@/components/documentation/docs-breadcrumbs";
import { DocsContent } from "@/components/documentation/docs-content";
import { DocsPagination } from "@/components/documentation/docs-pagination";
import { DocsSearch } from "@/components/documentation/docs-search";
import { DocsSidebar } from "@/components/documentation/docs-sidebar";
import { DocsTableOfContents } from "@/components/documentation/docs-toc";

type DocPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return DOCS_INVENTORY.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) {
    return {
      title: "Documentation Not Found",
    };
  }
  return getMarketingMetadata({
    path: `/documentation/${doc.slug}`,
    title: `${doc.title} — Documentation`,
    description: doc.description,
  });
}

async function DocumentationArticleContent({ params }: DocPageProps) {
  const { slug } = await params;
  const loaded = await loadDocBySlug(slug);

  if (!loaded) {
    notFound();
  }

  const navGroups = getDocsNavigation();
  const searchEntries = await getAllDocsSearchIndex();
  const pagination = getDocPagination(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
        <DocsBreadcrumbs
          category={loaded.meta.category}
          title={loaded.meta.title}
        />
        <DocsSearch entries={searchEntries} />
      </div>

      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_220px]">
        <DocsSidebar groups={navGroups} activeSlug={slug} />

        <div className="min-w-0">
          <div className="mb-4">
            <span className="font-mono text-xs text-muted-foreground">
              Source: {loaded.meta.filePath}
            </span>
          </div>
          <DocsContent blocks={loaded.parsed.blocks} />
          <DocsPagination
            previous={pagination.previous}
            next={pagination.next}
          />
        </div>

        <DocsTableOfContents items={loaded.parsed.toc} />
      </div>
    </div>
  );
}

export default function DocumentationArticlePage({ params }: DocPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-6 w-48 animate-pulse rounded bg-muted" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div className="hidden h-64 animate-pulse rounded-xl bg-muted lg:block" />
            <div className="space-y-4">
              <div className="h-10 w-2/3 animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
            </div>
          </div>
        </div>
      }
    >
      <DocumentationArticleContent params={params} />
    </Suspense>
  );
}
