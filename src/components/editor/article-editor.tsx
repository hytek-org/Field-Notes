"use client";

import * as React from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import CharacterCount from "@tiptap/extension-character-count";
import { ChevronDown, ChevronUp } from "lucide-react";

import type { TiptapDoc } from "@/types/post";
import { extractYouTubeVideoId, isSafeUrl } from "@/lib/editor-validation";
import { CustomImage } from "@/components/editor/extensions/custom-image";
import { CustomCodeBlock } from "@/components/editor/extensions/custom-code-block";
import { CustomInlineCode } from "@/components/editor/extensions/custom-inline-code";
import { ShikiCodeHighlight } from "@/components/editor/extensions/shiki-plugin";
import {
  CustomTableCell,
  CustomTableHeader,
} from "@/components/editor/extensions/custom-table";
import { YouTubeEmbed } from "@/components/editor/extensions/youtube-embed";
import { createSlashCommandExtension } from "@/components/editor/extensions/slash-command";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { EditorBubbleMenu } from "@/components/editor/editor-bubble-menu";
import { EditorOutline } from "@/components/editor/editor-outline";
import { EditorStatisticsPanel } from "@/components/editor/editor-statistics";
import { TiptapPreview } from "@/components/tiptap-preview";
import { useEditorStatistics } from "@/hooks/use-editor-statistics";
import { useEditorOutline } from "@/hooks/use-editor-outline";

type ArticleEditorProps = {
  initialDoc: TiptapDoc;
  placeholder?: string;
  onChange: (doc: TiptapDoc) => void;
};

