"use client";

import * as React from "react";
import type { Editor } from "@tiptap/core";
import {
  ArrowDownToLine,
  ArrowLeftToLine,
  ArrowRightToLine,
  ArrowUpToLine,
  Columns3,
  Combine,
  Rows3,
  Split,
  Table as TableIcon,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CELL_TINTS = [
  { label: "Default", value: "" },
  { label: "Subtle", value: "rgba(148, 163, 184, 0.14)" },
  { label: "Teal", value: "rgba(13, 148, 136, 0.14)" },
  { label: "Amber", value: "rgba(217, 119, 6, 0.14)" },
];

export function TableInsertPicker({
  editor,
  open,
  onClose,
}: {
  editor: Editor;
  open: boolean;
  onClose: () => void;
}) {
  const [hoverRows, setHoverRows] = React.useState(3);
  const [hoverCols, setHoverCols] = React.useState(3);
  const [withHeader, setWithHeader] = React.useState(true);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Insert table"
      className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-border/70 bg-popover p-3.5 shadow-xl"
    >
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">Insert Table</span>
        <span className="font-mono text-[11px] text-primary">
          {hoverRows} × {hoverCols}
        </span>
      </div>

      <div
        className="grid grid-cols-6 gap-1"
        onMouseLeave={() => {
          setHoverRows(3);
          setHoverCols(3);
        }}
      >
        {Array.from({ length: 36 }, (_, i) => {
          const r = Math.floor(i / 6) + 1;
          const c = (i % 6) + 1;
          const active = r <= hoverRows && c <= hoverCols;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Insert ${r} by ${c} table`}
              onMouseEnter={() => {
                setHoverRows(r);
                setHoverCols(c);
              }}
              onClick={() => {
                editor
                  .chain()
                  .focus()
                  .insertTable({
                    rows: r,
                    cols: c,
                    withHeaderRow: withHeader,
                  })
                  .run();
                onClose();
              }}
              className={cn(
                "h-6 w-full rounded-sm border transition-colors",
                active
                  ? "border-primary bg-primary/20"
                  : "border-border/70 bg-background hover:border-foreground/30",
              )}
            />
          );
        })}
      </div>

      <label className="mt-3 flex cursor-pointer items-center justify-between border-t border-border/60 pt-2.5 text-xs text-muted-foreground">
        <span>Include header row</span>
        <input
          type="checkbox"
          checked={withHeader}
          onChange={(e) => setWithHeader(e.target.checked)}
          className="h-3.5 w-3.5 rounded accent-primary"
        />
      </label>
    </div>
  );
}

export function TableContextBar({
  editor,
  canMerge,
  canSplit,
  cellBg,
}: {
  editor: Editor;
  canMerge: boolean;
  canSplit: boolean;
  cellBg: string;
}) {

  const btnCls =
    "inline-flex h-7 items-center gap-1 rounded-full border border-border/70 bg-background px-2.5 text-[11px] font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40";

  return (
    <div
      role="toolbar"
      aria-label="Table editing controls"
      className="mt-1.5 flex w-full flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5"
    >
      <span className="inline-flex items-center gap-1 px-2 font-mono text-[10px] uppercase tracking-wider text-primary">
        <TableIcon className="h-3 w-3" />
        <span>Table</span>
      </span>

      <button
        type="button"
        onClick={() => editor.chain().focus().addRowBefore().run()}
        title="Add row above"
        className={btnCls}
      >
        <ArrowUpToLine className="h-3 w-3" />
        <span>Row Above</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().addRowAfter().run()}
        title="Add row below"
        className={btnCls}
      >
        <ArrowDownToLine className="h-3 w-3" />
        <span>Row Below</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteRow().run()}
        title="Delete row"
        className={btnCls}
      >
        <Rows3 className="h-3 w-3" />
        <span>Del Row</span>
      </button>

      <span className="mx-0.5 h-4 w-px bg-border/70" aria-hidden="true" />

      <button
        type="button"
        onClick={() => editor.chain().focus().addColumnBefore().run()}
        title="Add column before"
        className={btnCls}
      >
        <ArrowLeftToLine className="h-3 w-3" />
        <span>Col Left</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().addColumnAfter().run()}
        title="Add column after"
        className={btnCls}
      >
        <ArrowRightToLine className="h-3 w-3" />
        <span>Col Right</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteColumn().run()}
        title="Delete column"
        className={btnCls}
      >
        <Columns3 className="h-3 w-3" />
        <span>Del Col</span>
      </button>

      <span className="mx-0.5 h-4 w-px bg-border/70" aria-hidden="true" />

      <button
        type="button"
        disabled={!canMerge}
        onClick={() => editor.chain().focus().mergeCells().run()}
        title="Merge selected cells"
        className={btnCls}
      >
        <Combine className="h-3 w-3" />
        <span>Merge</span>
      </button>

      <button
        type="button"
        disabled={!canSplit}
        onClick={() => editor.chain().focus().splitCell().run()}
        title="Split cell"
        className={btnCls}
      >
        <Split className="h-3 w-3" />
        <span>Split</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeaderRow().run()}
        title="Toggle header row"
        className={btnCls}
      >
        Header Row
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeaderColumn().run()}
        title="Toggle header column"
        className={btnCls}
      >
        Header Col
      </button>

      <Select
        value={cellBg || "default"}
        onValueChange={(value) => {
          const val = value === "default" ? null : value;
          editor.chain().focus().setCellAttribute("backgroundColor", val).run();
        }}
      >
        <SelectTrigger
          aria-label="Cell background tint"
          className="h-7 w-fit rounded-full px-2.5 text-[11px] text-foreground"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {CELL_TINTS.map((t) => (
            <SelectItem key={t.label} value={t.value || "default"}>
              {t.value ? `Cell: ${t.label}` : "Cell Tint"}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteTable().run()}
        title="Delete table"
        className="ml-auto inline-flex h-7 items-center gap-1 rounded-full border border-destructive/30 bg-destructive/10 px-3 text-[11px] font-medium text-destructive transition-colors hover:bg-destructive/20"
      >
        <Trash2 className="h-3 w-3" />
        <span>Delete Table</span>
      </button>
    </div>
  );
}
