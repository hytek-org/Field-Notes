import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  Check,
  Globe2,
  Languages,
  PenLine,
  Rocket,
  Server,
} from "lucide-react";
import { MarketingPageHeader } from "@/components/marketing/page-header";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/how-it-works",
  title: "How it works",
  description:
    "See how Field Notes moves from local setup and editorial authoring to bilingual publishing and swappable infrastructure in Next.js.",
});

const UNSPLASH_IMAGES = {
  studioDesk:
    "/marketing/pen-write.jpg",
  nextjsNoteFeatured:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  readingRoom:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
} as const;

const steps = [
  {
    number: "01",
    eyebrow: "Make it yours",
    title: "Start with the Next.js app shell.",
    summary:
      "Clone the starter and shape it around your publication. Set your name, navigation, and visual identity without rebuilding the application.",
    detail:
      "Your App Router structure, theme system, and publication surfaces are already in place.",
    icon: Blocks,
    visual: "brand",
  },
  {
    number: "02",
    eyebrow: "Bring your stack",
    title: "Connect your storage and auth.",
    summary:
      "Connect authentication, your posts repository, and media storage through dedicated integration boundaries.",
    detail:
      "Keep your reader and studio experience while adapting the infrastructure underneath.",
    icon: Server,
    visual: "integrations",
  },
  {
    number: "03",
    eyebrow: "Create with focus",
    title: "Draft inside Editorial Studio.",
    summary:
      "Write with Tiptap 3, using rich formatting, slash commands, tables, task lists, and syntax-highlighted code blocks.",
    detail:
      "Autosave, conflict checks, and article previews support the editorial workflow.",
    icon: PenLine,
    visual: "editor",
  },
  {
    number: "04",
    eyebrow: "Two language editions",
    title: "Publish independent EN and HI editions.",
    summary:
      "Maintain separate English and Hindi content trees, each with its own title, excerpt, and editorial document.",
    detail:
      "Every edition is intentionally authored. No automatic machine translation is imposed.",
    icon: Languages,
    visual: "languages",
  },
  {
    number: "05",
    eyebrow: "Share your work",
    title: "Ship a calm reading experience.",
    summary:
      "Publish a reader-first archive with structured sections, featured articles, search, and tags.",
    detail:
      "Deploy the application as a standard Next.js App Router project.",
    icon: Rocket,
    visual: "publishing",
  },
] as const;

function StageHeader({
  label,
  icon: Icon,
}: {
  label: string;
  icon?: typeof Braces;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-mono text-[11px] text-muted-foreground">
        {label}
      </span>
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-[10px] text-muted-foreground">
          Illustrative preview
        </span>
        {Icon && <Icon className="h-4 w-4 text-primary" />}
      </div>
    </div>
  );
}

