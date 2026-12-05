import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Edit3, Eye, Plus, Trash2 } from "lucide-react";
import { listAllPosts } from "@/lib/posts-repository";
import { requireEditor } from "@/lib/dal";
import { getDictionary, getLocale, localizePost } from "@/lib/i18n";
import {
  deletePostAction,
  togglePostStatusAction,
} from "@/app/[lang]/(studio)/studio/actions";

export const instant = false;

function StudioFallback() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-64 animate-pulse rounded-2xl bg-muted" />
      <div className="h-64 w-full animate-pulse rounded-3xl bg-muted/50" />
    </div>
  );
}

async function StudioDashboardContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  await requireEditor(lang);
  const dict = getDictionary(getLocale(lang));
  const posts = await listAllPosts();
  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.length - publishedCount;

  return (
    <section className="space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Field Notes
          </span>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {dict.editorialStudio}
          </h1>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            {posts.length} {dict.totalArticles} · {publishedCount}{" "}
            {dict.published} · {draftCount} {dict.drafts}
          </p>
        </div>

        <Link
          href={`/${lang}/studio/posts/new`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{dict.newArticle}</span>
        </Link>
      </div>

      {/* Editorial Queue */}
      <div className="divide-y divide-border border-b border-border">
        {posts.map((raw) => {
          const post = localizePost(raw, lang);
          const isPublished = post.status === "published";
          return (
            <div
              key={post.id}
              className="flex flex-col justify-between gap-5 py-6 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPublished
                          ? "bg-primary"
                          : "bg-muted-foreground/50"
                      }`}
                    />
                    {isPublished ? dict.published : dict.draft}
                  </span>
                  <span className="text-border">·</span>
                  <span className="text-muted-foreground">
                    {post.category.name}
                  </span>
                  <span className="text-border">·</span>
                  <span className="text-muted-foreground">
                    {post.readingTimeMinutes} {dict.minRead}
                  </span>
                </div>

                <h2 className="mt-2 truncate font-display text-lg font-medium text-foreground">
                  {post.title}
                </h2>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isPublished && (
                  <Link
                    href={`/${lang}/blog/${post.slug}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border/70 bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{dict.view}</span>
                    <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                  </Link>
                )}

                <Link
                  href={`/${lang}/studio/posts/${post.id}/edit`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border/70 bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>{dict.edit}</span>
                </Link>

                <form action={togglePostStatusAction}>
                  <input type="hidden" name="lang" value={lang} />
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    className="inline-flex h-8 items-center rounded-full border border-border/70 bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {isPublished ? dict.unpublish : dict.publish}
                  </button>
                </form>

                <form action={deletePostAction}>
                  <input type="hidden" name="lang" value={lang} />
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    aria-label={`Delete ${post.title}`}
                    className="inline-flex h-8 items-center gap-1 rounded-full border border-transparent px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{dict.delete}</span>
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function StudioPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<StudioFallback />}>
      <StudioDashboardContent params={params} />
    </Suspense>
  );
}
