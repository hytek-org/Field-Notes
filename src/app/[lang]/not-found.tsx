"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

const copy = {
  en: {
    badge: "Field Notes / 404",
    title: "This page has wandered off the map.",
    description: `The address may have changed, or the link may have a small typo. Let’s get you back to a good place to read on ${siteConfig.name}.`,
    home: "Back to home",
    journal: "Browse the journal",
    helpful: "Helpful destinations",
    note: "Field note",
    route: "Missing route",
    keepExploring: "Keep exploring",
    aside: "A wrong turn can still lead somewhere useful.",
    footer: "Ideas, stories, and practical notes worth keeping",
    links: [
      { label: "Home", href: "" },
      { label: "Journal", href: "/blog" },
      { label: "About", href: "/about" },
    ],
  },
  hi: {
    badge: "फील्ड नोट्स / 404",
    title: "यह पृष्ठ रास्ते से भटक गया है।",
    description: `पता बदल गया हो सकता है या लिंक में छोटी सी गलती हो सकती है। ${siteConfig.name} पर पढ़ने के लिए किसी अच्छी जगह से फिर शुरू करें।`,
    home: "होम पर वापस जाएं",
    journal: "जर्नल देखें",
    helpful: "उपयोगी लिंक",
    note: "फील्ड नोट",
    route: "पृष्ठ नहीं मिला",
    keepExploring: "आगे पढ़ें",
    aside: "गलत मोड़ भी किसी अच्छी जगह तक ले जा सकता है।",
    footer: "विचार, कहानियां और सहेजने योग्य व्यावहारिक नोट्स",
    links: [
      { label: "होम", href: "" },
      { label: "जर्नल", href: "/blog" },
      { label: "परिचय", href: "/about" },
    ],
  },
} as const;

export default function LocalizedNotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang === "hi" ? "hi" : "en";
  const t = copy[lang];

  return (
    <main className="relative isolate overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 0%, var(--ambient-glow), transparent 72%)",
        }}
      />

      <section className="mx-auto grid min-h-[36rem] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/75 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground shadow-sm backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {t.badge}
          </div>

          <h1 className="mt-8 max-w-xl font-display text-4xl font-medium leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/${lang}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t.home}
            </Link>
            <Link
              href={`/${lang}/blog`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/75 px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.journal}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <nav aria-label={t.helpful} className="mt-12 border-t border-border pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {t.helpful}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {t.links.map((item) => (
                <Link
                  key={item.label}
                  href={`/${lang}${item.href}`}
                  className="text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <aside aria-hidden="true" className="relative hidden lg:block">
          <div className="absolute -right-4 -top-7 size-28 rounded-full bg-primary/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card/85 p-7 shadow-[0_24px_80px_-48px_var(--foreground)] backdrop-blur-sm xl:p-9">
            <div className="flex items-center justify-between border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              <span>{t.note}</span>
              <span>{t.route}</span>
            </div>
            <div className="flex items-end justify-between gap-4 py-9">
              <div className="max-w-[16rem]">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                  {t.keepExploring}
                </p>
                <p className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-foreground xl:text-4xl">
                  {t.aside}
                </p>
              </div>
              <span className="font-display text-7xl font-medium leading-none tracking-[-0.08em] text-primary/75 xl:text-8xl">
                404
              </span>
            </div>
            <div className="flex items-center gap-3 border-t border-border pt-5">
              <span className="h-px flex-1 bg-border" />
              <span className="size-2 rounded-full bg-primary" />
              <span className="h-px w-12 bg-border" />
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {t.footer}
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