function StepVisual({ type }: { type: (typeof steps)[number]["visual"] }) {
  if (type === "brand") {
    return (
      <div className="space-y-5">
        <StageHeader label="src/config/site.ts" icon={Braces} />
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-md">
          <div className="p-6 font-mono text-xs leading-7 sm:p-8 sm:text-sm">
            <p className="text-muted-foreground">
              {"// Your publication identity"}
            </p>
            <p>
              <span className="text-primary">export const</span> siteConfig ={" "}
              {"{"}
            </p>
            <p className="pl-5">
              name: <span className="text-primary">&quot;Field Notes&quot;</span>,
            </p>
            <p className="pl-5">
              description:{" "}
              <span className="text-primary">&quot;A publication.&quot;</span>,
            </p>
            <p className="pl-5">
              language: <span className="text-primary">&quot;en&quot;</span>,
            </p>
            <p>{"}"}</p>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border/70 bg-background/70 px-6 py-4 sm:px-8">
            {["Identity", "Navigation", "Theme tokens"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "integrations") {
    return (
      <div className="space-y-5">
        <StageHeader label="YOUR APPLICATION" />
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-md">
          <div className="flex items-center justify-between gap-4 border-b border-border/70 bg-primary/8 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Blocks className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Field Notes
                </p>
                <p className="text-xs text-muted-foreground">
                  Reader + Editorial Studio
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
              Contracts
            </span>
          </div>
          <div className="grid divide-y divide-border/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { label: "Auth", icon: Check, note: "Session guard" },
              { label: "Repository", icon: Braces, note: "Posts store" },
              { label: "Media", icon: Globe2, note: "Asset URLs" },
            ].map((item) => (
              <div key={item.label} className="px-5 py-7 text-center">
                <item.icon className="mx-auto h-4 w-4 text-primary" />
                <p className="mt-3 text-sm font-medium text-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs leading-6 text-muted-foreground">
          Connect the services that fit your infrastructure.
        </p>
      </div>
    );
  }

  if (type === "editor") {
    return (
      <div className="space-y-5">
        <StageHeader label="Editorial Studio" />
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-md">
          <div className="relative h-44 w-full overflow-hidden border-b border-border/70">
            <Image
              src={UNSPLASH_IMAGES.studioDesk}
              alt="Notebook and fountain pen on an editorial desk"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background/85 via-background/20 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-foreground">
                Notes from the field
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-background/80 px-2.5 py-1 text-[11px] text-primary backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Saved
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 border-b border-border/70 bg-background/60 px-5 py-2.5">
            {["B", "I", "H", "↗", "☷"].map((item) => (
              <span
                key={item}
                className="flex h-7 w-7 items-center justify-center rounded-md text-xs text-muted-foreground"
              >
                {item}
              </span>
            ))}
            <span className="ml-auto font-mono text-[10px] text-muted-foreground">
              Tiptap 3
            </span>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <p className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Why quiet tools hold attention longer.
            </p>
            <p className="text-sm leading-7 text-muted-foreground">
              Draft paragraphs directly on the page, open resizable tables or
              checklists with slash commands, and preview before publishing.
            </p>
            <div className="rounded-xl border border-border/70 bg-background/80 px-4 py-3.5">
              <p className="font-mono text-[10px] text-primary">
                / slash commands
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Insert a heading, table, image embed, or Shiki code block.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "languages") {
    return (
      <div className="space-y-5">
        <StageHeader label="Bilingual trees" />
        <div className="grid divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-md sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">/en</span>
                <span className="text-[10px] text-muted-foreground">
                  English
                </span>
              </div>
              <p className="mt-7 font-display text-lg font-medium leading-snug text-foreground">
                A field guide to slower living
              </p>
              <p className="mt-3 text-xs leading-6 text-muted-foreground">
                Dedicated headings, excerpt, and Tiptap document for English
                readers.
              </p>
            </div>
            <p className="mt-8 text-xs text-muted-foreground">
              Independent English edition
            </p>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">/hi</span>
                <span className="text-[10px] text-muted-foreground">
                  हिन्दी
                </span>
              </div>
              <p className="mt-7 font-display text-lg font-medium leading-snug text-foreground">
                धीमे जीवन की एक मार्गदर्शिका
              </p>
              <p className="mt-3 text-xs leading-6 text-muted-foreground">
                अलग शीर्षक, सारांश और संपादकीय दस्तावेज़—बिना स्वचालित अनुवाद के।
              </p>
            </div>
            <p className="mt-8 text-xs text-muted-foreground">
              स्वतंत्र हिन्दी संस्करण
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <StageHeader label="Reader archive" />
      <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-md">
        <div className="flex items-center justify-between border-b border-border/70 px-6 py-4 sm:px-8">
          <span className="font-display text-lg font-medium text-foreground">
            Field Notes
          </span>
          <span className="text-xs text-muted-foreground">Publication</span>
        </div>
        <div className="grid gap-7 p-6 sm:grid-cols-12 sm:p-8">
          <div className="space-y-3.5 sm:col-span-7">
            <div className="relative aspect-16/10 overflow-hidden rounded-xl border border-border/60">
              <Image
                src={UNSPLASH_IMAGES.nextjsNoteFeatured}
                alt="Mountain valley reflected in calm water"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                unoptimized
                className="object-cover"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
              Featured Note
            </p>
            <p className="font-display text-lg font-medium text-foreground">
           Designing a Maintainable Next.js Architecture
            </p>
          </div>
          <div className="flex flex-col justify-between divide-y divide-border/70 sm:col-span-5">
            <div className="space-y-4 pb-5">
              {[
                { label: "Essays", count: "18" },
                { label: "Field reports", count: "12" },
                { label: "Ideas & observations", count: "09" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-1 justify-between border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="text-sm text-foreground">{item.label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
            <div className="relative h-24 overflow-hidden rounded-xl border border-border/60">
              <Image
                src={UNSPLASH_IMAGES.readingRoom}
                alt="Quiet library shelves in soft natural light"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-border/70 bg-background/70 px-6 py-4 text-xs text-muted-foreground sm:px-8">
          <Globe2 className="h-3.5 w-3.5 text-primary" />
          Responsive reader experience
        </div>
      </div>
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <MarketingPageHeader
        eyebrow="How it works"
        title="A considered path from code to publication."
        description="Start with a working foundation. Connect your own infrastructure, create with focus, and publish in the languages your readers use."
      />

      <main className="mx-auto w-full max-w-7xl px-5 pb-36 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pt-36">
        <div className="mb-28 max-w-2xl sm:mb-36">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            The workflow
          </p>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl">
            Everything has its place.
            <span className="block text-muted-foreground">
              Nothing gets in the way.
            </span>
          </h2>
        </div>

        <ol className="space-y-36 sm:space-y-48 lg:space-y-56">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const reversed = index % 2 === 1;

            return (
              <li
                key={step.number}
                className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24"
              >
                <div className={reversed ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3.5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-card text-primary shadow-2xs">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <span className="h-px w-8 bg-border" />
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {step.eyebrow}
                    </span>
                  </div>

                  <h2 className="mt-7 max-w-xl font-display text-3xl font-medium leading-[1.12] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    {step.title}
                  </h2>

                  <p className="mt-6 max-w-xl text-base leading-8 text-foreground/80">
                    {step.summary}
                  </p>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                    {step.detail}
                  </p>
                </div>

                <div className={reversed ? "lg:order-1" : ""}>
                  <div
                    className="rounded-[1.75rem] border border-border/70 bg-linear-to-b from-muted/55 via-muted/30 to-background p-6 shadow-xs sm:p-9 lg:p-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at top left, color-mix(in oklab, var(--primary) 9%, transparent), transparent 55%)",
                    }}
                  >
                    <StepVisual type={step.visual} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <section
          aria-labelledby="how-cta-heading"
          className="mt-40 border-t border-border pt-20 sm:mt-48 sm:pt-24"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Keep exploring
              </p>
              <h2
                id="how-cta-heading"
                className="mt-5 max-w-2xl font-display text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl"
              >
                Your publication.
                <span className="block text-muted-foreground">
                  Your infrastructure.
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
                Explore the features and integration boundaries to see what is
                included and what you can bring yourself.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/integrations"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Explore integrations
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/features"
                className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Explore features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}