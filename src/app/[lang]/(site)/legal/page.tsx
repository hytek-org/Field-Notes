import type { Metadata } from "next";
import { LegalPageTabs } from "@/components/legal-page-tabs";
import { siteConfig } from "@/config/site";
import { legalContent } from "@/lib/legal-content";
import { getLocale } from "@/lib/i18n";
import { getLocalizedMetadata } from "@/lib/seo";

type LegalPageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = getLocale(rawLang);
  const content = legalContent[lang];

  return getLocalizedMetadata({
    lang,
    path: "/legal",
    title: content.title,
    description: content.introduction,
  });
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { lang: rawLang } = await params;
  const lang = getLocale(rawLang);
  const content = legalContent[lang];

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16 lg:px-8">
      <header className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
          {content.eyebrow}
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-foreground text-balance sm:text-5xl sm:leading-[1.1]">
          {content.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {content.introduction}
        </p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          {content.updated}
        </p>
      </header>

      <aside className="mx-auto mt-8 max-w-4xl rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:mt-10 sm:p-6">
        <h2 className="text-sm font-semibold text-foreground">
          {content.reviewNoteTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {content.reviewNote}
        </p>
      </aside>

      <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
        <LegalPageTabs content={content} contactEmail={siteConfig.contactEmail} />
      </div>
    </article>
  );
}
