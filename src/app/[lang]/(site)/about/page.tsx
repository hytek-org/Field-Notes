import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, getLocale } from "@/lib/i18n";
import { getLocalizedMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = getLocale(rawLang);
  const dict = getDictionary(lang);

  return getLocalizedMetadata({
    lang,
    path: "/about",
    title: dict.about,
    description: dict.aboutPageP1,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(getLocale(lang));

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <header className="max-w-[68ch] border-b border-border pb-10">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
          {dict.aboutPageBadge}
        </span>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-foreground text-balance sm:text-5xl sm:leading-[1.1]">
          {dict.aboutPageTitle1}{" "}
          <span className="font-serif italic font-normal text-foreground/85">
            {dict.aboutPageTitleItalic}
          </span>{" "}
          {dict.aboutPageTitle2}
        </h1>
      </header>

      <div className="mt-10 max-w-[68ch] space-y-6 text-base leading-[1.8] text-foreground/85 sm:text-lg">
        <p>{dict.aboutPageP1}</p>
        <p className="text-muted-foreground">{dict.aboutPageP2}</p>
      </div>

      <div className="mt-12 grid max-w-[68ch] grid-cols-1 gap-6 border-t border-border pt-10 sm:grid-cols-2">
        <div>
          <div className="font-display text-2xl font-medium text-foreground">
            EN / HI
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {dict.aboutStat1Desc}
          </p>
        </div>
        <div>
          <div className="font-display text-2xl font-medium text-foreground">
            RSC + DAL
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {dict.aboutStat2Desc}
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href={`/${lang}/blog`}
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          <span>{dict.browseJournal}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={`/${lang}/studio`}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <span>{dict.editorialStudio}</span>
        </Link>
      </div>
    </article>
  );
}
