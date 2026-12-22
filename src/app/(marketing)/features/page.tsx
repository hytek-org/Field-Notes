import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MarketingPageHeader } from "@/components/marketing/page-header";
import {
  FeaturesChapterNav,
  type FeatureChapterItem,
} from "@/components/marketing/features-chapter-nav";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/features",
  title: "Features",
  description:
    "Explore the publishing website, Editorial Studio, Tiptap rich-text editor, bilingual authoring, and developer customization features included in Field Notes.",
});

const featureCategories = [
  {
    index: "01",
    id: "publishing",
    title: "Publishing experience",
    kicker: "Reader Surface",
    headline: "A reading room people actually finish.",
    summary:
      "Essays, field notes, and guides stay easy to scan—with search, tags, and a layout that holds up on phones.",
    items: [
      "Editorial homepage with structured sections",
      "Article listing and featured content",
      "Long-form article detail pages",
      "Built-in article search",
      "Categories and tags organization",
      "Responsive layout across mobile, tablet, and desktop",
    ],
  },
  {
    index: "02",
    id: "studio",
    title: "Editorial Studio",
    kicker: "Authoring Workspace",
    headline: "Draft, review, and publish in one place.",
    summary:
      "Built right into your Next.js app so your team can save quietly, catch edits from another tab, and preview before going live.",
    items: [
      "Create and edit articles",
      "Draft and published workflows",
      "Cover image URL management",
      "Article metadata and SEO fields",
      "Background autosave",
      "Optimistic conflict detection",
      "Live article preview before publishing",
    ],
  },
  {
    index: "03",
    id: "editor",
    title: "Rich-text editing",
    kicker: "Tiptap 3 Engine",
    headline: "Tools that stay out of the sentence.",
    summary:
      "Tiptap 3 gives writers quick slash commands, clean tables, checklists, code blocks, and live word counts without clutter.",
    items: [
      "Tiptap rich-text engine",
      "Slash commands menu",
      "Floating bubble and top formatting toolbar",
      "Tables with resizable columns",
      "Interactive task lists",
      "Syntax-highlighted code blocks via Shiki",
      "Image embeds with custom node controls",
      "Heading outline navigation",
      "Live writing statistics (words and characters)",
    ],
  },
  {
    index: "04",
    id: "bilingual",
    title: "Bilingual publishing",
    kicker: "EN + HI Editions",
    headline: "English and Hindi, written on their own terms.",
    summary:
      "Keep separate /en and /hi editions with their own headlines, documents, and search metadata—never flattened by auto-translation.",
    items: [
      "Separate English and Hindi content trees",
      "Independent titles and excerpts",
      "Dedicated Tiptap documents per language",
      "Language-aware /en and /hi routing",
      "Localized metadata and sitemap alternates",
      "Manual authoring—no automatic machine translation",
    ],
  },
  {
    index: "05",
    id: "customization",
    title: "Developer customization",
    kicker: "BYO Infrastructure",
    headline: "Yours to theme, wire, and host.",
    summary:
      "Start with clean tokens and swap in your own auth, database repository, or media storage as your stack grows.",
    items: [
      "Central branding configuration in src/config/site.ts",
      "Shared CSS design tokens in src/app/globals.css",
      "Light and dark theme support via next-themes",
      "Authentication adapter boundary",
      "Swappable posts repository contract",
      "Media integration points for external storage",
      "Flexible Next.js App Router deployment",
    ],
  },
] as const;

type FeatureCategory = (typeof featureCategories)[number];

