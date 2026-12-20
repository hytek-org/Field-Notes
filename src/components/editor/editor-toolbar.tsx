"use client";

import * as React from "react";
import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  CheckSquare,
  Code,
  Code2,
  Eye,
  ImageIcon,
  Indent,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  MoreHorizontal,
  Outdent,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Subscript,
  Superscript,
  Table,
  Underline,
  Undo2,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SUPPORTED_LANGUAGE_OPTIONS,
  resolveSupportedLanguage,
} from "@/lib/code-language";
import {
  TableContextBar,
  TableInsertPicker,
} from "@/components/editor/editor-table-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type EditorToolbarProps = {
  editor: Editor | null;
  toolbarRef: React.Ref<HTMLDivElement>;
  onOpenImagePicker: () => void;
  onOpenLinkModal: () => void;
  onOpenYouTubeModal: () => void;
  previewMode: boolean;
  onTogglePreview: () => void;
};

const TEXT_COLORS = [
  { label: "Default", value: "" },
  { label: "Teal", value: "#0f766e" },
  { label: "Slate", value: "#475569" },
  { label: "Amber", value: "#b45309" },
  { label: "Rose", value: "#be123c" },
];

const HIGHLIGHT_COLORS = [
  { label: "None", value: "" },
  { label: "Sand", value: "#fef3c7" },
  { label: "Mint", value: "#d1fae5" },
  { label: "Sky", value: "#e0f2fe" },
  { label: "Rose", value: "#ffe4e6" },
];

