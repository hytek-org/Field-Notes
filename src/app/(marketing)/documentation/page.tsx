import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Database,
  Globe,
  Palette,
  Rocket,
} from "lucide-react";
import { getDocsNavigation } from "@/lib/documentation/docs-navigation";
import { getAllDocsSearchIndex } from "@/lib/documentation/docs-loader";
import { DocsSearch } from "@/components/documentation/docs-search";
import { DocsSidebar } from "@/components/documentation/docs-sidebar";
import { getMarketingMetadata } from "@/lib/marketing-seo";
import type { DocCategory } from "@/lib/documentation/docs-config";

export const metadata = getMarketingMetadata({
  path: "/documentation",
  title: "Documentation",
  description:
    "Explore installation, customization, authentication, storage, localization, and deployment guides for Field Notes.",
});

const categoryIcons: Record<DocCategory, typeof BookOpen> = {
  "Getting Started": BookOpen,
  Customization: Palette,
  Integrations: Database,
  Publishing: Globe,
  Deployment: Rocket,
};

export default async function DocumentationHomePage() {
  const navGroups = getDocsNavigation();
  const searchEntries = await getAllDocsSearchIndex();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <DocsSidebar groups={navGroups} />

        <div className="min-w-0">
          <div className="border-b border-border pb-10">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Documentation
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              Everything you need to build with Field Notes.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Explore installation, customization, authentication, storage,
              localization and deployment guides rendered directly from the
              repository Markdown files.
            </p>
            <div className="mt-6">
              <DocsSearch entries={searchEntries} />
            </div>
          </div>

          <div className="mt-10 space-y-12">
            {navGroups.map((group) => {
              const Icon = categoryIcons[group.title] ?? BookOpen;
              return (
                <section key={group.title}>
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-primary" />
                    <h2 className="font-display text-xl font-medium tracking-tight text-foreground">
                      {group.title}
                    </h2>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {group.items.map((doc) => (
                      <Link
                        key={doc.slug}
                        href={`/documentation/${doc.slug}`}
                        className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-medium text-foreground">
                            {doc.title}
                          </h3>
                          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                        </div>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {doc.description}
                        </p>
                        <p className="mt-3 font-mono text-[11px] text-primary">
                          {doc.filePath}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
