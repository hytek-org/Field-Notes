import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { MarketingPageHeader } from "@/components/marketing/page-header";
import { marketingMedia } from "@/lib/marketing-media";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/showcase",
  title: "Showcase",
  description:
    "Explore the Field Notes publishing website, article reading experience, Editorial Studio, Tiptap editor, and bilingual authoring workflows.",
});

const galleryItems = [
  {
    index: "01",
    title: "Publishing website",
    label: "Public Route · /en",
    href: "/en",
    description:
      "Editorial homepage with featured content, recent articles, and generous typographic spacing.",
    image: marketingMedia.publicSite,
  },
  {
    index: "02",
    title: "Article reading experience",
    label: "Public Route · /en/blog",
    href: "/en/blog",
    description:
      "Distraction-free article reading view with syntax-highlighted code blocks and clean typography.",
    image: marketingMedia.articlePage,
  },
  {
    index: "03",
    title: "Editorial Studio",
    label: "Authoring · /en/studio",
    href: "/en/studio",
    description:
      "Create, draft, publish, and manage cover images and metadata from an integrated Studio.",
    image: marketingMedia.editorialStudio,
  },
  {
    index: "04",
    title: "Rich-text editor",
    label: "Tiptap 3",
    href: "/features#editor",
    description:
      "Slash commands, formatting toolbar, tables, task lists, outline navigation, and writing stats.",
    image: marketingMedia.tiptapEditor,
  },
  {
    index: "05",
    title: "English authoring",
    label: "Locale · en",
    href: "/en",
    description:
      "Dedicated English title, excerpt, and Tiptap document editor for the primary edition.",
    image: marketingMedia.enAuthoring,
  },
  {
    index: "06",
    title: "Hindi authoring",
    label: "Locale · hi",
    href: "/hi",
    description:
      "Independent Hindi authoring with Devanagari typography powered by Noto Sans Devanagari.",
    image: marketingMedia.hiAuthoring,
  },
  {
    index: "07",
    title: "Responsive interface",
    label: "Mobile · Tablet · Desktop",
    href: "/en",
    description:
      "Adaptive layouts across viewports for both readers and editors managing drafts.",
    image: marketingMedia.architecture,
  },
  {
    index: "08",
    title: "Light and dark themes",
    label: "Theme Tokens",
    href: "/customization",
    description:
      "Semantic CSS design tokens in globals.css supporting light, dark, and system preferences.",
    image: marketingMedia.themes,
  },
] as const;

export default function ShowcasePage() {
  const leadPlate = galleryItems[0];
  const featurePair = galleryItems.slice(1, 3);
  const contactSheets = galleryItems.slice(3);

  return (
    <>
      <MarketingPageHeader
        eyebrow="Showcase"
        title="A closer look at Field Notes."
        description="Illustrative gallery of the core views inside the Field Notes starter. Current visuals use placeholder Unsplash photography and can be replaced with live screenshots."
      />

      <main className="mx-auto w-full max-w-7xl px-5 pb-36 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pt-36">
        {/* Subtle chapter index strip */}
        <nav
          aria-label="Gallery sections"
          className="mb-20 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card/70 px-5 py-3.5 text-xs shadow-2xs sm:mb-28"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {galleryItems.map((item) => (
              <a
                key={item.index}
                href={`#plate-${item.index}`}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </a>
            ))}
          </div>
          <span className="font-mono text-[11px] text-primary">
            EN &amp; HI views
          </span>
        </nav>

        <div className="space-y-32 sm:space-y-44 lg:space-y-52">
          {/* Lead editorial stage */}
          <section
            id={`plate-${leadPlate.index}`}
            aria-labelledby="showcase-lead-heading"
            className="scroll-mt-28"
          >
            <div
              className="rounded-[2rem] border border-border/70 bg-linear-to-b from-muted/55 via-muted/25 to-background p-6 shadow-xs sm:p-9 lg:p-11"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top left, color-mix(in oklab, var(--primary) 9%, transparent), transparent 55%)",
              }}
            >
              <Link href={leadPlate.href} className="group block">
                <div className="flex flex-col gap-3 pb-7 sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{leadPlate.label}</span>
                    </div>
                    <h2
                      id="showcase-lead-heading"
                      className="font-display text-3xl font-medium tracking-[-0.035em] text-foreground transition-colors group-hover:text-primary sm:text-4xl lg:text-5xl"
                    >
                      {leadPlate.title}
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                    Open route
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div className="relative aspect-21/10 w-full overflow-hidden rounded-2xl border border-border/70 bg-card shadow-md">
                  <Image
                    src={leadPlate.image.src}
                    alt={leadPlate.image.alt}
                    fill
                    preload
                    sizes="100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </div>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  {leadPlate.description}
                </p>
              </Link>
            </div>
          </section>

          {/* Paired reader & studio views */}
          <section
            aria-label="Reader and studio highlights"
            className="grid gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {featurePair.map((item, idx) => (
              <Link
                key={item.index}
                id={`plate-${item.index}`}
                href={item.href}
                className={`group flex scroll-mt-28 flex-col rounded-[1.75rem] border border-border/70 bg-card/80 p-6 shadow-xs transition-colors hover:border-border sm:p-8 ${
                  idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <div className="flex items-center justify-between gap-3 pb-5">
                  <span className="font-mono text-xs text-primary">
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>

                <div
                  className={`relative w-full overflow-hidden rounded-2xl border border-border/70 bg-muted ${
                    idx === 0 ? "aspect-16/10" : "aspect-4/3 lg:aspect-6/5"
                  }`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes={
                      idx === 0
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 1024px) 100vw, 42vw"
                    }
                    className="object-cover  transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <h2 className="mt-6 font-display text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </Link>
            ))}
          </section>

          {/* Editorial contact sheet */}
          <section aria-labelledby="contact-sheet-heading">
            <div className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Contact Sheet</span>
                </div>
                <h2
                  id="contact-sheet-heading"
                  className="font-display text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-4xl"
                >
                  Editor, locales, and theme surfaces.
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Illustrative previews across authoring and theming
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {contactSheets.map((item, idx) => (
                <Link
                  key={item.index}
                  id={`plate-${item.index}`}
                  href={item.href}
                  className={`group flex scroll-mt-28 flex-col rounded-[1.5rem] border border-border/70 bg-card/80 p-5 shadow-xs transition-colors hover:border-border sm:p-6 ${
                    idx === 3 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 pb-4 font-mono text-[11px] text-muted-foreground">
                    <span className="text-primary">{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </div>

                  <div
                    className={`relative w-full overflow-hidden rounded-xl border border-border/70 bg-muted ${
                      idx === 3 ? " aspect-video sm:aspect-21/10" : "aspect-square"
                    }`}
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes={
                        idx === 3
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 1024px) 100vw, 33vw"
                      }
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Closing handoff */}
        <section
          aria-labelledby="showcase-cta-heading"
          className="mt-36 rounded-[2rem] border border-border/70 bg-linear-to-br from-card via-muted/40 to-card px-7 py-16 shadow-xs sm:mt-48 sm:px-12 sm:py-20 lg:px-16"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Live inspection
              </p>
              <h2
                id="showcase-cta-heading"
                className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-foreground sm:text-5xl"
              >
                Move from gallery{" "}
                <span className="text-muted-foreground">
                  to the live studio.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-muted-foreground">
                Inspect the full capability breakdown or jump directly into the
                English and Hindi reading routes.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/en/studio"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Open Studio
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/features"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border/70 bg-background/80 px-6 text-sm font-medium text-foreground transition-colors hover:bg-background"
              >
                All features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}