function ToolbarButton({
  active,
  disabled,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35",
        active
          ? "bg-foreground text-background"
          : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Divider() {
  return (
    <span className="mx-1 h-4 w-px shrink-0 bg-border/80" aria-hidden="true" />
  );
}

export function EditorToolbar({
  editor,
  toolbarRef,
  onOpenImagePicker,
  onOpenLinkModal,
  onOpenYouTubeModal,
  previewMode,
  onTogglePreview,
}: EditorToolbarProps) {
  const [tableMenuOpen, setTableMenuOpen] = React.useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = React.useState(false);

  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      const ed = ctx.editor;
      if (!ed) {
        return {
          canUndo: false,
          canRedo: false,
          headingLevel: 0,
          isBold: false,
          isItalic: false,
          isUnderline: false,
          isStrike: false,
          isCode: false,
          codeLang: "text",
          isSubscript: false,
          isSuperscript: false,
          textColor: "",
          highlightColor: "",
          textAlign: "left",
          isBulletList: false,
          isOrderedList: false,
          isTaskList: false,
          canSink: false,
          canLift: false,
          isBlockquote: false,
          isCodeBlock: false,
          isLink: false,
          isTable: false,
          canMerge: false,
          canSplit: false,
          cellBg: "",
        };
      }
      const headingLevel =
        [1, 2, 3, 4, 5, 6].find((lvl) =>
          ed.isActive("heading", { level: lvl }),
        ) ?? 0;
      const textAlign = ed.isActive({ textAlign: "center" })
        ? "center"
        : ed.isActive({ textAlign: "right" })
          ? "right"
          : ed.isActive({ textAlign: "justify" })
            ? "justify"
            : "left";
      return {
        canUndo: ed.can().undo(),
        canRedo: ed.can().redo(),
        headingLevel,
        isBold: ed.isActive("bold"),
        isItalic: ed.isActive("italic"),
        isUnderline: ed.isActive("underline"),
        isStrike: ed.isActive("strike"),
        isCode: ed.isActive("code"),
        codeLang:
          (ed.state.storedMarks?.find((m) => m.type.name === "code")?.attrs
            .language as string | undefined) ??
          (ed.getAttributes("code").language as string | undefined) ??
          "text",
        isSubscript: ed.isActive("subscript"),
        isSuperscript: ed.isActive("superscript"),
        textColor:
          (ed.getAttributes("textStyle").color as string | undefined) ?? "",
        highlightColor:
          (ed.getAttributes("highlight").color as string | undefined) ?? "",
        textAlign,
        isBulletList: ed.isActive("bulletList"),
        isOrderedList: ed.isActive("orderedList"),
        isTaskList: ed.isActive("taskList"),
        canSink: ed.can().sinkListItem("listItem"),
        canLift: ed.can().liftListItem("listItem"),
        isBlockquote: ed.isActive("blockquote"),
        isCodeBlock: ed.isActive("codeBlock"),
        isLink: ed.isActive("link"),
        isTable: ed.isActive("table"),
        canMerge: ed.can().mergeCells(),
        canSplit: ed.can().splitCell(),
        cellBg:
          (ed.getAttributes("tableCell").backgroundColor as
            | string
            | undefined) ??
          (ed.getAttributes("tableHeader").backgroundColor as
            | string
            | undefined) ??
          "",
      };
    },
  });

  if (!editor || !editorState) return null;

  const handleHeadingChange = (value: string) => {
    if (value === "paragraph") {
      editor.chain().focus().setParagraph().run();
      return;
    }
    const level = Number(value) as 1 | 2 | 3 | 4 | 5 | 6;
    editor.chain().focus().setHeading({ level }).run();
  };

  const inTable = editorState.isTable;

  return (
    <div
      ref={toolbarRef}
      role="toolbar"
      aria-label="Formatting toolbar"
      className="sticky top-16 z-30 border-b border-border/70 bg-card/95 px-4 py-2.5 backdrop-blur-md sm:px-6"
    >
      <div className="flex flex-wrap items-center gap-0.5">
        {/* 1. Undo / Redo */}
        <ToolbarButton
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          label="Undo (Ctrl+Z)"
        >
          <Undo2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          label="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 className="h-4 w-4" />
        </ToolbarButton>

        <Divider />

        {/* 2. Paragraph & Heading Style */}
        <Select
          value={
            editorState.headingLevel
              ? String(editorState.headingLevel)
              : "paragraph"
          }
          onValueChange={(value) => {
            if (value) handleHeadingChange(value);
          }}
        >
          <SelectTrigger
            aria-label="Paragraph or heading style"
            className="h-8 w-fit rounded-lg px-3 text-xs font-medium text-foreground hover:border-foreground/30"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="paragraph">Paragraph</SelectItem>
            <SelectItem value="1">Heading 1</SelectItem>
            <SelectItem value="2">Heading 2</SelectItem>
            <SelectItem value="3">Heading 3</SelectItem>
            <SelectItem value="4">Heading 4</SelectItem>
            <SelectItem value="5">Heading 5</SelectItem>
            <SelectItem value="6">Heading 6</SelectItem>
          </SelectContent>
        </Select>

        <Divider />

        {/* 3. Text Formatting */}
        <ToolbarButton
          active={editorState.isBold}
          onClick={() => editor.chain().focus().toggleBold().run()}
          label="Bold (Ctrl+B)"
        >
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isItalic}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          label="Italic (Ctrl+I)"
        >
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isUnderline}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          label="Underline (Ctrl+U)"
        >
          <Underline className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isStrike}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          label="Strikethrough"
        >
          <Strikethrough className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isCode}
          onClick={() => editor.chain().focus().toggleCode().run()}
          label="Inline code"
        >
          <Code className="h-4 w-4" />
        </ToolbarButton>
        {editorState.isCode && (
          <Select
            value={resolveSupportedLanguage(editorState.codeLang)}
            onValueChange={(value) =>
              editor
                .chain()
                .focus()
                .setMark("code", {
                  language: resolveSupportedLanguage(value ?? "text"),
                })
                .run()
            }
          >
            <SelectTrigger
              aria-label="Inline code language"
              className="mx-1 h-8 w-fit rounded-lg px-2 font-mono text-[11px] text-foreground"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SUPPORTED_LANGUAGE_OPTIONS.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Divider />

        {/* 4. Lists */}
        <ToolbarButton
          active={editorState.isBulletList}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          label="Bullet list"
        >
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isOrderedList}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          label="Numbered list"
        >
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isTaskList}
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          label="Task list"
        >
          <CheckSquare className="h-4 w-4" />
        </ToolbarButton>

        <Divider />

        {/* 5. Blocks & Media */}
        <ToolbarButton
          active={editorState.isBlockquote}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          label="Blockquote"
        >
          <Quote className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isCodeBlock}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          label="Code block"
        >
          <Code2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          active={editorState.isLink}
          onClick={onOpenLinkModal}
          label="Insert or edit link (Ctrl+K)"
        >
          <Link2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={onOpenImagePicker}
          label="Insert image by URL"
        >
          <ImageIcon className="h-4 w-4" />
        </ToolbarButton>

        <div className="relative">
          <ToolbarButton
            active={inTable || tableMenuOpen}
            onClick={() => {
              setMoreMenuOpen(false);
              setTableMenuOpen((prev) => !prev);
            }}
            label="Insert table"
          >
            <Table className="h-4 w-4" />
          </ToolbarButton>
          <TableInsertPicker
            editor={editor}
            open={tableMenuOpen}
            onClose={() => setTableMenuOpen(false)}
          />
        </div>

        {/* 6. Secondary Formatting & Insertions Overflow Popover */}
        <div className="relative">
          <ToolbarButton
            active={moreMenuOpen}
            onClick={() => {
              setTableMenuOpen(false);
              setMoreMenuOpen((prev) => !prev);
            }}
            label="More formatting & insert options"
          >
            <MoreHorizontal className="h-4 w-4" />
          </ToolbarButton>

          {moreMenuOpen && (
            <div
              role="dialog"
              aria-label="More formatting options"
              className="absolute right-0 top-full z-50 mt-2 w-72 space-y-3 rounded-2xl border border-border bg-popover p-3.5 shadow-xl"
            >
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Alignment &amp; Indentation
                </p>
                <div className="flex items-center gap-1">
                  <ToolbarButton
                    active={editorState.textAlign === "left"}
                    onClick={() =>
                      editor.chain().focus().setTextAlign("left").run()
                    }
                    label="Align left"
                  >
                    <AlignLeft className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <ToolbarButton
                    active={editorState.textAlign === "center"}
                    onClick={() =>
                      editor.chain().focus().setTextAlign("center").run()
                    }
                    label="Align center"
                  >
                    <AlignCenter className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <ToolbarButton
                    active={editorState.textAlign === "right"}
                    onClick={() =>
                      editor.chain().focus().setTextAlign("right").run()
                    }
                    label="Align right"
                  >
                    <AlignRight className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <ToolbarButton
                    active={editorState.textAlign === "justify"}
                    onClick={() =>
                      editor.chain().focus().setTextAlign("justify").run()
                    }
                    label="Justify"
                  >
                    <AlignJustify className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <Divider />
                  <ToolbarButton
                    onClick={() =>
                      editor.chain().focus().sinkListItem("listItem").run()
                    }
                    disabled={!editorState.canSink}
                    label="Indent list item"
                  >
                    <Indent className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <ToolbarButton
                    onClick={() =>
                      editor.chain().focus().liftListItem("listItem").run()
                    }
                    disabled={!editorState.canLift}
                    label="Outdent list item"
                  >
                    <Outdent className="h-3.5 w-3.5" />
                  </ToolbarButton>
                </div>
              </div>

              <div className="border-t border-border/60 pt-2.5">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Script, Color &amp; Highlight
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <ToolbarButton
                    active={editorState.isSubscript}
                    onClick={() =>
                      editor.chain().focus().toggleSubscript().run()
                    }
                    label="Subscript"
                  >
                    <Subscript className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <ToolbarButton
                    active={editorState.isSuperscript}
                    onClick={() =>
                      editor.chain().focus().toggleSuperscript().run()
                    }
                    label="Superscript"
                  >
                    <Superscript className="h-3.5 w-3.5" />
                  </ToolbarButton>
                  <ToolbarButton
                    onClick={() =>
                      editor.chain().focus().unsetAllMarks().run()
                    }
                    label="Clear formatting"
                  >
                    <RemoveFormatting className="h-3.5 w-3.5" />
                  </ToolbarButton>

                  <Select
                    value={editorState.textColor || "default"}
                    onValueChange={(value) => {
                      const color = value === "default" ? "" : value;
                      if (!color) {
                        editor.chain().focus().unsetColor().run();
                      } else {
                        editor.chain().focus().setColor(color).run();
                      }
                    }}
                  >
                    <SelectTrigger
                      aria-label="Text color"
                      className="h-7 w-fit rounded-lg px-2 text-[11px] text-foreground"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TEXT_COLORS.map((c) => (
                        <SelectItem key={c.label} value={c.value || "default"}>
                          {c.value ? `Text: ${c.label}` : "Text: Default"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={editorState.highlightColor || "default"}
                    onValueChange={(value) => {
                      const color = value === "default" ? "" : value;
                      if (!color) {
                        editor.chain().focus().unsetHighlight().run();
                      } else {
                        editor.chain().focus().toggleHighlight({ color }).run();
                      }
                    }}
                  >
                    <SelectTrigger
                      aria-label="Highlight color"
                      className="h-7 w-fit rounded-lg px-2 text-[11px] text-foreground"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {HIGHLIGHT_COLORS.map((c) => (
                        <SelectItem key={c.label} value={c.value || "default"}>
                          {c.value ? `Mark: ${c.label}` : "No Mark"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border-t border-border/60 pt-2.5">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Insert
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      editor.chain().focus().setHorizontalRule().run();
                      setMoreMenuOpen(false);
                    }}
                    className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-background text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <Minus className="h-3.5 w-3.5" />
                    <span>Divider</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreMenuOpen(false);
                      onOpenYouTubeModal();
                    }}
                    className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-background text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>YouTube</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 7. Preview Toggle */}
        <button
          type="button"
          onClick={onTogglePreview}
          aria-pressed={previewMode}
          className={cn(
            "ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150",
            previewMode
              ? "border-foreground bg-foreground text-background"
              : "border-border/70 bg-background text-foreground hover:bg-muted",
          )}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>{previewMode ? "Back to Edit" : "Preview"}</span>
        </button>
      </div>

      {/* Contextual Table Bar */}
      {inTable && (
        <TableContextBar
          editor={editor}
          canMerge={editorState.canMerge}
          canSplit={editorState.canSplit}
          cellBg={editorState.cellBg}
        />
      )}
    </div>
  );
}
