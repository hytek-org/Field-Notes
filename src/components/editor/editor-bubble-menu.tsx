"use client";

import type { Editor } from "@tiptap/core";
import { BubbleMenu } from "@tiptap/react/menus";
import {
  Bold,
  Code,
  Highlighter,
  Italic,
  Link2,
  Strikethrough,
  Underline,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function EditorBubbleMenu({
  editor,
  onOpenLinkModal,
}: {
  editor: Editor | null;
  onOpenLinkModal: () => void;
}) {
  if (!editor) return null;

  const buttons = [
    {
      label: "Bold",
      icon: Bold,
      active: editor.isActive("bold"),
      onClick: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "Italic",
      icon: Italic,
      active: editor.isActive("italic"),
      onClick: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: "Underline",
      icon: Underline,
      active: editor.isActive("underline"),
      onClick: () => editor.chain().focus().toggleUnderline().run(),
    },
    {
      label: "Strikethrough",
      icon: Strikethrough,
      active: editor.isActive("strike"),
      onClick: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      label: "Inline code",
      icon: Code,
      active: editor.isActive("code"),
      onClick: () => editor.chain().focus().toggleCode().run(),
    },
    {
      label: "Highlight",
      icon: Highlighter,
      active: editor.isActive("highlight"),
      onClick: () =>
        editor.chain().focus().toggleHighlight({ color: "#fef3c7" }).run(),
    },
    {
      label: "Link",
      icon: Link2,
      active: editor.isActive("link"),
      onClick: onOpenLinkModal,
    },
  ];

  return (
    <BubbleMenu
      editor={editor}
      shouldShow={({ editor: ed, state }) => {
        if (state.selection.empty) return false;
        if (ed.isActive("codeBlock") || ed.isActive("image")) return false;
        return true;
      }}
      className="flex items-center gap-0.5 rounded-full border border-border/80 bg-popover p-1 shadow-xl"
    >
      {buttons.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.label}
            type="button"
            onClick={btn.onClick}
            aria-label={btn.label}
            aria-pressed={btn.active}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors",
              btn.active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </BubbleMenu>
  );
}
