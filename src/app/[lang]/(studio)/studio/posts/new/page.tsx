import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StudioPostForm } from "@/components/studio-post-form";
import { requireEditor } from "@/lib/dal";
import { getDictionary, getLocale } from "@/lib/i18n";

export const instant = false;

function NewPostFallback() {
  return (
    <div className="space-y-4">
      <div className="h-9 w-56 animate-pulse rounded-2xl bg-muted" />
      <div className="h-96 w-full max-w-3xl animate-pulse rounded-3xl bg-muted/50" />
    </div>
  );
}

async function NewPostContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = getLocale(lang);
  const dict = getDictionary(locale);
  await requireEditor(lang);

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
          {dict.createArticle}{" "}
          <span className="font-serif italic font-normal text-foreground/85">
            {dict.createArticleItalic}
          </span>
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {dict.createArticleDescription}
        </p>
      </div>

      <StudioPostForm lang={lang} />
    </section>
  );
}

export default function NewPostPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<NewPostFallback />}>
      <NewPostContent params={params} />
    </Suspense>
  );
}
