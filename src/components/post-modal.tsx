import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/types/post";
import { ArticleBlocks } from "@/components/article-blocks";

type PostModalProps = {
  post: BlogPost;
  lang: string;
};

export function PostModal({ post, lang }: PostModalProps) {
  const formattedDate = new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
  }).format(new Date(post.publishedAt));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <section
        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-background p-6 shadow-2xl sm:p-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-4">
          <div className="text-xs font-mono text-muted-foreground">
            {post.category.name} · {formattedDate}
          </div>
          <Link
            href={`/${lang}/blog`}
            aria-label="Close preview"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border/80 bg-card text-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Link>
        </div>

        <h2
          id="modal-title"
          className="mt-6 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          {post.title}
        </h2>
        <p className="mt-2 text-base text-muted-foreground">{post.excerpt}</p>

        <div className="mt-8">
          <ArticleBlocks blocks={post.content.slice(0, 4)} />
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-6">
          <span className="text-xs text-muted-foreground">By {post.author}</span>
          <Link
            href={`/${lang}/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:opacity-90"
          >
            <span>Open full article</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
