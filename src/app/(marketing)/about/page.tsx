import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Languages,
  LockKeyhole,
  PanelsTopLeft,
  Server,
  Sparkles,
} from "lucide-react";

import { MarketingPageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/config/site";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/about",
  title: "About",
  description:
    "Learn about Field Notes, why it exists, who it is built for, and its open-source bring-your-own-backend philosophy.",
});

const principles = [
  {
    number: "01",
    icon: PanelsTopLeft,
    title: "One connected foundation",
    description:
      "A complete publication website and an integrated editorial studio, built together in one Next.js application.",
  },
  {
    number: "02",
    icon: Languages,
    title: "Bilingual by design",
    description:
      "English and Hindi content have independent editorial fields and documents, rather than being treated as translations of one another.",
  },
  {
    number: "03",
    icon: LockKeyhole,
    title: "Your infrastructure, your choice",
    description:
      "Bring your own authentication, database, media storage, and hosting. Keep control over how your publication operates.",
  },
];

const audiences = [
  {
    icon: Code2,
    title: "Independent developers",
    description:
      "Start with a working publishing foundation instead of rebuilding the same infrastructure for every project.",
  },
  {
    icon: PanelsTopLeft,
    title: "Web development agencies",
    description:
      "Use a reusable starting point for client publications, editorial websites, and content-driven experiences.",
  },
  {
    icon: Sparkles,
    title: "Indie founders",
    description:
      "Build a publication around your own product, audience, and business model without depending on a hosted CMS.",
  },
  {
    icon: BookOpen,
    title: "Bilingual publishers",
    description:
      "Create independent English and Hindi editions while maintaining a consistent publishing experience.",
  },
];

const ownershipItems = [
  {
    icon: LockKeyhole,
    title: "Authentication",
    description: "Choose and configure your own identity provider.",
  },
  {
    icon: Server,
    title: "Database",
    description: "Connect your own persistent data infrastructure.",
  },
  {
    icon: PanelsTopLeft,
    title: "Media storage",
    description: "Decide where your images and publication assets live.",
  },
  {
    icon: Code2,
    title: "Deployment",
    description: "Deploy and operate the application in your environment.",
  },
];

