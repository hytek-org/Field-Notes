"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useTheme } from "@/components/theme-provider";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getDictionary, getLocale } from "@/lib/i18n";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const params = useParams<{ lang?: string }>();
  const pathname = usePathname();
  const lang = getLocale(params?.lang);
  const dict = getDictionary(lang);
  const otherLang = lang === "en" ? "hi" : "en";
  const switchedPath = pathname
    ? pathname.replace(/^\/(en|hi)(?=\/|$)/, `/${otherLang}`)
    : `/${otherLang}`;

  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    {
      label: dict.home,
      href: `/${lang}`,
      active: pathname === `/${lang}` || pathname === `/${lang}/`,
    },
    {
      label: dict.blog,
      href: `/${lang}/blog`,
      active: Boolean(pathname?.startsWith(`/${lang}/blog`)),
    },
    {
      label: dict.about,
      href: `/${lang}/about`,
      active: Boolean(pathname?.startsWith(`/${lang}/about`)),
    },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-colors duration-200",
          scrolled
            ? "border-b border-border bg-background/90 backdrop-blur-md"
            : "border-b border-border/50 bg-background/80 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Editorial Wordmark */}
          <Link
            href={`/${lang}`}
            className="group flex items-center gap-3 focus-visible:outline-none"
          >
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-card">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.name}
                width={28}
                height={28}
                className="h-full w-full object-cover"
                priority
              />
            </span>
            <span className="font-display text-lg font-medium tracking-tight text-foreground">
              {siteConfig.name}
            </span>
          </Link>

          {/* Primary Horizontal Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm transition-colors",
                  item.active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                {item.active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-primary"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={switchedPath}
              aria-label={`Switch language to ${otherLang.toUpperCase()}`}
              className="inline-flex h-9 items-center justify-center rounded-full border border-border/70 bg-card px-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-all duration-200 hover:border-foreground/30 hover:bg-muted/60 hover:text-foreground"
            >
              {otherLang.toUpperCase()}
            </Link>

            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle dark or light theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition-all duration-200 hover:border-foreground/30 hover:bg-muted/60 hover:text-foreground"
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )
              ) : (
                <span className="h-4 w-4" />
              )}
            </button>

            <Link
              href={`/${lang}/studio`}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-xs font-medium text-background transition-all duration-200 hover:opacity-90"
            >
              <span>{dict.studio}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card text-foreground transition-colors hover:bg-muted/60"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background px-6 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between border-b border-border/60 py-3.5 text-base",
                  item.active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground",
                )}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ))}
            <Link
              href={`/${lang}/studio`}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>{dict.openStudio}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
