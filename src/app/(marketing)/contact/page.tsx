import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  GitPullRequest,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import { MarketingPageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/config/site";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "How to report issues, request features, contribute, or reach out about Field Notes.",
});

const contactPaths = [
  {
    index: "01",
    icon: MessageSquare,
    title: "GitHub issues",
    description:
      "Report bugs or reproducible issues directly in the project repository issue tracker.",
  },
  {
    index: "02",
    icon: HelpCircle,
    title: "Feature requests & questions",
    description:
      "Propose improvements, ask technical questions, or discuss integration patterns.",
  },
  {
    index: "03",
    icon: GitPullRequest,
    title: "Contributions",
    description:
      "Submit pull requests for documentation improvements, accessibility fixes, or starter enhancements.",
  },
  {
    index: "04",
    icon: Code2,
    title: "Custom implementation enquiries",
    description:
      "Adapting Field Notes for a client or publication? Reach out through your configured project channel.",
  },
];

export default function ContactPage() {
  const githubUrl = siteConfig.social.github;

  return (
    <>
      <MarketingPageHeader
        eyebrow="Contact"
        title="Get in touch with Field Notes."
        description="This starter does not ship with a hosted contact-form backend. Below are the honest paths for reaching out, contributing, and reporting issues."
      />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        {/* Hairline channel ledger */}
        <section className="border-t border-b border-border">
          <div className="flex items-center justify-between border-b border-border py-4 text-xs text-muted-foreground">
            <span className="font-medium uppercase tracking-[0.18em]">
              Channels
            </span>
            <span className="font-mono">01 — 04</span>
          </div>

          <dl className="divide-y divide-border">
            {contactPaths.map((path) => {
              const Icon = path.icon;
              return (
                <div
                  key={path.title}
                  className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                >
                  <div className="flex items-center gap-3 sm:col-span-5">
                    <span className="font-mono text-xs text-primary">
                      {path.index}
                    </span>
                    <Icon
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <dt className="font-display text-xl font-medium tracking-[-0.02em] text-foreground">
                      {path.title}
                    </dt>
                  </div>
                  <dd className="max-w-2xl text-sm leading-7 text-muted-foreground sm:col-span-7">
                    {path.description}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Repository configuration colophon */}
        <section className="mt-20 border-t border-border pt-12">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-medium uppercase tracking-[0.18em]">
              Repository Links
            </span>
            <span className="font-mono">src/config/site.ts</span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-foreground sm:text-5xl">
                {githubUrl ? (
                  <>
                    Source &amp; issues{" "}
                    <span className="text-muted-foreground">on GitHub.</span>
                  </>
                ) : (
                  <>
                    No repository URL{" "}
                    <span className="text-muted-foreground">configured yet.</span>
                  </>
                )}
              </h2>

              {githubUrl ? (
                <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
                  Open the configured repository to file reproducible bugs,
                  review pull requests, or inspect release notes.
                </p>
              ) : (
                <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
                  Set{" "}
                  <code className="font-mono text-sm text-foreground">
                    siteConfig.social.github
                  </code>{" "}
                  in{" "}
                  <code className="font-mono text-sm text-foreground">
                    src/config/site.ts
                  </code>{" "}
                  to enable direct links to your repository, issue tracker, and
                  pull requests.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                >
                  Open GitHub repository
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              <Link
                href="/documentation"
                className={`inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium transition-all duration-200 ${
                  githubUrl
                    ? "border border-border text-foreground hover:bg-muted"
                    : "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:opacity-90"
                }`}
              >
                Browse documentation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}