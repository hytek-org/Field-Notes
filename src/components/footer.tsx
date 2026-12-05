"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getDictionary, getLocale } from "@/lib/i18n";

export function Footer() {
  const params = useParams<{ lang?: string }>();
  const lang = getLocale(params?.lang);
  const dict = getDictionary(lang);

  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(dict.newsletterError);
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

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
        { label: "RSS / Sitemap", href: "/sitemap.xml" },
        { label: "Posts API", href: "/api/posts" },
      ],
    },
    {
      heading: "Connect",
      links: [
        {
          label: "hello@fieldnotes.studio",
          href: "mailto:hello@fieldnotes.studio",
        },
        { label: "X (Twitter)", href: "https://x.com" },
        { label: "GitHub", href: "https://github.com" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Masthead & Newsletter */}
          <div className="lg:col-span-5">
            <Link href={`/${lang}`} className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-card">
                <Image
                  src="/images/logo.png"
                  alt="Field Notes"
                  width={28}
                  height={28}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-base font-medium tracking-tight text-foreground">
                Field Notes
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {dict.footerDesc}
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-8 max-w-sm"
              noValidate
            >
              <label
                htmlFor="footer-newsletter"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
              >
                {dict.newsletterLabel}
              </label>
              <div className="mt-2.5 flex items-center gap-2 rounded-full border border-border/70 bg-card px-4 py-1 focus-within:border-primary transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder={dict.newsletterPlaceholder}
                  className="h-9 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/70 text-foreground transition-colors hover:bg-muted"
                >
                  {submitted ? (
                    <Check className="h-4 w-4 text-primary" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {error && (
                <p className="mt-2 text-xs text-destructive">{error}</p>
              )}
              {submitted && (
                <p className="mt-2 text-xs text-primary">
                  {dict.newsletterSuccess}
                </p>
              )}
            </form>
          </div>

          {/* Directory Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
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

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{dict.copyright}</p>
          <div className="flex items-center gap-6">
            <Link
              href={`/${lang}/about`}
              className="transition-colors hover:text-foreground"
            >
              {dict.privacy}
            </Link>
            <Link
              href={`/${lang}/about`}
              className="transition-colors hover:text-foreground"
            >
              {dict.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
