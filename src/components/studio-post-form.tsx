"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import { Globe, ImageIcon, Tag } from "lucide-react";
import type { BlogPost, TiptapDoc } from "@/types/post";
import {
  createStudioPostAction,
  updateStudioPostAction,
  type PostFormState,
} from "@/app/[lang]/(studio)/studio/actions";
import { articleBlocksToTiptapDoc } from "@/lib/editor-serialization";
import { ArticleEditor } from "@/components/editor/article-editor";
import { EditorSaveStatus } from "@/components/editor/editor-save-status";
import { useEditorAutosave } from "@/hooks/use-editor-autosave";
import { cn } from "@/lib/utils";
import { Checkbox } from "./ui/checkbox";

const initialState: PostFormState = {
  message: "",
};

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
  const [title, setTitle] = React.useState(post?.title ?? "");
  const [subtitle, setSubtitle] = React.useState(post?.subtitle ?? "");
  const [excerpt, setExcerpt] = React.useState(post?.excerpt ?? "");

  const [hiTitle, setHiTitle] = React.useState(post?.hi?.title ?? "");
  const [hiSubtitle, setHiSubtitle] = React.useState(post?.hi?.subtitle ?? "");
  const [hiExcerpt, setHiExcerpt] = React.useState(post?.hi?.excerpt ?? "");

  const [doc, setDoc] = React.useState<TiptapDoc>(() =>
    post?.doc
      ? post.doc
      : post?.content
        ? articleBlocksToTiptapDoc(post.content)
        : { type: "doc", content: [{ type: "paragraph", content: [] }] },
  );

  const [hiDoc, setHiDoc] = React.useState<TiptapDoc>(() =>
    post?.hi?.doc
      ? post.hi.doc
      : post?.hi?.content
        ? articleBlocksToTiptapDoc(post.hi.content)
        : { type: "doc", content: [{ type: "paragraph", content: [] }] },
  );

  const [tagsText, setTagsText] = React.useState(
    post?.tags.join(", ") ?? "Next.js 16, Architecture",
  );
  const [coverUrl, setCoverUrl] = React.useState(
    post?.coverImage ??
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
  );
  const [coverError, setCoverError] = React.useState(false);
  const [status, setStatus] = React.useState<"published" | "draft">(
    post?.status ?? "published",
  );

  const parsedTags = React.useMemo(
    () =>
      tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [tagsText],
  );

  const {
    state: autosaveState,
    scheduleSave,
    retry: retryAutosave,
  } = useEditorAutosave({
    postId: post?.id,
    initialUpdatedAt: post?.updatedAt,
    enabled: isEditing,
  });

  const triggerAutosave = React.useCallback(
    (overrides?: { nextDoc?: TiptapDoc; nextHiDoc?: TiptapDoc }) => {
      if (!isEditing) return;
      scheduleSave({
        title,
        subtitle,
        excerpt,
        doc: overrides?.nextDoc ?? doc,
        hiTitle,
        hiSubtitle,
        hiExcerpt,
        hiDoc: overrides?.nextHiDoc ?? hiDoc,
      });
    },
    [
      isEditing,
      scheduleSave,
      title,
      subtitle,
      excerpt,
      doc,
      hiTitle,
      hiSubtitle,
      hiExcerpt,
      hiDoc,
    ],
  );

  const statusLabel = !isEditing
    ? status === "published"
      ? "Ready to publish"
      : "New draft"
    : status === "published"
      ? "Published"
      : "Draft";

  return (
    <form
      action={formAction}
      className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start"
    >
      <input type="hidden" name="lang" value={lang} />
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="docJson" value={JSON.stringify(doc)} />
      <input type="hidden" name="hiDocJson" value={JSON.stringify(hiDoc)} />

      {/* Primary Writing Workspace */}
      <div className="min-w-0 space-y-6">
        {/* Segmented Language Switcher + Autosave */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4">
          <div
            role="tablist"
            aria-label="Article language"
            className="inline-flex rounded-lg border border-border/70 bg-muted/40 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "en"}
              onClick={() => setActiveTab("en")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150",
                activeTab === "en"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>English (EN)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "hi"}
              onClick={() => setActiveTab("hi")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150",
                activeTab === "hi"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>हिंदी (HI)</span>
            </button>
          </div>

          {isEditing && (
            <EditorSaveStatus state={autosaveState} onRetry={retryAutosave} />
          )}
        </div>

        {/* English Composition */}
        <div className={cn("space-y-6", activeTab !== "en" && "hidden")}>
          <div className="space-y-5 border-b border-border/60 pb-6">
            <div>
              <label
                htmlFor="title"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                Headline <span className="text-primary">*</span>
              </label>
              <input
                id="title"
                name="title"
                required
                minLength={5}
                maxLength={120}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  triggerAutosave();
                }}
                placeholder="Enter a clear, compelling headline..."
                className="mt-2 w-full border-0 border-b border-border/70 bg-transparent pb-3 font-display text-2xl font-medium tracking-tight text-foreground placeholder:text-muted-foreground/45 focus:border-primary focus:outline-none sm:text-4xl"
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
                value={subtitle}
                onChange={(e) => {
                  setSubtitle(e.target.value);
                  triggerAutosave();
                }}
                placeholder="Optional editorial deck or subheadline..."
                className="mt-1.5 h-10 w-full rounded-lg border border-border/70 bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="excerpt"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                Summary / Excerpt <span className="text-primary">*</span>
              </label>
              <textarea
                id="excerpt"
                name="excerpt"
                required
                minLength={15}
                maxLength={300}
                rows={2}
                value={excerpt}
                onChange={(e) => {
                  setExcerpt(e.target.value);
                  triggerAutosave();
                }}
                placeholder="A concise 1–2 sentence summary for article cards and SEO..."
                className="mt-1.5 w-full rounded-lg border border-border/70 bg-card p-3.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
              />
              {state.fieldErrors?.excerpt && (
                <p role="alert" className="mt-2 text-xs text-destructive">
                  {state.fieldErrors.excerpt}
                </p>
              )}
            </div>
          </div>

          {state.fieldErrors?.content && (
            <p role="alert" className="text-xs text-destructive">
              {state.fieldErrors.content}
            </p>
          )}

          <ArticleEditor
            initialDoc={doc}
            placeholder="Type '/' for commands, or start writing your article..."
            onChange={(nextDoc) => {
              setDoc(nextDoc);
              triggerAutosave({ nextDoc });
            }}
          />
        </div>

        {/* Hindi Composition */}
        <div className={cn("space-y-6", activeTab !== "hi" && "hidden")}>
          <div className="space-y-5 border-b border-border/60 pb-6">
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
                value={hiTitle}
                onChange={(e) => {
                  setHiTitle(e.target.value);
                  triggerAutosave();
                }}
                placeholder="स्पष्टता के लिए डिज़ाइन..."
                className="mt-2 w-full border-0 border-b border-border/70 bg-transparent pb-3 font-display text-2xl font-medium tracking-tight text-foreground placeholder:text-muted-foreground/45 focus:border-primary focus:outline-none sm:text-4xl"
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
                value={hiSubtitle}
                onChange={(e) => {
                  setHiSubtitle(e.target.value);
                  triggerAutosave();
                }}
                placeholder="वैकल्पिक उपशीर्षक..."
                className="mt-1.5 h-10 w-full rounded-lg border border-border/70 bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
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
                rows={2}
                value={hiExcerpt}
                onChange={(e) => {
                  setHiExcerpt(e.target.value);
                  triggerAutosave();
                }}
                placeholder="लेख का संक्षिप्त सारांश..."
                className="mt-1.5 w-full rounded-lg border border-border/70 bg-card p-3.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <ArticleEditor
            initialDoc={hiDoc}
            placeholder="हिंदी में लेख लिखें या '/' दबाकर ब्लॉक जोड़ें..."
            onChange={(nextHiDoc) => {
              setHiDoc(nextHiDoc);
              triggerAutosave({ nextHiDoc });
            }}
          />
        </div>
      </div>

      {/* Unified Right-Side Publishing Inspector */}
      <aside className="lg:sticky lg:top-24">
        <div className="divide-y divide-border/70 rounded-2xl border border-border/70 bg-card">
          {/* Section A: Publishing */}
          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-medium text-foreground">
                Publishing
              </h2>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isEditing && status === "published"
                      ? "bg-primary"
                      : "bg-muted-foreground/50",
                  )}
                />
                {statusLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-lg border border-border/70 bg-muted/40 p-1">
              <button
                type="button"
                onClick={() => setStatus("published")}
                className={cn(
                  "rounded-md py-1.5 text-xs font-medium transition-colors duration-150",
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
                  "rounded-md py-1.5 text-xs font-medium transition-colors duration-150",
                  status === "draft"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Draft
              </button>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-border/60 bg-background/50 px-3.5 py-2.5 text-sm transition-colors hover:border-border">
              <span className="text-xs font-medium text-foreground">
                Feature on homepage
              </span>
              <Checkbox
                id="featured"
                name="featured"
                defaultChecked={post?.featured ?? false}
              />
            </label>

            {state.message && (
              <p role="status" className="text-xs font-medium text-destructive">
                {state.message}
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="submit"
                disabled={pending}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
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
                className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-border/70 bg-transparent px-4 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                Cancel
              </Link>
            </div>
          </div>

          {/* Section B: Taxonomy & Media */}
          <div className="space-y-5 p-6">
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
                className="mt-1.5 h-9 w-full rounded-lg border border-border/70 bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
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
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="Next.js 16, App Router"
                className="mt-1.5 h-9 w-full rounded-lg border border-border/70 bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
              {parsedTags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {parsedTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/70 bg-muted/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="coverImage"
                className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                <ImageIcon className="h-3 w-3" />
                <span>Cover Image</span>
              </label>

              <div className="mt-2 aspect-video overflow-hidden rounded-xl border border-border/70 bg-muted/40">
                {coverUrl && !coverError ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={coverUrl}
                    alt="Cover preview"
                    onError={() => setCoverError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                    No cover preview
                  </div>
                )}
              </div>

              <input
                id="coverImage"
                name="coverImage"
                type="url"
                value={coverUrl}
                onChange={(e) => {
                  setCoverUrl(e.target.value);
                  setCoverError(false);
                }}
                placeholder="https://images.unsplash.com/..."
                className="mt-2.5 h-9 w-full rounded-lg border border-border/70 bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        </div>
      </aside>
    </form>
  );
}
