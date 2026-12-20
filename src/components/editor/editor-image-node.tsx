"use client";

import * as React from "react";
import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Link2,
  Maximize2,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { isSafeUrl } from "@/lib/editor-validation";

type ImageAlign = "left" | "center" | "right" | "full";
type ImageWidth = "25%" | "50%" | "75%" | "100%";

export function EditorImageNode({
  node,
  selected,
  updateAttributes,
  deleteNode,
}: NodeViewProps) {
  const src = String(node.attrs.src || "");
  const alt = String(node.attrs.alt || "");
  const title = String(node.attrs.title || "");
  const caption = String(node.attrs.caption || "");
  const align = (node.attrs.align as ImageAlign) || "center";
  const width = (node.attrs.width as ImageWidth) || "100%";

  const [editingUrl, setEditingUrl] = React.useState(false);
  const [urlDraft, setUrlDraft] = React.useState(src);
  const [urlError, setUrlError] = React.useState("");

  const applyNewUrl = () => {
    const trimmed = urlDraft.trim();
    if (!isSafeUrl(trimmed)) {
      setUrlError("Enter a valid https://, http://, or / image URL.");
      return;
    }
    setUrlError("");
    updateAttributes({ src: trimmed });
    setEditingUrl(false);
  };

  const alignClass =
    align === "left"
      ? "mr-auto"
      : align === "right"
        ? "ml-auto"
        : "mx-auto";

  const widthStyle =
    align === "full" ? { width: "100%" } : { width, maxWidth: "100%" };

  return (
    <NodeViewWrapper className="my-6">
      <figure
        style={widthStyle}
        className={cn(
          "group relative overflow-hidden rounded-3xl border bg-card transition-all",
          alignClass,
          selected
            ? "border-primary ring-2 ring-primary/25"
            : "border-border/60",
        )}
      >
        {selected && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-muted/50 px-3 py-2">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: "left", icon: AlignLeft, label: "Align left" },
                  { id: "center", icon: AlignCenter, label: "Align center" },
                  { id: "right", icon: AlignRight, label: "Align right" },
                  { id: "full", icon: Maximize2, label: "Full width" },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      updateAttributes({
                        align: item.id,
                        ...(item.id === "full" ? { width: "100%" } : {}),
                      })
                    }
                    aria-label={item.label}
                    title={item.label}
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                      align === item.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              {(["25%", "50%", "75%", "100%"] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() =>
                    updateAttributes({
                      width: w,
                      ...(w !== "100%" && align === "full"
                        ? { align: "center" }
                        : {}),
                    })
                  }
                  className={cn(
                    "h-7 rounded-full px-2 font-mono text-[10px] transition-colors",
                    width === w && align !== "full"
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {w}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setUrlDraft(src);
                  setUrlError("");
                  setEditingUrl((prev) => !prev);
                }}
                aria-label="Edit image URL"
                title="Edit image URL"
                className="inline-flex h-7 items-center gap-1 rounded-full border border-border/70 bg-background px-2.5 text-[11px] text-foreground hover:bg-muted"
              >
                <Link2 className="h-3 w-3" />
                <span>Edit URL</span>
              </button>
              <button
                type="button"
                onClick={deleteNode}
                aria-label="Delete image"
                title="Delete image"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {editingUrl && selected && (
          <div className="flex flex-wrap items-center gap-2 border-b border-border/60 bg-background px-3 py-2">
            <input
              type="url"
              value={urlDraft}
              onChange={(e) => {
                setUrlDraft(e.target.value);
                setUrlError("");
              }}
              placeholder="https://images.unsplash.com/..."
              aria-label="Image URL"
              className="h-7 flex-1 rounded-full border border-border/70 bg-card px-3 text-xs focus:border-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={applyNewUrl}
              className="h-7 rounded-full bg-foreground px-3 text-[11px] font-medium text-background"
            >
              Update
            </button>
            {urlError && (
              <p className="w-full text-[11px] text-destructive">{urlError}</p>
            )}
          </div>
        )}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          title={title}
          className="block h-auto w-full object-cover"
        />

        <div className="space-y-1.5 border-t border-border/40 bg-card px-4 py-2.5">
          <input
            type="text"
            value={caption}
            onChange={(e) => updateAttributes({ caption: e.target.value })}
            placeholder="Write an image caption (optional)..."
            aria-label="Image caption"
            className="w-full bg-transparent text-center text-xs text-muted-foreground placeholder:text-muted-foreground/50 focus:outline-none"
          />
          {selected && (
            <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
              <input
                type="text"
                value={alt}
                onChange={(e) => updateAttributes({ alt: e.target.value })}
                placeholder="Alt text for accessibility..."
                aria-label="Image alt text"
                className="h-7 rounded-full border border-border/60 bg-background px-3 text-[11px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                value={title}
                onChange={(e) => updateAttributes({ title: e.target.value })}
                placeholder="Image title attribute..."
                aria-label="Image title"
                className="h-7 rounded-full border border-border/60 bg-background px-3 text-[11px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>
          )}
        </div>
      </figure>
    </NodeViewWrapper>
  );
}
