import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Database,
  FileText,
  Globe2,
  Languages,
  Layers3,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { marketingMedia } from "@/lib/marketing-media";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/",
  title: "Field Notes — A Bilingual Editorial Starter for Next.js",
  description:
    "An open-source bilingual editorial starter for Next.js with an integrated Tiptap studio, independent English and Hindi publishing, and an adaptable backend architecture.",
});

const capabilities = [
  {
    number: "01",
    title: "Rich-text editing",
    description:
      "Write with Tiptap, slash commands, formatting tools, tables, task lists, and code blocks.",
    icon: PenTool,
    size: "large",
  },
  {
    number: "02",
    title: "Two languages",
    description:
      "Independent English and Hindi articles, each with its own content and metadata.",
    icon: Languages,
    size: "normal",
  },
  {
    number: "03",
    title: "Publishing workflow",
    description:
      "Drafts, published states, autosave, and editing conflict protection.",
    icon: FileText,
    size: "normal",
  },
  {
    number: "04",
    title: "SEO foundations",
    description:
      "Canonical URLs, Open Graph, language alternates, sitemap, and robots rules.",
    icon: Search,
    size: "normal",
  },
  {
    number: "05",
    title: "Your visual identity",
    description:
      "Shared design tokens, customizable typography, and light and dark themes.",
    icon: Sparkles,
    size: "normal",
  },
  {
    number: "06",
    title: "A complete reader experience",
    description:
      "Homepage, article index, individual articles, and search in one application.",
    icon: BookOpen,
    size: "large",
  },
];

const integrations = [
  {
    number: "01",
    name: "Authentication",
    description: "Connect your preferred authentication provider.",
    examples: "Supabase Auth · Auth.js · Clerk",
    status: "You configure",
    icon: ShieldCheck,
  },
  {
    number: "02",
    name: "Database",
    description: "Implement persistent storage using the repository contract.",
    examples: "PostgreSQL · Supabase · Custom",
    status: "You implement",
    icon: Database,
  },
  {
    number: "03",
    name: "Media storage",
    description: "Connect storage for covers and inline article images.",
    examples: "Image host · Object storage",
    status: "You connect",
    icon: Layers3,
  },
  {
    number: "04",
    name: "Deployment",
    description: "Run the application on infrastructure you control.",
    examples: "Vercel · Self-hosted Next.js",
    status: "Your choice",
    icon: Code2,
  },
];

const workflowSteps = [
  {
    number: "01",
    title: "Write",
    detail: "Start with a story and shape it in the editor.",
    icon: PenTool,
  },
  {
    number: "02",
    title: "Refine",
    detail: "Format, organize, and preview your article.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Publish",
    detail: "Move your article into the published experience.",
    icon: ArrowUpRight,
  },
  {
    number: "04",
    title: "Read",
    detail: "Let your readers experience the finished work.",
    icon: BookOpen,
  },
];

const setupSteps = [
  {
    number: "01",
    title: "Make it yours",
    description:
      "Customize your brand, colors, typography, navigation, and languages.",
  },
  {
    number: "02",
    title: "Connect your stack",
    description:
      "Implement authentication, persistent storage, and media handling.",
  },
  {
    number: "03",
    title: "Start publishing",
    description:
      "Deploy your application and build your own editorial experience.",
  },
];

function PillLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
}) {
  const styles = {
    primary:
      "bg-primary text-white  shadow-sm hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md",
    secondary:
      "border border-border/80 bg-card/90 text-foreground backdrop-blur hover:bg-muted",
    quiet: "text-foreground hover:bg-muted",
  };

  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-2.5 text-xs text-primary">
      <span className="tracking-[-0.01em]">{children}</span>
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  align?: "left" | "center";
}) {
  const isCenter = align === "center";

  return (
    <div
      className={
        isCenter ? "mx-auto max-w-4xl text-center" : "max-w-2xl text-left"
      }
    >
      <Eyebrow>{eyebrow}</Eyebrow>

      <h2 className="mt-4 overflow-visible font-display text-4xl font-medium leading-[1.2] tracking-[-0.02em] sm:text-5xl">
        <span className="box-decoration-clone bg-linear-to-r from-foreground via-foreground to-primary bg-clip-text pb-[0.14em] pr-[0.06em] text-transparent">
          {title}
        </span>
      </h2>

      <p
        className={`mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        {description}
      </p>
    </div>
  );
}

export default function MarketingHomePage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-144 w-6xl -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 25%, var(--ambient-glow), transparent 72%)",
          }}
        />

        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:px-10 lg:pb-28 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/90 px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              An open-source editorial starter for Next.js
              <ArrowUpRight className="h-3 w-3" />
            </div>

            <h1 className="mt-9 font-display text-[clamp(3.3rem,8vw,6.8rem)] font-medium leading-[0.98] tracking-[-0.065em] text-foreground">
              Make something
              <br />
              <span className="text-primary">worth reading.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              Your publication and your writing studio, together in one
              beautifully connected application. Built for independent
              publishing in English and Hindi.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <PillLink href="/en">
                Explore the demo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </PillLink>

              <PillLink href="/documentation" variant="secondary">
                Get started
                <ArrowRight className="h-4 w-4" />
              </PillLink>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] text-muted-foreground">
              <span>Next.js App Router</span>
              <span>·</span>
              <span>Tiptap 3</span>
              <span>·</span>
              <span>English + Hindi</span>
            </div>
          </div>

          {/* Framed product preview */}
          <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
            <div className="absolute -inset-3 -z-10 rounded-[2.6rem] bg-primary/8 blur-2xl sm:-inset-6" />

            <div className="overflow-hidden rounded-[1.6rem] border border-border/75 bg-card/95 p-1.5 shadow-2xl shadow-foreground/8 ring-1 ring-inset ring-white/40 dark:ring-white/5 sm:rounded-[2.1rem] sm:p-2">
              <div className="overflow-hidden rounded-[1.2rem] border border-border/60 bg-background sm:rounded-[1.65rem]">
                <div className="flex h-12 items-center justify-between border-b border-border/70 px-4 sm:px-6">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive/65" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-4/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-2/75" />
                  </div>

                  <div className="flex h-7 max-w-56 flex-1 items-center justify-center rounded-full bg-muted px-4 font-mono text-[10px] text-muted-foreground sm:max-w-xs">
                    field-notes / editorial-studio
                  </div>

                  <span className="font-mono text-[9px] text-muted-foreground sm:text-[10px]">
                    PRODUCT PREVIEW
                  </span>
                </div>

                <div className="relative aspect-[1.25] overflow-hidden bg-muted/50 sm:aspect-[1.75]">
                  <Image
                    src={marketingMedia.heroStudio.src}
                    alt={marketingMedia.heroStudio.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating language indicator */}
            <div className="absolute -bottom-6 right-3 rounded-full border border-border/80 bg-card/95 px-4 py-3 shadow-xl shadow-foreground/8 backdrop-blur sm:bottom-8 sm:-right-7 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <Globe2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">
                    Two languages
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                    English · हिन्दी
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <span className="text-xs font-medium text-muted-foreground">
              One application, two connected experiences
            </span>
            <div className="h-8 w-px bg-border" />
          </div>
        </div>
      </section>

      {/* =====================================================
          PRODUCT EXPERIENCE 
      ====================================================== */}
      <section
        id="product"
        className="border-t border-border/60 bg-muted/35 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionTitle
            eyebrow="Meet Field Notes"
            title={
              <>
                Everything works <br className="sm:hidden" /> better together.
              </>
            }
            description="From the first paragraph to the published article, every part of your publication belongs to one connected experience."
            align="center"
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Link
              href="/en"
              className="group relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-foreground/5 sm:p-7 lg:col-span-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-medium text-primary">
                    01 / PUBLICATION
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                    A beautiful home for your content.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                    A responsive reader-facing website with editorial typography
                    and thoughtfully structured article pages.
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-all group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="relative mt-7 aspect-[1.4] overflow-hidden rounded-xl bg-muted">
                <Image
                  src={marketingMedia.publicSite.src}
                  alt={marketingMedia.publicSite.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>

            <Link
              href="/en/blog"
              className="group flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-foreground/5 sm:p-7 lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-primary">
                    02 / READING
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-medium tracking-tight">
                  Made for the long read.
                </h3>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Clear hierarchy, comfortable reading, and structured article
                  metadata.
                </p>
              </div>

              <div className="relative mt-7 aspect-square overflow-hidden rounded-xl bg-white">
                <Image
                  src={marketingMedia.articlePageMobile.src}
                  alt={marketingMedia.articlePageMobile.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>

            <Link
              href="/features"
              className="group overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-foreground/5 sm:p-7 lg:col-span-12"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs font-medium text-primary">
                    03 / EDITORIAL STUDIO
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                    Your ideas deserve a great workspace.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Create, edit, preview, and organize articles with an
                    integrated Tiptap writing environment.
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Explore features
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-xl bg-muted lg:col-span-8">
                  <div className="relative aspect-[1.65]">
                    <Image
                      src={marketingMedia.editorialStudio.src}
                      alt={marketingMedia.editorialStudio.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 65vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className="mt-9 flex justify-center">
            <PillLink href="/showcase" variant="secondary">
              See the complete showcase
              <ArrowRight className="h-4 w-4" />
            </PillLink>
          </div>
        </div>
      </section>

      {/* =====================================================
          EDITORIAL WORKFLOW
      ====================================================== */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
          <div>
            <Eyebrow>Made for your workflow</Eyebrow>

            <h2 className="mt-5 max-w-xl font-display text-4xl font-medium leading-[1.1] tracking-tighter sm:text-5xl">
              From an idea
              <br />
              to something
              <br />
              <span className="text-primary">people can read.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-muted-foreground sm:text-base">
              Your writing environment and your public website share one
              application. Spend less time stitching tools together and more
              time creating work worth publishing.
            </p>

            <div className="mt-8">
              <PillLink href="/how-it-works" variant="secondary">
                See how it works
                <ArrowRight className="h-4 w-4" />
              </PillLink>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-border/60 bg-muted/50 p-6 sm:p-9">
            <div className="space-y-4">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="group flex items-center gap-4 rounded-2xl border border-border/55 bg-card p-4 transition-all duration-200 hover:border-primary/35 hover:shadow-md sm:gap-5 sm:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-medium text-foreground">
                          {step.title}
                        </h3>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {step.number}
                        </span>
                      </div>

                      <p className="mt-1 text-xs leading-6 text-muted-foreground sm:text-sm">
                        {step.detail}
                      </p>
                    </div>

                    {index === workflowSteps.length - 1 && (
                      <Check className="h-5 w-5 shrink-0 text-primary" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BILINGUAL PUBLISHING (ELEVATED SPECIMEN + DEPTH)
      ====================================================== */}
      <section className="relative border-t border-border/60 bg-muted/35 py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-80 -translate-y-1/2 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse 55% 65% at 50% 50%, var(--ambient-glow), transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionTitle
            eyebrow="English and Hindi"
            title={
              <>
                Every language deserves
                <br className="hidden sm:block" />
                its own voice.
              </>
            }
            description="Field Notes supports independent English and Hindi article authoring. Each edition can have its own title, excerpt, metadata, and rich-text document."
            align="center"
          />

          <div className="relative mt-14 grid gap-5 md:grid-cols-2">
            <article className="overflow-hidden rounded-[1.75rem] border border-border/75 bg-linear-to-b from-card to-muted/45 p-7 shadow-lg shadow-foreground/4 ring-1 ring-inset ring-white/40 dark:ring-white/4 sm:p-10">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Globe2 className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-muted px-4 py-2 font-mono text-xs font-medium text-muted-foreground">
                  English / EN
                </span>
              </div>

              <p className="mt-12 font-mono text-xs font-medium text-muted-foreground">
                AN EDITORIAL EXAMPLE
              </p>

              <h3 className="mt-4 max-w-lg font-display text-3xl font-medium leading-tight tracking-[-0.04em] text-foreground sm:text-4xl">
                A story has a voice. Give it room.
              </h3>

              <p className="mt-5 max-w-md text-sm leading-8 text-muted-foreground">
                Write naturally for your readers. Shape the title, the story,
                and the structure as a complete English edition.
              </p>

              <div className="mt-10 flex items-center justify-between border-t border-border/70 pt-5">
                <span className="font-mono text-xs text-muted-foreground">
                  /en
                </span>
                <Link
                  href="/en"
                  className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline"
                >
                  Explore English
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] border border-primary/25 bg-linear-to-b from-primary/8 via-card to-muted/40 p-7 shadow-xl shadow-primary/6 ring-1 ring-inset ring-primary/15 sm:p-10">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <Languages className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary/12 px-4 py-2 font-mono text-xs font-medium text-primary">
                  हिन्दी / HI
                </span>
              </div>

              <p className="mt-12 font-mono text-xs font-medium text-primary/80">
                एक संपादकीय उदाहरण
              </p>

              <h3 className="mt-4 max-w-lg font-display text-3xl font-medium leading-[1.35] tracking-[-0.035em] text-foreground sm:text-4xl">
                हर कहानी की अपनी एक आवाज़ होती है।
              </h3>

              <p className="mt-5 max-w-md text-sm leading-8 text-muted-foreground">
                अपनी भाषा में सहजता से लिखें। हिन्दी संस्करण का शीर्षक, सामग्री
                और अभिव्यक्ति स्वतंत्र रूप से तैयार करें।
              </p>

              <div className="mt-10 flex items-center justify-between border-t border-border/70 pt-5">
                <span className="font-mono text-xs text-muted-foreground">
                  /hi
                </span>
                <Link
                  href="/hi"
                  className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline"
                >
                  हिन्दी पढ़ें
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-primary shadow-md md:flex">
              <Globe2 className="h-4 w-4" />
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Illustrative examples, not existing published articles.
          </p>
        </div>
      </section>

      {/* =====================================================
          CAPABILITIES
      ====================================================== */}
      <section id="features" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Everything in one place"
              title={
                <>
                  The right tools.
                  <br />
                  Nothing in the way.
                </>
              }
              description="A practical foundation for independent publishing, designed to be extended as your needs grow."
            />

            <PillLink href="/features" variant="secondary">
              All features
              <ArrowRight className="h-4 w-4" />
            </PillLink>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;
              const isLarge = item.size === "large";

              return (
                <article
                  key={item.number}
                  className={`group rounded-[1.5rem] border border-border/65 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-foreground/4 sm:p-7 ${
                    isLarge ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-medium tracking-tight text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          ARCHITECTURE
      ====================================================== */}
      <section
        id="architecture"
        className="border-t border-border/60 bg-muted/35 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow>Built for developer ownership</Eyebrow>

              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.1] tracking-tighter sm:text-5xl">
                Your application.
                <br />
                <span className="text-primary">Your infrastructure.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-muted-foreground sm:text-base">
                Field Notes is an open-source starter, not a hosted CMS. You get
                the application structure and integration boundaries. You choose
                the services that run your production publication.
              </p>

              <div className="mt-8">
                <PillLink href="/integrations" variant="secondary">
                  Explore integrations
                  <ArrowRight className="h-4 w-4" />
                </PillLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[1.75rem] border border-border/70 bg-card p-6 shadow-sm sm:p-8">
                <div className="rounded-2xl bg-primary/5 p-5 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                      <Layers3 className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-foreground">
                        Field Notes application
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Next.js · Publication · Editorial Studio
                      </p>
                    </div>

                    <span className="ml-auto rounded-full bg-primary/10 px-3 py-1.5 font-mono text-[10px] font-medium text-primary">
                      Included
                    </span>
                  </div>
                </div>

                <div className="flex justify-center py-3">
                  <div className="h-7 w-px bg-border" />
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-border/65 bg-background p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-muted text-foreground">
                    <Database className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-foreground">
                      Repository contract
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Local JSON demo adapter · Swappable repository
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 font-mono text-[10px] font-medium text-primary">
                    Included
                  </span>
                </div>

                <div className="flex justify-center py-3">
                  <div className="h-7 w-px bg-border" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {integrations.map((item) => {
                    const Icon = item.icon;

                    return (
                      <article
                        key={item.number}
                        className="rounded-2xl border border-border/65 bg-background p-4 transition-colors hover:border-primary/35 sm:p-5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-[9px] font-medium text-muted-foreground">
                            {item.status}
                          </span>
                        </div>

                        <h3 className="mt-4 text-sm font-medium text-foreground">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </p>

                        <p className="mt-3 font-mono text-[10px] text-primary">
                          {item.examples}
                        </p>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl bg-muted/60 p-4">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <p className="text-xs leading-6 text-muted-foreground">
                    The included JSON adapter is for demo and development.
                    Production authentication, persistent database storage, and
                    media integrations must be configured separately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          GETTING STARTED
      ====================================================== */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionTitle
            eyebrow="Simple to get started"
            title={
              <>
                Start with an idea.
                <br />
                Build something of your own.
              </>
            }
            description="Take the foundation, adapt it to your workflow, and connect the infrastructure you want to use."
            align="center"
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {setupSteps.map((item) => (
              <article
                key={item.number}
                className="rounded-[1.5rem] border border-border/60 bg-muted/50 p-6 sm:p-8"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-mono text-sm font-medium text-white">
                  {item.number}
                </span>

                <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-foreground">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <PillLink href="/how-it-works" variant="secondary">
              See how it works
              <ArrowRight className="h-4 w-4" />
            </PillLink>
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA 
      ====================================================== */}
      <section className="px-5 pb-12 sm:px-8 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] border border-border/80 bg-card px-6 py-14 shadow-2xl shadow-foreground/6 ring-1 ring-inset ring-white/40 dark:ring-white/5 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Layered ambient light + faint editorial grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-45 mask-[radial-gradient(ellipse_80%_75%_at_75%_25%,#000_15%,transparent_80%)]"
            style={{
              backgroundImage:
                "linear-gradient(to right, color-mix(in oklch, var(--border) 55%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--border) 55%, transparent) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 h-112 w-md rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--ambient-glow) 0%, transparent 72%)",
            }}
          />

          <div className="relative grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Editorial headline + actions */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>Next.js · Tiptap 3 · BYO Backend</span>
              </div>

              <h2 className="mt-6 overflow-visible font-display text-4xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                <span className="box-decoration-clone bg-linear-to-r from-foreground via-foreground to-primary bg-clip-text pb-[0.14em] pr-[0.06em] text-transparent">
                  Your next great story
                  <br />
                  starts here.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Explore Field Notes, inspect the repository contract, and launch
                an independent publication in English and Hindi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PillLink href="/en">
                  Explore the demo
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </PillLink>

                <PillLink href="/documentation" variant="secondary">
                  Read the documentation
                  <ArrowRight className="h-4 w-4" />
                </PillLink>
              </div>
            </div>

            {/* Right: Tactile edition switcher card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border/80 bg-background/85 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-border/70 pb-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  <span>Ready editions</span>
                  <span className="text-primary">2 locales</span>
                </div>

                <div className="mt-3.5 divide-y divide-border/60">
                  <Link
                    href="/en"
                    className="group flex items-center justify-between py-3 transition-colors hover:text-primary"
                  >
                    <div>
                      <p className="font-display text-base font-medium text-foreground group-hover:text-primary">
                        English Edition
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        /en · Long-form &amp; docs
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>

                  <Link
                    href="/hi"
                    className="group flex items-center justify-between pt-3 transition-colors hover:text-primary"
                  >
                    <div>
                      <p className="font-display text-base font-medium text-foreground group-hover:text-primary">
                        हिन्दी संस्करण
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        /hi · Independent Hindi voice
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
