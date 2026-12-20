"use client";

import * as React from "react";
import type { Editor, Range } from "@tiptap/core";
import {
  CheckSquare,
  Code2,
  Heading1,
  Heading2,
  Heading3,
  ImageIcon,
  Link2,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Table,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type SlashCommandItem = {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  icon: React.ComponentType<{ className?: string }>;
  action: (props: {
    editor: Editor;
    range: Range;
    openImagePicker?: () => void;
    openLinkModal?: () => void;
    openYouTubeModal?: () => void;
  }) => void;
};

export const SLASH_COMMANDS: SlashCommandItem[] = [
  {
    id: "paragraph",
    title: "Paragraph",
    description: "Plain body text",
    keywords: ["paragraph", "text", "p"],
    icon: Pilcrow,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setParagraph().run(),
  },
  {
    id: "heading1",
    title: "Heading 1",
    description: "Large section heading",
    keywords: ["heading1", "h1", "title"],
    icon: Heading1,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setHeading({ level: 1 }).run(),
  },
  {
    id: "heading2",
    title: "Heading 2",
    description: "Medium section heading",
    keywords: ["heading2", "h2", "subtitle"],
    icon: Heading2,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setHeading({ level: 2 }).run(),
  },
  {
    id: "heading3",
    title: "Heading 3",
    description: "Subsection heading",
    keywords: ["heading3", "h3"],
    icon: Heading3,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setHeading({ level: 3 }).run(),
  },
  {
    id: "bulletlist",
    title: "Bullet List",
    description: "Unordered list",
    keywords: ["bulletlist", "ul", "list"],
    icon: List,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleBulletList().run(),
  },
  {
    id: "numberedlist",
    title: "Numbered List",
    description: "Ordered list",
    keywords: ["numberedlist", "ol", "ordered"],
    icon: ListOrdered,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleOrderedList().run(),
  },
  {
    id: "tasklist",
    title: "Task List",
    description: "Interactive checklist",
    keywords: ["tasklist", "todo", "checkbox"],
    icon: CheckSquare,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleTaskList().run(),
  },
  {
    id: "blockquote",
    title: "Blockquote",
    description: "Editorial quote or callout",
    keywords: ["blockquote", "quote"],
    icon: Quote,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleBlockquote().run(),
  },
  {
    id: "code",
    title: "Code Block",
    description: "Syntax-highlighted snippet",
    keywords: ["code", "codeblock", "pre"],
    icon: Code2,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleCodeBlock().run(),
  },
  {
    id: "image",
    title: "Image",
    description: "Upload or insert an image",
    keywords: ["image", "img", "photo"],
    icon: ImageIcon,
    action: ({ editor, range, openImagePicker }) => {
      editor.chain().focus().deleteRange(range).run();
      openImagePicker?.();
    },
  },
  {
    id: "table",
    title: "Table",
    description: "Insert a 3x3 table",
    keywords: ["table", "grid"],
    icon: Table,
    action: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
        .run(),
  },
  {
    id: "divider",
    title: "Divider",
    description: "Horizontal section rule",
    keywords: ["divider", "hr", "line"],
    icon: Minus,
    action: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setHorizontalRule().run(),
  },
  {
    id: "youtube",
    title: "YouTube Video",
    description: "Embed a YouTube video",
    keywords: ["youtube", "video", "embed"],
    icon: Video,
    action: ({ editor, range, openYouTubeModal }) => {
      editor.chain().focus().deleteRange(range).run();
      openYouTubeModal?.();
    },
  },
  {
    id: "link",
    title: "Link",
    description: "Insert a hyperlink",
    keywords: ["link", "url", "href"],
    icon: Link2,
    action: ({ editor, range, openLinkModal }) => {
      editor.chain().focus().deleteRange(range).run();
      openLinkModal?.();
    },
  },
];

export type SlashMenuHandle = {
  onKeyDown: (event: KeyboardEvent) => boolean;
};

type EditorSlashMenuProps = {
  items: SlashCommandItem[];
  command: (item: SlashCommandItem) => void;
};

export const EditorSlashMenu = React.forwardRef<
  SlashMenuHandle,
  EditorSlashMenuProps
>(function EditorSlashMenu({ items, command }, ref) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const safeIndex = items.length > 0 ? selectedIndex % items.length : 0;

  React.useImperativeHandle(
    ref,
    () => ({
      onKeyDown: (event: KeyboardEvent) => {
        if (items.length === 0) return false;
        if (event.key === "ArrowUp") {
          setSelectedIndex((prev) => (prev + items.length - 1) % items.length);
          return true;
        }
        if (event.key === "ArrowDown") {
          setSelectedIndex((prev) => (prev + 1) % items.length);
          return true;
        }
        if (event.key === "Enter") {
          const item = items[safeIndex];
          if (item) command(item);
          return true;
        }
        return false;
      },
    }),
    [items, safeIndex, command],
  );

  if (items.length === 0) {
    return (
      <div className="w-64 rounded-2xl border border-border/70 bg-popover p-3 text-xs text-muted-foreground shadow-xl">
        No matching commands.
      </div>
    );
  }

  return (
    <div
      role="listbox"
      aria-label="Insert block"
      className="max-h-72 w-72 overflow-y-auto rounded-2xl border border-border/70 bg-popover p-1.5 shadow-xl"
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const isSelected = idx === safeIndex;
        return (
          <button
            key={item.id}
            type="button"
            role="option"
            aria-selected={isSelected}
            onClick={() => command(item)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors",
              isSelected
                ? "bg-muted text-foreground"
                : "text-foreground/85 hover:bg-muted/60",
            )}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-muted-foreground">
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium">{item.title}</span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {item.description}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
});
