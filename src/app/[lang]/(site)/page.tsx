import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/posts";
import { getDictionary, getLocale, localizePost } from "@/lib/i18n";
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
    path: "",
    title: dict.heroBadge,
    description: dict.heroDesc,
  });
}

function EditorialSkeleton() {
  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="aspect-16/10 animate-pulse rounded-[28px] bg-muted lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <div className="h-4 w-24 animate-pulse rounded-full bg-muted" />
          <div className="h-10 w-full animate-pulse rounded-2xl bg-muted" />
          <div className="h-24 w-full animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="h-72 animate-pulse rounded-3xl bg-muted" />
        <div className="h-72 animate-pulse rounded-3xl bg-muted" />
      </div>
    </div>
  );
}

async function EditorialHomeContent({ lang }: { lang: string }) {
  const locale = getLocale(lang);
  const dict = getDictionary(locale);
  const rawPosts = await getPublishedPosts();
  const posts = rawPosts.map((p) => localizePost(p, lang));

  if (posts.length === 0) {
    return null;
  }

  const featured = posts.filter((p) => p.featured);
  const leadPost = featured[0] ?? posts[0];
  const secondaryFeatured = featured
    .filter((p) => p.id !== leadPost.id)
    .slice(0, 2);
  const usedIds = new Set([leadPost.id, ...secondaryFeatured.map((p) => p.id)]);
  const latestPosts = posts.filter((p) => !usedIds.has(p.id)).slice(0, 4);

  const categories = Array.from(
    new Map(posts.map((p) => [p.category.slug, p.category])).values(),
  );

const formatDate = (iso: string) => {
  const locale = Intl.DateTimeFormat.supportedLocalesOf([lang]).length
    ? lang
    : "en";

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
  }).format(new Date(iso));
};

  return (
    <div className="space-y-20 md:space-y-28">
      {/* 1. Lead Feature Story — Asymmetric Split */}
      <section aria-labelledby="lead-story-heading">
        <article className="group grid grid-cols-1 items-center gap-8 border-t border-border pt-10 lg:grid-cols-12 lg:gap-12">
          <Link
            href={`/${lang}/blog/${leadPost.slug}`}
            className="relative aspect-16/10 w-full overflow-hidden rounded-[28px] bg-muted lg:col-span-7"
          >
            <Image
              src={leadPost.coverImage}
              alt={leadPost.coverImageAlt || leadPost.title}
              width={leadPost.coverImageWidth || 1600}
              height={leadPost.coverImageHeight || 900}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </Link>

          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-primary">
              <span>{leadPost.category.name}</span>
              <span className="text-border">/</span>
              <time
                dateTime={leadPost.publishedAt}
                className="text-muted-foreground"
              >
                {formatDate(leadPost.publishedAt)}
              </time>
            </div>

            <h2
              id="lead-story-heading"
              className="mt-4 font-display text-2xl font-medium tracking-tight text-foreground text-balance sm:text-3xl lg:text-4xl lg:leading-[1.15]"
            >
              <Link
                href={`/${lang}/blog/${leadPost.slug}`}
                className="transition-colors hover:text-primary"
              >
                {leadPost.title}
              </Link>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {leadPost.excerpt}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
              <span>
                {leadPost.author} · {leadPost.readingTimeMinutes} {dict.minRead}
              </span>
              <Link
                href={`/${lang}/blog/${leadPost.slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
              >
                <span>{dict.readArticle}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* 2. Curated Featured Selections — 2-Column Editorial Grid */}
      {secondaryFeatured.length > 0 && (
        <section aria-labelledby="featured-selections-heading">
          <div className="flex items-baseline justify-between border-b border-border pb-4">
            <h2
              id="featured-selections-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              {lang === "hi" ? "चुनिंदा लेख" : "Selected Essays"}
            </h2>
            <Link
              href={`/${lang}/blog`}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-primary"
            >
              <span>{dict.exploreAll}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
            {secondaryFeatured.map((post) => (
              <article key={post.id} className="group flex flex-col">
                <Link
                  href={`/${lang}/blog/${post.slug}`}
                  className="relative aspect-16/10 w-full overflow-hidden rounded-3xl bg-muted"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverImageAlt || post.title}
                    width={post.coverImageWidth || 1600}
                    height={post.coverImageHeight || 900}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                  />
                </Link>

                <div className="mt-5 flex items-center gap-2.5 font-mono text-xs text-muted-foreground">
                  <span className="text-primary">{post.category.name}</span>
                  <span>·</span>
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                  <span>·</span>
                  <span>
                    {post.readingTimeMinutes} {dict.minRead}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-medium tracking-tight text-foreground text-balance sm:text-2xl">
                  <Link
                    href={`/${lang}/blog/${post.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Latest Dispatches — Hairline-Divided Editorial List */}
      {latestPosts.length > 0 && (
        <section aria-labelledby="latest-dispatches-heading">
          <div className="flex items-baseline justify-between border-b border-border pb-4">
            <h2
              id="latest-dispatches-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              {dict.latestFromJournal}
            </h2>
            <Link
              href={`/${lang}/blog`}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-primary"
            >
              <span>{dict.exploreAll}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className="group grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground md:col-span-3">
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                  <span>·</span>
                  <span className="text-primary">{post.category.name}</span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-lg font-medium tracking-tight text-foreground sm:text-xl">
                    <Link
                      href={`/${lang}/blog/${post.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
                  <span className="font-mono text-xs text-muted-foreground">
                    {post.readingTimeMinutes} {dict.minRead}
                  </span>
                  <Link
                    href={`/${lang}/blog/${post.slug}`}
                    aria-label={`${dict.readArticle}: ${post.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition-all duration-200 group-hover:border-foreground/30 group-hover:bg-muted/60 group-hover:text-foreground"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 4. Topic Discovery & Editorial Studio Invitation */}
      <section className="grid grid-cols-1 gap-12 border-t border-border pt-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {lang === "hi" ? "विषय और श्रेणियां" : "Topics & Disciplines"}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            {lang === "hi"
              ? "सॉफ़्टवेयर आर्किटेक्चर, रेंडरिंग, सुरक्षा और प्रदर्शन पर केंद्रित लेख खोजें।"
              : "Explore essays organized across systems architecture, rendering boundaries, security, and web performance."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${lang}/blog?category=${encodeURIComponent(cat.slug)}`}
                className="rounded-full border border-border/60 bg-card px-4 py-2 text-xs font-medium text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-secondary/60 hover:text-primary"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[28px] border border-border/60 bg-card p-8 lg:col-span-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {dict.editorialStudio}
            </span>
            <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-foreground">
              {lang === "hi"
                ? "संपादकीय स्टूडियो में लिखें और प्रकाशित करें।"
                : "Write, validate, and publish from the Editorial Studio."}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {lang === "hi"
                ? "अंग्रेज़ी और हिंदी में ड्राफ्ट प्रबंधित करें और तुरंत जर्नल में प्रकाशित करें।"
                : "Manage drafts, compose bilingual English and Hindi articles, and publish directly to the journal."}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href={`/${lang}/studio`}
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium text-background transition-all duration-200 hover:opacity-90"
            >
              <span>{dict.openStudio}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/${lang}/about`}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {dict.about} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(getLocale(lang));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      {/* Editorial Masthead */}
      <header className="max-w-4xl pb-12 md:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
          {dict.heroBadge}
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-foreground text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
          {dict.heroTitle}{" "}
          <span className="font-serif italic font-normal text-foreground/85">
            {dict.heroTitleItalic}
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {dict.heroDesc}
        </p>
      </header>

      <Suspense fallback={<EditorialSkeleton />}>
        <EditorialHomeContent lang={lang} />
      </Suspense>
    </div>
  );
}
