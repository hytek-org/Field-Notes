"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const copy = {
  en: {
    eyebrow: "404 / Journal",
    title: "This article is no longer here.",
    description: "It may have moved, been removed, or not been published yet.",
    action: "Return to the journal",
  },
  hi: {
    eyebrow: "404 / जर्नल",
    title: "यह लेख अब यहां उपलब्ध नहीं है।",
    description:
      "हो सकता है इसे हटाया गया हो, स्थानांतरित किया गया हो या अभी प्रकाशित न हुआ हो।",
    action: "जर्नल पर वापस जाएं",
  },
} as const;

export default function ArticleNotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang === "hi" ? "hi" : "en";
  const t = copy[lang];

  return (
    <section className="mx-auto grid min-h-[28rem] max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
          {t.eyebrow}
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight text-balance text-foreground sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
          {t.description}
        </p>
        <Link
          href={`/${lang}/blog`}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.action}
        </Link>
      </div>
      <div
        aria-hidden="true"
        className="hidden border-l border-border pl-10 font-display text-[9rem] font-medium leading-none tracking-[-0.1em] text-primary/15 lg:block"
      >
        404
      </div>
    </section>
  );
}
