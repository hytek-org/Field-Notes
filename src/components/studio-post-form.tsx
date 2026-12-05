"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import { Clock, FileText, Globe, ImageIcon, Tag } from "lucide-react";
import type { BlogPost } from "@/types/post";
import {
  createStudioPostAction,
  updateStudioPostAction,
  type PostFormState,
} from "@/app/[lang]/(studio)/studio/actions";
import { cn } from "@/lib/utils";

const initialState: PostFormState = {
  message: "",
};

function blocksToText(blocks?: BlogPost["content"]): string {
  if (!blocks) return "";
  return blocks
    .map((block) => {
      if (block.type === "paragraph" || block.type === "heading") {
        return block.text;
      }
      if (block.type === "list") {
        return block.items.join("\n");
      }
      if (block.type === "code") {
        return block.code;
      }
      if (block.type === "callout") {
        return `${block.title}: ${block.text}`;
      }
      return "";
    })
    .filter(Boolean)
    .join("\n\n");
}

export function StudioPostForm({
  lang,
  post,
}: {
  lang: string;
  post?: BlogPost;
}) {
  const isEditing = Boolean(post);
  const action = isEditing ? updateStudioPostAction : createStudioPostAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  const [activeTab, setActiveTab] = React.useState<"en" | "hi">("en");
  const [bodyText, setBodyText] = React.useState(() =>
    blocksToText(post?.content),
  );
  const [coverUrl, setCoverUrl] = React.useState(
    post?.coverImage ??
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
  );
  const [status, setStatus] = React.useState<"published" | "draft">(
    post?.status ?? "published",
  );

  const wordCount = React.useMemo(() => {
    const trimmed = bodyText.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [bodyText]);
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <form
      action={formAction}
      className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
    >
      <input type="hidden" name="lang" value={lang} />
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="status" value={status} />

      {/* Left Main Writing Canvas */}
      <div className="space-y-6 lg:col-span-8">
        {/* Language & Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("en")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200",
                activeTab === "en"
                  ? "bg-foreground text-background"
                  : "border border-border/60 bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>English (EN)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("hi")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200",
                activeTab === "hi"
                  ? "bg-foreground text-background"
                  : "border border-border/60 bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <span>हिंदी (HI)</span>
            </button>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              {wordCount} words
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {readMinutes} min read
            </span>
          </div>
        </div>

        {/* English Editor Surface */}
        <div
          className={cn(
            "space-y-6 rounded-[28px] border border-border/60 bg-card p-6 sm:p-8",
            activeTab !== "en" && "hidden",
          )}
        >
          <div>
            <label
              htmlFor="title"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Headline *
            </label>
            <input
              id="title"
              name="title"
              required
              minLength={5}
              maxLength={120}
              defaultValue={post?.title ?? ""}
              placeholder="Designing for Clarity..."
              className="mt-2 w-full border-0 border-b border-border bg-transparent pb-3 font-display text-2xl font-medium tracking-tight text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none sm:text-3xl"
            />
            {state.fieldErrors?.title && (
              <p role="alert" className="mt-2 text-xs text-destructive">
                {state.fieldErrors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="subtitle"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Subtitle
            </label>
            <input
              id="subtitle"
              name="subtitle"
              defaultValue={post?.subtitle ?? ""}
              placeholder="A brief editorial deck or subheadline..."
              className="mt-2 h-10 w-full rounded-full border border-border/70 bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="excerpt"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Summary / Excerpt *
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              required
              minLength={15}
              maxLength={300}
              rows={3}
              defaultValue={post?.excerpt ?? ""}
              placeholder="A concise 1–2 sentence summary for article cards and SEO..."
              className="mt-2 w-full rounded-2xl border border-border/70 bg-background p-4 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
            {state.fieldErrors?.excerpt && (
              <p role="alert" className="mt-2 text-xs text-destructive">
                {state.fieldErrors.excerpt}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="content"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Article Body *
            </label>
            <textarea
              id="content"
              name="content"
              required
              minLength={30}
              rows={14}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder="Write your article paragraphs separated by blank lines..."
              className="mt-2 w-full rounded-2xl border border-border/70 bg-background p-4 text-base leading-[1.8] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
            {state.fieldErrors?.content && (
              <p role="alert" className="mt-2 text-xs text-destructive">
                {state.fieldErrors.content}
              </p>
            )}
          </div>
        </div>

        {/* Hindi Editor Surface */}
        <div
          className={cn(
            "space-y-6 rounded-[28px] border border-border/60 bg-card p-6 sm:p-8",
            activeTab !== "hi" && "hidden",
          )}
        >
          <p className="border-l-2 border-primary pl-3.5 text-xs text-muted-foreground">
            Provide Hindi translations below so visitors on{" "}
            <code className="font-mono text-foreground">/hi</code> see the
            localized article.
          </p>

          <div>
            <label
              htmlFor="hiTitle"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Hindi Title (शीर्षक)
            </label>
            <input
              id="hiTitle"
              name="hiTitle"
              defaultValue={post?.hi?.title ?? ""}
              placeholder="स्पष्टता के लिए डिज़ाइन"
              className="mt-2 w-full border-0 border-b border-border bg-transparent pb-3 font-display text-2xl font-medium tracking-tight text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none sm:text-3xl"
            />
          </div>

          <div>
            <label
              htmlFor="hiSubtitle"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Hindi Subtitle (उपशीर्षक)
            </label>
            <input
              id="hiSubtitle"
              name="hiSubtitle"
              defaultValue={post?.hi?.subtitle ?? ""}
              placeholder="वैकल्पिक उपशीर्षक..."
              className="mt-2 h-10 w-full rounded-full border border-border/70 bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hiExcerpt"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Hindi Summary (सारांश)
            </label>
            <textarea
              id="hiExcerpt"
              name="hiExcerpt"
              rows={3}
              defaultValue={post?.hi?.excerpt ?? ""}
              placeholder="लेख का संक्षिप्त सारांश..."
              className="mt-2 w-full rounded-2xl border border-border/70 bg-background p-4 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hiContent"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Hindi Article Body (लेख सामग्री)
            </label>
            <textarea
              id="hiContent"
              name="hiContent"
              rows={12}
              defaultValue={blocksToText(post?.hi?.content)}
              placeholder="हिंदी में लेख के अनुच्छेद लिखें..."
              className="mt-2 w-full rounded-2xl border border-border/70 bg-background p-4 text-base leading-[1.8] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right Sticky Inspector Sidebar */}
      <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
        <div className="space-y-5 rounded-[28px] border border-border/60 bg-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-medium text-foreground">
              Publishing
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/70 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status === "published"
                    ? "bg-primary"
                    : "bg-muted-foreground/50"
                }`}
              />
              {status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-full border border-border/60 bg-muted/40 p-1">
            <button
              type="button"
              onClick={() => setStatus("published")}
              className={cn(
                "rounded-full py-1.5 text-xs font-medium transition-colors",
                status === "published"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Published
            </button>
            <button
              type="button"
              onClick={() => setStatus("draft")}
              className={cn(
                "rounded-full py-1.5 text-xs font-medium transition-colors",
                status === "draft"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Draft
            </button>
          </div>

          <label className="flex cursor-pointer items-center justify-between border-t border-border/60 pt-4 text-sm">
            <span className="font-medium text-foreground">
              Feature on homepage
            </span>
            <input
              type="checkbox"
              name="featured"
              defaultChecked={post?.featured ?? false}
              className="h-4 w-4 rounded-full border-border accent-primary"
            />
          </label>

          {state.message && (
            <p role="status" className="text-xs font-medium text-destructive">
              {state.message}
            </p>
          )}

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-10 w-full items-center justify-center rounded-full bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {pending
                ? isEditing
                  ? "Saving changes..."
                  : "Publishing..."
                : isEditing
                  ? "Save changes"
                  : status === "draft"
                    ? "Save draft"
                    : "Publish article"}
            </button>
            <Link
              href={`/${lang}/studio`}
              className="inline-flex h-9 w-full items-center justify-center rounded-full border border-border/70 bg-background px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              Cancel
            </Link>
          </div>
        </div>

        <div className="space-y-5 rounded-[28px] border border-border/60 bg-card p-6">
          <h2 className="font-display text-sm font-medium text-foreground">
            Taxonomy &amp; Media
          </h2>

          <div>
            <label
              htmlFor="categoryName"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Category
            </label>
            <input
              id="categoryName"
              name="categoryName"
              defaultValue={post?.category.name ?? "Architecture"}
              placeholder="Architecture"
              className="mt-1.5 h-9 w-full rounded-full border border-border/70 bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="tags"
              className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              <Tag className="h-3 w-3" />
              <span>Tags</span>
            </label>
            <input
              id="tags"
              name="tags"
              defaultValue={post?.tags.join(", ") ?? "Next.js 16, Architecture"}
              placeholder="Next.js 16, App Router"
              className="mt-1.5 h-9 w-full rounded-full border border-border/70 bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="coverImage"
              className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              <ImageIcon className="h-3 w-3" />
              <span>Cover Image URL</span>
            </label>
            <input
              id="coverImage"
              name="coverImage"
              type="url"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="mt-1.5 h-9 w-full rounded-full border border-border/70 bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />

            {coverUrl && (
              <div className="mt-3 aspect-[16/9] overflow-hidden rounded-2xl border border-border/60 bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverUrl}
                  alt="Cover preview"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </aside>
    </form>
  );
}