function ChapterVisual({ id }: { id: FeatureCategory["id"] }) {
  if (id === "publishing") {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
        <p className="text-xs font-medium text-primary">Featured story</p>
        <p className="mt-3 max-w-lg font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
          How small teams keep a technical archive readable for years.
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          Searchable dispatches, topic tags, and calm column widths across
          desktop, tablet, and mobile.
        </p>
        <div className="mt-8 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="rounded-full border border-border bg-background px-3 py-1">
            Essays
          </span>
          <span className="rounded-full border border-border bg-background px-3 py-1">
            Field notes
          </span>
          <span className="rounded-full border border-border bg-background px-3 py-1">
            Search
          </span>
        </div>
      </div>
    );
  }

  if (id === "studio") {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-sm font-medium text-foreground">
              Monsoon field report
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Draft · Ready for preview
            </p>
          </div>
          <span className="rounded-full bg-primary/12 px-3 py-1 text-xs font-medium text-primary">
            Saved automatically
          </span>
        </div>
        <dl className="mt-7 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Publishing flow</dt>
            <dd className="mt-1.5 text-sm text-foreground">
              Edit safely, check conflicts, preview live
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Search &amp; media</dt>
            <dd className="mt-1.5 text-sm text-foreground">
              Cover URL, SEO fields, canonical tags
            </dd>
          </div>
        </dl>
      </div>
    );
  }

  if (id === "editor") {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-xs text-muted-foreground">
          <span>Outline · Tables · Code</span>
          <span>1,420 words</span>
        </div>
        <div className="mt-7 space-y-5">
          <p className="font-display text-xl font-medium text-foreground">
            1. Gathering notes from the field
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Drop in a checklist for review steps, resize comparison tables
            inline, and keep code examples legible with Shiki.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{`const doc = createEditor({ extensions: [StarterKit, Table] });`}</code>
          </pre>
        </div>
      </div>
    );
  }

  if (id === "bilingual") {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-7">
          <p className="text-xs font-medium text-primary">English · /en</p>
          <p className="mt-4 font-display text-lg font-medium text-foreground">
            Original essay &amp; summary
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Its own draft, headings, and metadata.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-7">
          <p className="text-xs font-medium text-primary">हिन्दी · /hi</p>
          <p className="mt-4 font-display text-lg font-medium text-foreground">
            अलग संस्करण और शीर्षक
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            स्वतंत्र लेखन, बिना मशीन अनुवाद के।
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
      <dl className="divide-y divide-border">
        <div className="flex flex-col gap-1 pb-5 sm:flex-row sm:items-baseline sm:justify-between">
          <dt className="text-sm font-medium text-foreground">
            Brand &amp; tokens
          </dt>
          <dd className="font-mono text-xs text-muted-foreground">
            src/config/site.ts · src/app/globals.css
          </dd>
        </div>
        <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
          <dt className="text-sm font-medium text-foreground">Theme</dt>
          <dd className="text-sm text-muted-foreground">
            Light and dark via next-themes
          </dd>
        </div>
        <div className="flex flex-col gap-1 pt-5 sm:flex-row sm:items-baseline sm:justify-between">
          <dt className="text-sm font-medium text-foreground">Backend</dt>
          <dd className="text-sm text-muted-foreground">
            Auth, posts repository, and media adapters
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function FeaturesPage() {
  const navChapters: FeatureChapterItem[] = featureCategories.map(
    ({ index, id, title, kicker }) => ({
      index,
      id,
      title,
      kicker,
    }),
  );

  return (
    <>
      <MarketingPageHeader
        eyebrow="Features"
        title="Everything you need to publish thoughtfully."
        description="A calm reader site, an in-app studio, independent English and Hindi editions, and clean backend boundaries—ready in Next.js."
      />

      <FeaturesChapterNav chapters={navChapters} />

      <main className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="space-y-28 sm:space-y-36">
          {featureCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-heading`}
              className="scroll-mt-32"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-primary">
                  {category.index} · {category.title}
                </p>
                <h2
                  id={`${category.id}-heading`}
                  className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
                >
                  {category.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {category.summary}
                </p>
              </div>

              <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className="lg:col-span-7">
                  <ChapterVisual id={category.id} />
                </div>

                <ul className="space-y-3.5 lg:col-span-5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <section
          aria-labelledby="features-cta-heading"
          className="mt-28 rounded-2xl border border-border bg-card px-7 py-14 sm:mt-36 sm:px-12 sm:py-16"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-primary">Next step</p>
              <h2
                id="features-cta-heading"
                className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
              >
                See how setup and adapters fit together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Walk through the setup steps or check how auth, storage, and
                content repositories connect.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/how-it-works"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                How it works
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/integrations"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Integrations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}