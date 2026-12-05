import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/post";
import { getDictionary, getLocale } from "@/lib/i18n";

export type PostSummary = Pick<
  BlogPost,
  | "id"
  | "slug"
  | "title"
  | "excerpt"
  | "author"
  | "coverImage"
  | "coverImageAlt"
  | "coverImageWidth"
  | "coverImageHeight"
  | "publishedAt"
  | "readingTimeMinutes"
  | "category"
>;

type PostCardProps = {
  post: PostSummary;
  lang: string;
};

export function PostCard({ post, lang }: PostCardProps) {
  const dict = getDictionary(getLocale(lang));
  const formattedDate = new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
  }).format(new Date(post.publishedAt));

  return (
    <article className="group flex flex-col">
      <Link
        href={`/${lang}/blog/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-muted"
      >
        <Image
          src={post.coverImage}
          alt={post.coverImageAlt || post.title}
          width={post.coverImageWidth || 1600}
          height={post.coverImageHeight || 900}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="text-primary">{post.category.name}</span>
            <span>·</span>
            <time dateTime={post.publishedAt}>{formattedDate}</time>
          </div>

          <h2 className="mt-2 font-display text-xl font-medium tracking-tight text-foreground text-balance">
            <Link
              href={`/${lang}/blog/${post.slug}`}
              className="transition-colors hover:text-primary"
            >
              {post.title}
            </Link>
          </h2>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
          <span>{post.author}</span>
          <span className="font-mono">
            {post.readingTimeMinutes} {dict.minRead}
          </span>
        </div>
      </div>
    </article>
  );
}
