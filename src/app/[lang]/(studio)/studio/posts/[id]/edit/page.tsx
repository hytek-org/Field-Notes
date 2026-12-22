import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { findPostById } from "@/lib/posts-repository";
import { requireEditor } from "@/lib/dal";
import { getDictionary, getLocale } from "@/lib/i18n";
import { StudioPostForm } from "@/components/studio-post-form";

export const instant = false;

function EditPostFallback() {
  return (
    <div className="space-y-4">
      <div className="h-9 w-48 animate-pulse rounded-2xl bg-muted" />
      <div className="h-96 w-full max-w-3xl animate-pulse rounded-3xl bg-muted/50" />
    </div>
  );
}

async function EditPostContent({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const locale = getLocale(lang);
  const dict = getDictionary(locale);
  await requireEditor(lang);
  const post = await findPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <section>
      <Link
        href={`/${lang}/studio`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{dict.backToStudio}</span>
      </Link>

      <div className="mt-4">
        <h1 className="font-display text-3xl font-medium tracking-tight text-foreground text-balance sm:text-4xl">
          {dict.editArticle}{" "}
          <span className="font-serif italic font-normal text-foreground/85">
            {dict.article}
          </span>
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {dict.updateArticleDescription} &ldquo;
          {locale === "hi" && post.hi?.title ? post.hi.title : post.title}&rdquo;.
        </p>
      </div>

      <StudioPostForm lang={lang} post={post} />
    </section>
  );
}

export default function EditPostPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  return (
    <Suspense fallback={<EditPostFallback />}>
      <EditPostContent params={params} />
    </Suspense>
  );
}
