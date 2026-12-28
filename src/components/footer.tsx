"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { getDictionary, getLocale } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { NewsletterFooterSignup } from "@/components/newsletter-footer-signup";

export function Footer() {
  const params = useParams<{ lang?: string }>();
  const pathname = usePathname();
  const lang = getLocale(params?.lang);
  const dict = getDictionary(lang);
  const isSubscribePage = pathname === `/${lang}/subscribe`;

  const columns = [
    {
      heading: dict.journal,
      links: [
        { label: dict.home, href: `/${lang}` },
        { label: dict.blog, href: `/${lang}/blog` },
        { label: dict.about, href: `/${lang}/about` },
        { label: dict.editorialStudio, href: `/${lang}/studio` },
      ],
    },
    {
      heading: "Editions",
      links: [
        { label: "English (/en)", href: "/en" },
        { label: "हिंदी (/hi)", href: "/hi" },
        { label: "Sitemap", href: "/sitemap.xml" },
        { label: "Posts API", href: "/api/posts" },
      ],
    },
    {
      heading: "Connect",
      links: [
        { label: dict.newsletterSubscribe, href: `/${lang}/subscribe` },
        { label: dict.legalLink, href: `/${lang}/legal` },
        ...(siteConfig.social.github
          ? [{ label: "GitHub", href: siteConfig.social.github }]
          : []),
        ...(siteConfig.social.twitter
          ? [{ label: "X (Twitter)", href: siteConfig.social.twitter }]
          : []),
      ],
    },
  ].filter((column) => column.links.length > 0);

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href={`/${lang}`} className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-card">
                <Image
                  src={siteConfig.logo}
                  alt={siteConfig.name}
                  width={28}
                  height={28}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-base font-medium tracking-tight text-foreground">
                {siteConfig.name}
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>

            {isSubscribePage ? null : (
              <NewsletterFooterSignup
                className="mt-8 max-w-md"
                label={dict.newsletterLabel}
                emailLabel={dict.newsletterEmailLabel}
                placeholder={dict.newsletterEmailPlaceholder}
                subscribe={dict.newsletterSubscribe}
                requiredMessage={dict.newsletterRequired}
                invalidMessage={dict.newsletterInvalidEmail}
                unavailableMessage={dict.newsletterUnavailable}
              />
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8 text-xs text-muted-foreground">
          © {siteConfig.name}. {dict.copyright} {siteConfig.author}
        </div>
      </div>
    </footer>
  );
}
