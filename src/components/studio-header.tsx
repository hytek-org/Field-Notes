"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { ArrowUpRight, PenLine } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Sun, Moon } from "lucide-react";
import * as React from "react";
import { getDictionary, getLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function StudioHeader() {
  const params = useParams<{ lang?: string }>();
  const pathname = usePathname();
  const lang = getLocale(params?.lang);
  const dict = getDictionary(lang);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDashboard = pathname === `/${lang}/studio`;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href={`/${lang}/studio`} className="flex items-center gap-2.5">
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
          <span className="text-border">/</span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {dict.editorialStudio}
          </span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href={`/${lang}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
          >
            <span>{dict.publicSite}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href={`/${lang}/studio`}
            className={cn(
              "hidden sm:inline-flex text-sm transition-colors",
              isDashboard
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {dict.studio}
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
            href={`/${lang}/studio/posts/new`}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-xs font-medium text-background transition-all duration-200 hover:opacity-90"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>{dict.newArticle}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
