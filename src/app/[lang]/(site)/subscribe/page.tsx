import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { getDictionary, getLocale } from "@/lib/i18n";
import { getLocalizedMetadata } from "@/lib/seo";

type SubscribePageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: SubscribePageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = getLocale(rawLang);
  const dict = getDictionary(lang);

  return getLocalizedMetadata({
    lang,
    path: "/subscribe",
    title: dict.newsletterLabel,
    description: dict.newsletterPageDescription,
  });
}

export default async function SubscribePage({ params }: SubscribePageProps) {
  const { lang: rawLang } = await params;
  const lang = getLocale(rawLang);
  const dict = getDictionary(lang);

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16 lg:px-8">
      <Link
        href={`/${lang}`}
        className="inline-flex items-center gap-2 rounded-full text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {dict.newsletterBackToJournal}
      </Link>

      <header className="mx-auto mt-12 max-w-3xl text-center sm:mt-16">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
          {dict.newsletterLabel}
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-foreground text-balance sm:text-5xl sm:leading-[1.1]">
          {dict.newsletterHeading}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {dict.newsletterPageDescription}
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-xl sm:mt-12">
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-8">
          <NewsletterSignup
            className="w-full"
            copy={{
              emailLabel: dict.newsletterEmailLabel,
              emailPlaceholder: dict.newsletterEmailPlaceholder,
              subscribe: dict.newsletterSubscribe,
              checking: dict.newsletterChecking,
              submitting: dict.newsletterSubmitting,
              consent: dict.newsletterConsent,
              required: dict.newsletterRequired,
              invalidEmail: dict.newsletterInvalidEmail,
              consentRequired: dict.newsletterConsentRequired,
              success: dict.newsletterSuccess,
              alreadySubscribed: dict.newsletterAlreadySubscribed,
              unavailableTitle: dict.newsletterUnavailableTitle,
              unavailable: dict.newsletterUnavailable,
              rateLimited: dict.newsletterRateLimited,
              error: dict.newsletterError,
            }}
          />
        </div>
        <p className="mx-auto mt-5 flex max-w-lg items-start justify-center gap-2 text-center text-sm leading-6 text-muted-foreground">
          <Check
            className="mt-1 h-4 w-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>{dict.newsletterPrivacy}</span>
        </p>
      </div>
    </article>
  );
}
