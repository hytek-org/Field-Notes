import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  FileCode2,
  Layers,
  Palette,
  SlidersHorizontal,
  Type,
} from "lucide-react";
import { MarketingPageHeader } from "@/components/marketing/page-header";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/customization",
  title: "Customization",
  description:
    "Learn how to customize branding, design tokens, typography, navigation, and locales in Field Notes.",
});

const customizationAreas = [
  {
    index: "01",
    title: "Brand identity",
    file: "src/config/site.ts",
    description:
      "Change your publication name, description, logo, favicon, author details, site URL, and social links from one central configuration.",
    icon: SlidersHorizontal,
    tags: ["Name", "Logo", "Metadata"],
  },
  {
    index: "02",
    title: "Colors & themes",
    file: "src/app/globals.css",
    description:
      "Edit semantic CSS variables for light and dark themes. The public publication and Editorial Studio share the same design tokens.",
    icon: Palette,
    tags: ["CSS variables", "Dark mode"],
  },
  {
    index: "03",
    title: "Typography",
    file: "src/app/[lang]/layout.tsx",
    description:
      "Adjust the font system for editorial headings, interface text, code, and Hindi content.",
    icon: Type,
    tags: ["Font families", "Hindi"],
  },
  {
    index: "04",
    title: "Navigation",
    file: "src/components/navbar.tsx",
    description:
      "Shape the reader experience by updating public navigation, footer links, and marketing site navigation.",
    icon: Layers,
    tags: ["Navbar", "Footer"],
  },
  {
    index: "05",
    title: "Languages",
    file: "src/lib/i18n.ts",
    description:
      "Manage supported locales and update the interface dictionary for English and Hindi.",
    icon: FileCode2,
    tags: ["English", "Hindi"],
  },
  {
    index: "06",
    title: "Editorial Studio",
    file: "src/components/editor/",
    description:
      "Extend the Tiptap editing experience with custom extensions, slash commands, toolbar actions, and writing tools.",
    icon: Code2,
    tags: ["Tiptap", "Extensions"],
  },
] as const;

const configLines = [
  { number: "01", key: "name", value: '"Field Notes"' },
  {
    number: "02",
    key: "description",
    value: '"A Bilingual Editorial Starter for Next.js"',
  },
  { number: "03", key: "url", value: "process.env.NEXT_PUBLIC_SITE_URL" },
  { number: "04", key: "logo", value: '"/images/logo.png"' },
  { number: "05", key: "favicon", value: '"/icon.png"' },
  { number: "06", key: "author", value: '"HYTEK"' },
  { number: "07", key: "locales", value: '["en", "hi"]' },
  { number: "08", key: "defaultLocale", value: '"en"' },
] as const;

const tokenSwatches = [
  { name: "Primary", token: "--primary", swatchClass: "bg-primary" },
  { name: "Surface", token: "--card", swatchClass: "bg-card border border-border" },
  { name: "Muted", token: "--muted", swatchClass: "bg-muted border border-border" },
  { name: "Border", token: "--border", swatchClass: "bg-border" },
] as const;

