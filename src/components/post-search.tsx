"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { PostCard, type PostSummary } from "@/components/post-card";
import { getDictionary, getLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PostSearchProps = {
  posts: PostSummary[];
  lang: string;
  placeholder?: string;
  initialCategory?: string;
  pageSize?: number;
};

export function PostSearch({
  posts,
  lang,
  placeholder = "Search by title, summary, or category...",
  initialCategory = "all",
  pageSize = 3,
}: PostSearchProps) {
  const dict = getDictionary(getLocale(lang));
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState(initialCategory);
  const [currentPage, setCurrentPage] = React.useState(1);
  const topRef = React.useRef<HTMLElement>(null);

  const categories = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const post of posts) {
      map.set(post.category.slug, post.category.name);
    }
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const filteredPosts = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "all" || post.category.slug === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.name.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [posts, query, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, filteredPosts.length);
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={topRef} className="space-y-10 scroll-mt-24">
      {/* Category Tabs + Search Input */}
      <div className="flex flex-col gap-6 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setCurrentPage(1);
            }}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200",
              activeCategory === "all"
                ? "bg-foreground text-background"
                : "border border-border/60 bg-card text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {lang === "hi" ? "सभी" : "All"}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveCategory(cat.slug);
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200",
                activeCategory === cat.slug
                  ? "bg-foreground text-background"
                  : "border border-border/60 bg-card text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full max-w-md">
            <label htmlFor="post-search" className="sr-only">
              Search articles
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="post-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder={placeholder}
              className="h-11 w-full rounded-full border border-border/70 bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {filteredPosts.length > 0 && (
            <p className="font-mono text-xs text-muted-foreground">
              {dict.showing} {startIndex + 1}–{endIndex} {dict.of}{" "}
              {filteredPosts.length} {dict.articles}
            </p>
          )}
        </div>
      </div>

      {/* Article Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {paginatedPosts.map((post) => (
            <PostCard key={post.id} post={post} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-border/60 bg-card p-12 text-center">
          <p className="text-sm text-muted-foreground">
            {lang === "hi"
              ? `"${query}" के लिए कोई लेख नहीं मिला।`
              : `No matching articles found for "${query}".`}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
              setCurrentPage(1);
            }}
            className="mt-4 text-xs font-medium text-primary underline underline-offset-4"
          >
            {lang === "hi" ? "फ़िल्टर रीसेट करें" : "Reset filters"}
          </button>
        </div>
      )}

      {/* Editorial Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row"
        >
          <span className="font-mono text-xs text-muted-foreground">
            {dict.pageLabel} {safePage} {dict.of} {totalPages}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{dict.previous}</span>
            </button>

            <div className="flex items-center gap-1 px-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => {
                  const isActive = page === safePage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => goToPage(page)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-medium transition-all duration-200",
                        isActive
                          ? "bg-foreground text-background"
                          : "border border-border/70 bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {page}
                    </button>
                  );
                },
              )}
            </div>

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <span>{dict.next}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