export default function AboutPage() {
  return (
    <>
      <MarketingPageHeader
        eyebrow="About Field Notes"
        title="A better starting point for the things you want to publish."
        description={`${siteConfig.name} is an open-source Next.js starter for building thoughtful publication websites with an integrated editorial studio and genuine English–Hindi publishing support.`}
      />

      <main className="overflow-hidden">
        {/* Introduction */}
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pb-28 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-20">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Open source · Built with Next.js
              </div>

              <h2 className="mt-7 max-w-3xl font-display text-3xl font-medium leading-[1.15] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
                Publishing should start with your ideas, not months of
                infrastructure work.
              </h2>
            </div>

            <div className="space-y-5 lg:pb-2">
              <p className="text-base leading-8 text-muted-foreground">
                Every publication needs a foundation: a reader-facing
                experience, an editorial workflow, content management,
                typography, and a reliable way to publish.
              </p>
              <p className="text-base leading-8 text-muted-foreground">
                Field Notes brings these pieces together so developers can spend
                less time assembling the basics and more time shaping the
                publication they actually want to build.
              </p>
            </div>
          </div>

          {/* Product identity strip */}
          <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-border bg-card sm:grid-cols-3">
            <div className="flex items-start gap-4 p-6 sm:p-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-medium text-foreground">
                  Publication
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  A reader-facing website for your content.
                </p>
              </div>
            </div>

            <div className="border-t border-border p-6 sm:border-l sm:border-t-0 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-medium text-foreground">
                    Editorial Studio
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    An integrated Tiptap-powered writing environment.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border p-6 sm:border-l sm:border-t-0 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Languages className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-medium text-foreground">
                    English + Hindi
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Independent editorial content for both languages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why it exists */}
        <section className="bg-muted/40">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="max-w-2xl">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                Why Field Notes
              </span>
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-4xl">
                Stop rebuilding the foundation. Start building your publication.
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                The same publishing challenges appear in project after project.
                Field Notes gives you a reusable starting point for those common
                problems.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {principles.map((principle) => {
                const Icon = principle.icon;

                return (
                  <article
                    key={principle.number}
                    className="rounded-[1.75rem] border border-border/80 bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-foreground/4 sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {principle.number}
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-xl font-medium tracking-tight text-foreground">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {principle.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who it is for */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                Who it is for
              </span>
              <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-4xl">
                Made for people who want to build, publish, and own.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground sm:pb-1">
              Whether you are building for yourself, a client, or a publishing
              business, the foundation stays yours.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {audiences.map((audience, index) => {
              const Icon = audience.icon;

              return (
                <article
                  key={audience.title}
                  className="group flex gap-5 rounded-[1.75rem] border border-border bg-card p-6 transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-foreground/[0.035] sm:p-8"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-medium text-foreground">
                        {audience.title}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {audience.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* BYO backend */}
        <section className="bg-muted/40">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground">
                  <LockKeyhole className="h-3.5 w-3.5 text-primary" />
                  Built around ownership
                </div>

                <h2 className="mt-7 font-display text-3xl font-medium leading-[1.15] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
                  Your publication. Your infrastructure. Your rules.
                </h2>

                <p className="mt-6 text-base leading-8 text-muted-foreground">
                  Field Notes is a developer starter, not a hosted CMS or
                  no-code publishing service. Its repository and authentication
                  boundaries are designed to let you connect your own
                  infrastructure and retain control over your application.
                </p>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  The included JSON adapter supports local demo and development
                  workflows. Production authentication, persistent database
                  storage, and media infrastructure need to be configured for
                  your deployment.
                </p>

                <Link
                  href="/integrations"
                  className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                >
                  Explore integrations
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Ownership diagram */}
              <div className="rounded-[2rem] border border-border bg-card p-6 shadow-sm shadow-foreground/2.5 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-medium text-foreground">
                      Your application stack
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Connect the services you choose.
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                    BYO backend
                  </span>
                </div>

                <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/4.5 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display font-medium text-foreground">
                        Field Notes
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Your Next.js application
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-border bg-card px-3 py-3 text-center text-xs font-medium text-foreground">
                      Publication
                    </div>
                    <div className="rounded-xl border border-border bg-card px-3 py-3 text-center text-xs font-medium text-foreground">
                      Editorial Studio
                    </div>
                  </div>
                </div>

                <div className="mx-auto h-8 w-px border-l border-dashed border-border" />

                <div className="grid grid-cols-2 gap-3">
                  {ownershipItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-border bg-background p-4 sm:p-5"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-foreground">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="mt-4 text-sm font-medium text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
                  External services are selected and configured by the
                  application owner.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bilingual publishing */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card">
            <div className="grid lg:grid-cols-[1fr_0.85fr]">
              <div className="p-7 sm:p-10 lg:p-14">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-2 text-xs font-medium text-primary">
                  <Languages className="h-3.5 w-3.5" />
                  English + Hindi
                </span>

                <h2 className="mt-7 max-w-xl font-display text-3xl font-medium leading-[1.15] tracking-[-0.04em] text-foreground sm:text-4xl">
                  Two languages. Two editorial voices. One publishing
                  foundation.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  English and Hindi editions are independently authored with
                  their own titles, excerpts, and Tiptap documents. This gives
                  writers room to preserve the meaning, tone, and personality of
                  each language.
                </p>
              </div>

              <div className="grid gap-3 bg-muted/40 p-6 sm:p-8 lg:content-center lg:p-10">
                <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    English edition
                  </span>
                  <h3 className="mt-3 font-display text-xl font-medium text-foreground">
                    Every story has a beginning.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    An independently written English edition.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    हिंदी संस्करण
                  </span>
                  <h3 className="mt-3 font-display text-xl font-medium leading-relaxed text-foreground">
                    हर कहानी की अपनी एक आवाज़ होती है।
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    An independently written Hindi edition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Your next chapter
                </span>

                <h2 className="mt-7 font-display text-4xl font-medium leading-[1.12] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
                  Everything you need to
                  <br className="hidden sm:block" />
                  <span className="font-serif font-normal italic text-primary">
                    publish with purpose.
                  </span>
                </h2>

                <p className="mt-7 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  Explore the architecture, discover the editorial tools, and
                  make Field Notes your foundation for a thoughtful publishing
                  experience.
                </p>
              </div>

              <div className="flex flex-col items-start gap-5 lg:items-end">
                <Link
                  href="/features"
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary px-7 text-sm font-medium text-white transition-all hover:opacity-90"
                >
                  Explore the features
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Have a question?
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="mt-14 border-t border-border pt-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Field Notes · An editorial starter for the modern web
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