export function ArticleEditor({
  initialDoc,
  placeholder = "Type '/' for commands, or start writing...",
  onChange,
}: ArticleEditorProps) {
  const [previewMode, setPreviewMode] = React.useState(false);
  const [insightsOpen, setInsightsOpen] = React.useState(false);
  const [liveDoc, setLiveDoc] = React.useState<TiptapDoc>(initialDoc);

  // Image URL modal state
  const [imageModalOpen, setImageModalOpen] = React.useState(false);
  const [imageUrl, setImageUrl] = React.useState("");
  const [imageAlt, setImageAlt] = React.useState("");
  const [imageCaption, setImageCaption] = React.useState("");
  const [imageError, setImageError] = React.useState("");

  // Link modal state
  const [linkModalOpen, setLinkModalOpen] = React.useState(false);
  const [linkUrl, setLinkUrl] = React.useState("");
  const [linkText, setLinkText] = React.useState("");
  const [linkError, setLinkError] = React.useState("");

  // YouTube modal state
  const [ytModalOpen, setYtModalOpen] = React.useState(false);
  const [ytUrl, setYtUrl] = React.useState("");
  const [ytError, setYtError] = React.useState("");

  const onChangeRef = React.useRef(onChange);
  const toolbarRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const editor = useEditor({
    immediatelyRender: false,
    content: initialDoc,
    extensions: [
      StarterKit.configure({
        code: false,
        codeBlock: false,
        link: false,
        underline: false,
        heading: { levels: [1, 2, 3, 4, 5, 6] },
      }),
      CustomInlineCode,
      Underline,
      Subscript,
      Superscript,
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder }),
      CharacterCount,
      TaskList,
      TaskItem.configure({ nested: true }),
      Table.configure({ resizable: true }),
      TableRow,
      CustomTableHeader,
      CustomTableCell,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer nofollow",
          target: "_blank",
        },
        validate: (href) => isSafeUrl(href),
      }),
      CustomImage,
      CustomCodeBlock,
      ShikiCodeHighlight,
      YouTubeEmbed,
      createSlashCommandExtension(),
    ],
    editorProps: {
      attributes: {
        class:
          "prose prose-neutral dark:prose-invert max-w-none min-h-[460px] focus:outline-none prose-headings:font-display prose-headings:font-medium prose-p:leading-[1.8] prose-a:text-primary prose-blockquote:border-l-primary",
      },
    },
    onUpdate: ({ editor: ed }) => {
      const next = ed.getJSON() as TiptapDoc;
      setLiveDoc(next);
      onChangeRef.current(next);
    },
  });

  React.useEffect(() => {
    if (!editor || !toolbarRef.current) return;

    const toolbar = toolbarRef.current;
    const updateScrollInsets = () => {
      const top = Math.ceil(64 + toolbar.getBoundingClientRect().height + 12);
      const scrollInsets = { top, right: 0, bottom: 0, left: 0 };
      editor.setOptions({
        editorProps: {
          ...(editor.options.editorProps ?? {}),
          scrollThreshold: scrollInsets,
          scrollMargin: scrollInsets,
        },
      });
    };

    updateScrollInsets();
    const observer = new ResizeObserver(updateScrollInsets);
    observer.observe(toolbar);
    return () => observer.disconnect();
  }, [editor]);

  const openImageModal = React.useCallback(() => {
    setImageUrl("");
    setImageAlt("");
    setImageCaption("");
    setImageError("");
    setImageModalOpen(true);
  }, []);

  const openLinkModal = React.useCallback(() => {
    if (!editor) return;
    const prevHref = (editor.getAttributes("link").href as string) || "";
    const { from, to } = editor.state.selection;
    const selectedText = editor.state.doc.textBetween(from, to, " ");
    setLinkUrl(prevHref);
    setLinkText(selectedText);
    setLinkError("");
    setLinkModalOpen(true);
  }, [editor]);

  const openYouTubeModal = React.useCallback(() => {
    setYtUrl("");
    setYtError("");
    setYtModalOpen(true);
  }, []);

  React.useEffect(() => {
    const onSlashAction = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === "image") openImageModal();
      else if (detail === "link") openLinkModal();
      else if (detail === "youtube") openYouTubeModal();
    };
    window.addEventListener("field-notes-slash-action", onSlashAction);
    return () =>
      window.removeEventListener("field-notes-slash-action", onSlashAction);
  }, [openImageModal, openLinkModal, openYouTubeModal]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (editor?.isFocused) {
          e.preventDefault();
          openLinkModal();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editor, openLinkModal]);

  const applyImage = () => {
    if (!editor) return;
    const trimmed = imageUrl.trim();
    if (!isSafeUrl(trimmed)) {
      setImageError("Please enter a valid https://, http://, or / image URL.");
      return;
    }
    editor
      .chain()
      .focus()
      .insertContent({
        type: "image",
        attrs: {
          src: trimmed,
          alt: imageAlt.trim(),
          caption: imageCaption.trim(),
          align: "center",
          width: "100%",
        },
      })
      .run();
    setImageModalOpen(false);
  };

  const applyLink = () => {
    if (!editor) return;
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().unsetLink().run();
      setLinkModalOpen(false);
      return;
    }
    if (!isSafeUrl(trimmed)) {
      setLinkError("Only http://, https://, mailto:, or / paths are allowed.");
      return;
    }

    const { from, to } = editor.state.selection;
    if (from === to && linkText.trim()) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: linkText.trim(),
          marks: [{ type: "link", attrs: { href: trimmed } }],
        })
        .run();
    } else {
      editor.chain().focus().setLink({ href: trimmed }).run();
    }
    setLinkModalOpen(false);
  };

  const applyYouTube = () => {
    if (!editor) return;
    const id = extractYouTubeVideoId(ytUrl);
    if (!id) {
      setYtError("Please enter a valid youtube.com or youtu.be URL.");
      return;
    }
    editor.chain().focus().setYouTubeVideo({ src: ytUrl }).run();
    setYtModalOpen(false);
  };

  const stats = useEditorStatistics(editor);
  const { items: outlineItems, activePos, jumpToHeading } =
    useEditorOutline(editor);

  return (
    <div className="overflow-clip rounded-2xl border border-border/70 bg-card">
      <EditorToolbar
        editor={editor}
        toolbarRef={toolbarRef}
        onOpenImagePicker={openImageModal}
        onOpenLinkModal={openLinkModal}
        onOpenYouTubeModal={openYouTubeModal}
        previewMode={previewMode}
        onTogglePreview={() => {
          const next = !previewMode;
          if (editor) {
            setLiveDoc(editor.getJSON() as TiptapDoc);
            editor.setEditable(!next);
          }
          setPreviewMode(next);
        }}
      />

      {/* Full-Width Centered Writing Canvas */}
      <div className="px-5 py-8 sm:px-10 sm:py-10">
        <div className="mx-auto max-w-190">
          <div className={previewMode ? "hidden" : undefined}>
            <EditorBubbleMenu
              editor={editor}
              onOpenLinkModal={openLinkModal}
            />
            <EditorContent editor={editor} />
          </div>

          {previewMode && (
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  Live Article Preview
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewMode(false);
                    editor?.setEditable(true);
                  }}
                  className="rounded-lg border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
                >
                  Back to Editor
                </button>
              </div>
              <TiptapPreview doc={liveDoc} />
            </div>
          )}
        </div>
      </div>

      {/* Collapsible Writing Insights Bar (Outline & Statistics) */}
      <div className="border-t border-border/60 bg-muted/20">
        <button
          type="button"
          onClick={() => setInsightsOpen((prev) => !prev)}
          aria-expanded={insightsOpen}
          className="flex w-full items-center justify-between px-6 py-3 text-left text-xs text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
        >
          <span className="font-mono">
            {stats.words} words · {stats.readingTimeMinutes} min read ·{" "}
            {stats.headings} headings
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <span>Outline &amp; Stats</span>
            {insightsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </span>
        </button>

        {insightsOpen && (
          <div className="grid grid-cols-1 gap-8 border-t border-border/60 px-6 py-5 md:grid-cols-2">
            <EditorOutline
              items={outlineItems}
              activePos={activePos}
              onSelect={jumpToHeading}
            />
            <EditorStatisticsPanel stats={stats} />
          </div>
        )}
      </div>

      {/* Image URL Modal */}
      {imageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Insert image by URL"
            className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-popover p-6 shadow-2xl"
          >
            <h3 className="font-display text-base font-medium text-foreground">
              Insert Image by URL
            </h3>
            <div>
              <label
                htmlFor="editor-img-url"
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                Image URL *
              </label>
              <input
                id="editor-img-url"
                type="url"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  setImageError("");
                }}
                placeholder="https://images.unsplash.com/..."
                className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-img-alt"
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                Alt Text (optional)
              </label>
              <input
                id="editor-img-alt"
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe the image for accessibility"
                className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-img-caption"
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                Caption (optional)
              </label>
              <input
                id="editor-img-caption"
                type="text"
                value={imageCaption}
                onChange={(e) => setImageCaption(e.target.value)}
                placeholder="Optional figure caption"
                className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            {imageError && (
              <p className="text-xs text-destructive">{imageError}</p>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                className="rounded-lg border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyImage}
                className="rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background hover:opacity-90"
              >
                Insert Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Insert or edit link"
            className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-popover p-6 shadow-2xl"
          >
            <h3 className="font-display text-base font-medium text-foreground">
              Insert or Edit Link
            </h3>
            <div>
              <label
                htmlFor="editor-link-url"
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                URL
              </label>
              <input
                id="editor-link-url"
                type="url"
                value={linkUrl}
                onChange={(e) => {
                  setLinkUrl(e.target.value);
                  setLinkError("");
                }}
                placeholder="https://example.com"
                className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-link-text"
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                Display Text (optional)
              </label>
              <input
                id="editor-link-text"
                type="text"
                value={linkText}
                onChange={(e) => setLinkText(e.target.value)}
                placeholder="Link label"
                className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            {linkError && (
              <p className="text-xs text-destructive">{linkError}</p>
            )}
            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              {editor?.isActive("link") && (
                <button
                  type="button"
                  onClick={() => {
                    editor.chain().focus().unsetLink().run();
                    setLinkModalOpen(false);
                  }}
                  className="mr-auto rounded-lg px-3 py-1.5 text-xs text-destructive hover:bg-destructive/10"
                >
                  Remove link
                </button>
              )}
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="rounded-lg border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyLink}
                className="rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background hover:opacity-90"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* YouTube Modal */}
      {ytModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Embed YouTube video"
            className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-popover p-6 shadow-2xl"
          >
            <h3 className="font-display text-base font-medium text-foreground">
              Embed YouTube Video
            </h3>
            <div>
              <label
                htmlFor="editor-yt-url"
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                YouTube URL
              </label>
              <input
                id="editor-yt-url"
                type="url"
                value={ytUrl}
                onChange={(e) => {
                  setYtUrl(e.target.value);
                  setYtError("");
                }}
                placeholder="https://www.youtube.com/watch?v=..."
                className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            {ytError && <p className="text-xs text-destructive">{ytError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setYtModalOpen(false)}
                className="rounded-lg border border-border px-4 py-2 text-xs font-medium hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyYouTube}
                className="rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background hover:opacity-90"
              >
                Embed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