export default function CustomizationPage() {
  return (
    <>
      <MarketingPageHeader
        eyebrow="Customization"
        title="Your publication. Your rules."
        description="Field Notes is designed to be adapted. Start with your identity, shape the visual language, and make the editorial experience your own."
      />

      <main className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24 lg:px-10">
        {/* Subtle ambient token glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-72 max-w-3xl rounded-full blur-3xl"
          style={{ background: "var(--ambient-glow)" }}
        />

        {/* Introduction */}
        <section className="grid gap-8 border-b border-border pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Made to be changed
            </p>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-medium leading-[1.12] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
              A familiar codebase.{" "}
              <span className="text-muted-foreground">A different identity.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground md:col-span-5 md:justify-self-end lg:text-base">
            No separate theme builder or hidden settings. Your brand and
            interface are controlled by readable files in your own repository.
          </p>
        </section>

        {/* Customization index */}
        <section className="py-20 sm:py-28" aria-labelledby="areas-heading">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                The customization index
              </p>
              <h2
                id="areas-heading"
                className="mt-3 font-heading text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-3xl"
              >
                Six places to make it yours.
              </h2>
            </div>
            <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              01 — 06 / REPOSITORY
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {customizationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.index}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted-foreground">
                          {area.index}
                        </span>
                        <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
                          {area.title}
                        </h3>
                      </div>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/60 text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary">
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </div>
                    </div>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <code className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-primary">
                      {area.file}
                    </code>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border/80 bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Configuration showcase */}
        <section
          aria-labelledby="config-heading"
          className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
        >
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  Start with one file
                </p>
                <h2
                  id="config-heading"
                  className="mt-4 max-w-md font-heading text-3xl font-medium leading-[1.12] tracking-[-0.035em] text-foreground sm:text-4xl"
                >
                  Your publication starts with its identity.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                  The central site configuration keeps the important details
                  together. Update it once, then use those values throughout
                  your application.
                </p>
              </div>

              <div className="mt-10 space-y-3 border-t border-border pt-6">
                {[
                  "One central brand configuration",
                  "Typed settings in your repository",
                  "Shared identity across the experience",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center border-t border-border bg-secondary/50 p-5 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
              <div className="w-full overflow-hidden rounded-2xl border border-border bg-background">
                <div className="flex items-center justify-between border-b border-border bg-muted/60 px-5 py-3.5">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-4/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-primary/75" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    src/config/site.ts
                  </span>
                </div>

                <div className="overflow-x-auto px-4 py-6 sm:px-6">
                  <pre className="min-w-[340px] font-mono text-xs leading-8 sm:text-[13px]">
                    <span
                      className="code-token block"
                      style={
                        {
                          "--code-light": "oklch(0.48 0.012 240)",
                          "--code-dark": "oklch(0.68 0.012 240)",
                        } as React.CSSProperties
                      }
                    >
                      {"// Your publication identity"}
                    </span>
                    <span className="block">
                      <span
                        className="code-token font-medium"
                        style={
                          {
                            "--code-light": "oklch(0.46 0.095 212)",
                            "--code-dark": "oklch(0.66 0.11 208)",
                          } as React.CSSProperties
                        }
                      >
                        export const
                      </span>{" "}
                      <span className="text-foreground">siteConfig</span>{" "}
                      <span className="text-muted-foreground">= {"{"}</span>
                    </span>

                    {configLines.map((line) => (
                      <span
                        key={line.number}
                        className="grid grid-cols-[2.25rem_1fr] items-baseline"
                      >
                        <span className="select-none text-right text-muted-foreground/55">
                          {line.number}
                        </span>
                        <span className="pl-4">
                          <span className="text-foreground">{line.key}:</span>{" "}
                          <span
                            className="code-token"
                            style={
                              {
                                "--code-light": "oklch(0.42 0.09 195)",
                                "--code-dark": "oklch(0.74 0.1 185)",
                              } as React.CSSProperties
                            }
                          >
                            {line.value}
                          </span>
                          <span className="text-muted-foreground">,</span>
                        </span>
                      </span>
                    ))}

                    <span className="block text-muted-foreground">{"};"}</span>
                  </pre>
                </div>

                <div className="flex items-center justify-between border-t border-border bg-muted/40 px-5 py-3 text-xs">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    TypeScript
                  </span>
                  <span className="font-medium text-primary">
                    Editable by design
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Theme preview */}
        <section className="grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              A consistent design language
            </p>
            <h2 className="mt-4 max-w-lg font-heading text-3xl font-medium leading-[1.12] tracking-[-0.035em] text-foreground sm:text-4xl">
              One visual system.{" "}
              <span className="text-muted-foreground">Two environments.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
              Shared semantic tokens keep your public site and Editorial Studio
              visually connected. Adjust the roles in your stylesheet instead
              of chasing individual component colors.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {tokenSwatches.map((swatch) => (
                <div
                  key={swatch.token}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2"
                >
                  <span
                    className={`h-4 w-4 shrink-0 rounded-full ${swatch.swatchClass}`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-foreground">
                      {swatch.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {swatch.token}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 font-mono text-xs text-primary">
              src/app/globals.css
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* Light token preview matching :root */}
            <div
              className="rounded-3xl border p-6 shadow-xs sm:p-7"
              style={{
                backgroundColor: "oklch(0.986 0.004 85)",
                color: "oklch(0.165 0.008 240)",
                borderColor: "oklch(0.895 0.006 85)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest"
                  style={{
                    backgroundColor: "oklch(0.952 0.005 85)",
                    color: "oklch(0.48 0.012 240)",
                  }}
                >
                  Light · :root
                </span>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: "oklch(0.46 0.095 212)" }}
                />
              </div>

              <div
                className="mt-8 rounded-2xl border p-4"
                style={{
                  backgroundColor: "oklch(0.996 0.002 85)",
                  borderColor: "oklch(0.895 0.006 85)",
                }}
              >
                <div
                  className="h-2 w-14 rounded-full"
                  style={{ backgroundColor: "oklch(0.46 0.095 212)" }}
                />
                <div
                  className="mt-3 h-5 w-4/5 rounded-md"
                  style={{ backgroundColor: "oklch(0.165 0.008 240 / 0.85)" }}
                />
                <div
                  className="mt-2.5 h-2 w-full rounded"
                  style={{ backgroundColor: "oklch(0.165 0.008 240 / 0.14)" }}
                />
                <div
                  className="mt-1.5 h-2 w-3/4 rounded"
                  style={{ backgroundColor: "oklch(0.165 0.008 240 / 0.14)" }}
                />
              </div>

              <div className="mt-6 flex items-center gap-2">
                <span
                  className="h-7 w-7 rounded-lg"
                  style={{ backgroundColor: "oklch(0.46 0.095 212)" }}
                />
                <span
                  className="h-7 w-7 rounded-lg border"
                  style={{
                    backgroundColor: "oklch(0.952 0.005 85)",
                    borderColor: "oklch(0.895 0.006 85)",
                  }}
                />
                <span
                  className="h-7 w-7 rounded-lg"
                  style={{ backgroundColor: "oklch(0.165 0.008 240)" }}
                />
              </div>
            </div>

            {/* Dark token preview matching .dark */}
            <div
              className="rounded-3xl border p-6 shadow-xs sm:p-7"
              style={{
                backgroundColor: "oklch(0.145 0.008 245)",
                color: "oklch(0.945 0.005 85)",
                borderColor: "oklch(1 0 0 / 12%)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest"
                  style={{
                    backgroundColor: "oklch(0.215 0.009 245)",
                    color: "oklch(0.68 0.012 240)",
                  }}
                >
                  Dark · .dark
                </span>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: "oklch(0.66 0.11 208)" }}
                />
              </div>

              <div
                className="mt-8 rounded-2xl border p-4"
                style={{
                  backgroundColor: "oklch(0.18 0.009 245)",
                  borderColor: "oklch(1 0 0 / 10%)",
                }}
              >
                <div
                  className="h-2 w-14 rounded-full"
                  style={{ backgroundColor: "oklch(0.66 0.11 208)" }}
                />
                <div
                  className="mt-3 h-5 w-4/5 rounded-md"
                  style={{ backgroundColor: "oklch(0.945 0.005 85 / 0.9)" }}
                />
                <div
                  className="mt-2.5 h-2 w-full rounded"
                  style={{ backgroundColor: "oklch(0.945 0.005 85 / 0.18)" }}
                />
                <div
                  className="mt-1.5 h-2 w-3/4 rounded"
                  style={{ backgroundColor: "oklch(0.945 0.005 85 / 0.18)" }}
                />
              </div>

              <div className="mt-6 flex items-center gap-2">
                <span
                  className="h-7 w-7 rounded-lg"
                  style={{ backgroundColor: "oklch(0.66 0.11 208)" }}
                />
                <span
                  className="h-7 w-7 rounded-lg border"
                  style={{
                    backgroundColor: "oklch(0.215 0.009 245)",
                    borderColor: "oklch(1 0 0 / 12%)",
                  }}
                />
                <span
                  className="h-7 w-7 rounded-lg"
                  style={{ backgroundColor: "oklch(0.945 0.005 85)" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Documentation handoff */}
        <section className="flex flex-col gap-7 rounded-3xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Keep exploring
            </p>
            <h2 className="mt-2.5 font-heading text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-3xl">
              Make the starter your own.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">
              Find the implementation details in the project documentation.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/documentation"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Read the docs
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/integrations"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Integrations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}