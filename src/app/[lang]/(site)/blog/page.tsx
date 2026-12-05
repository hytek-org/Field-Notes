import { Suspense } from "react";
import { PostSearch } from "@/components/post-search";
import { ActivityFeed } from "@/components/activity-feed";
import { getPublishedPosts } from "@/lib/posts";
import { getDictionary, getLocale, localizePost } from "@/lib/i18n";

function BlogIndexFallback() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-72 animate-pulse rounded-3xl bg-muted" />
      ))}
    </div>
  );
}

async function BlogIndexContent({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { lang } = await params;
  const { category } = await searchParams;
  const locale = getLocale(lang);
  const dict = getDictionary(locale);
  const posts = await getPublishedPosts();

  const summaries = posts.map((raw) => {
    const post = localizePost(raw, lang);
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      coverImage: post.coverImage,
      coverImageAlt: post.coverImageAlt,
      coverImageWidth: post.coverImageWidth,
      coverImageHeight: post.coverImageHeight,
      publishedAt: post.publishedAt,
      readingTimeMinutes: post.readingTimeMinutes,
      category: post.category,
    };
  });

  return (
    <>
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            {dict.theJournal}
          </span>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            {dict.blog}
          </h1>
        </div>
        <ActivityFeed />
      </div>

      <div className="mt-8">
        <PostSearch
          posts={summaries}
          lang={lang}
          placeholder={dict.search}
          initialCategory={category || "all"}
        />
      </div>
    </>
  );
}

export default function BlogIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <Suspense fallback={<BlogIndexFallback />}>
        <BlogIndexContent params={params} searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
