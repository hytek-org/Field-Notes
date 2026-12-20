import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleBlocks } from "@/components/article-blocks";
import { getPublishedPost, getPublishedPosts } from "@/lib/posts";
import { localizePost, getDictionary, getLocale } from "@/lib/i18n";

type ArticlePageProps = {
  params: Promise<{ lang: string; slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPublishedPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const rawPost = await getPublishedPost(slug);

  if (!rawPost) {
    return {
      title: "Article not found",
    };
  }

  const post = localizePost(rawPost, lang);
  const articlePath = `/${lang}/blog/${post.slug}`;

  return {
    title: lang === "hi" ? post.title : post.seo.title || post.title,
    description:
      lang === "hi" ? post.excerpt : post.seo.description || post.excerpt,
    keywords: post.seo.keywords,
    alternates: {
      canonical: articlePath,
    },
    openGraph: {
      title: lang === "hi" ? post.title : post.seo.title || post.title,
      description:
        lang === "hi" ? post.excerpt : post.seo.description || post.excerpt,
      type: "article",
      url: articlePath,
      images: [post.coverImage],
    },
  };
}

function ArticleFallback() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-4 w-32 animate-pulse rounded-full bg-muted" />
      <div className="mt-8 h-12 w-3/4 animate-pulse rounded-2xl bg-muted" />
      <div className="mt-4 h-6 w-full animate-pulse rounded-2xl bg-muted" />
      <div className="mt-10 aspect-video w-full animate-pulse rounded-[28px] bg-muted" />
    </div>
  );
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const [rawPost, allRawPosts] = await Promise.all([
    getPublishedPost(slug),
    getPublishedPosts(),
  ]);

  if (!rawPost) {
    notFound();
  }

  const post = localizePost(rawPost, lang);
  const allPosts = allRawPosts.map((p) => localizePost(p, lang));
  const dict = getDictionary(getLocale(lang));

  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost =
    currentIndex > 0 ? allPosts[currentIndex - 1] : undefined;
  const nextPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : undefined;

  const relatedPosts = post.relatedPostSlugs
    .map((s) => allPosts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 2);

  const formattedDate = new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
  }).format(new Date(post.publishedAt));

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link
          href={`/${lang}/blog`}
          className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.backToArticles}</span>
        </Link>
        <span className="text-border">/</span>
        <Link
          href={`/${lang}/blog?category=${encodeURIComponent(post.category.slug)}`}
          className="text-primary hover:underline underline-offset-4"
        >
          {post.category.name}
        </Link>
      </nav>

      {/* Editorial Header */}
      <header className="mt-8 max-w-[68ch]">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted-foreground">
          <time dateTime={post.publishedAt}>{formattedDate}</time>
          <span>·</span>
          <span>
            {post.readingTimeMinutes} {dict.minRead}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl sm:leading-[1.1]">
          {post.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {post.subtitle || post.excerpt}
        </p>

        <div className="mt-8 flex items-center gap-3 border-t border-border pt-5 text-sm">
          <span className="font-medium text-foreground">{post.author}</span>
          <span className="text-border">·</span>
          <span className="text-muted-foreground">{post.authorRole}</span>
        </div>
      </header>

      {/* Hero Media */}
      <figure className="mt-10">
        <div className="relative aspect-video w-full overflow-hidden rounded-[28px] bg-muted">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt || post.title}
            width={post.coverImageWidth || 1600}
            height={post.coverImageHeight || 900}
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="h-full w-full object-cover"
          />
        </div>
        {(post.coverImageAlt || post.coverImageSource) && (
          <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground">
            <span>{post.coverImageAlt}</span>
            {post.coverImageSource && <span>{post.coverImageSource}</span>}
          </figcaption>
        )}
      </figure>

      {/* Article Body */}
      <div className="mt-12">
        <ArticleBlocks blocks={post.content} doc={post.doc} />
      </div>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="mt-14 max-w-[68ch] border-t border-border pt-6">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border/60 bg-card px-3.5 py-1 font-mono text-[11px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Previous / Next Navigation */}
      {(prevPost || nextPost) && (
        <nav
          aria-label="Article navigation"
          className="mt-14 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2"
        >
          {prevPost ? (
            <Link
              href={`/${lang}/blog/${prevPost.slug}`}
              className="group flex flex-col gap-1.5"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <ArrowLeft className="h-3 w-3" />
                <span>{dict.previous}</span>
              </span>
              <span className="font-display text-base font-medium text-foreground transition-colors group-hover:text-primary">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPost && (
            <Link
              href={`/${lang}/blog/${nextPost.slug}`}
              className="group flex flex-col items-start gap-1.5 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span>{dict.next}</span>
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="font-display text-base font-medium text-foreground transition-colors group-hover:text-primary">
                {nextPost.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-border pt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {lang === "hi" ? "संबंधित लेख" : "Related Reading"}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {relatedPosts.map((rel) => (
              <article key={rel.id} className="group">
                <span className="font-mono text-xs text-primary">
                  {rel.category.name}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-medium text-foreground">
                  <Link
                    href={`/${lang}/blog/${rel.slug}`}
                    className="transition-colors group-hover:text-primary"
                  >
                    {rel.title}
                  </Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                  {rel.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}
