"use client";

import * as React from "react";
import type { Editor } from "@tiptap/core";

export type OutlineItem = {
  id: string;
  level: number;
  text: string;
  pos: number;
};

function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\u0900-\u097f]+/g, "-")
      .replace(/(^-|-$)/g, "") || "section"
  );
}

function extractOutline(editor: Editor): OutlineItem[] {
  const items: OutlineItem[] = [];
  const counts = new Map<string, number>();

  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === "heading") {
      const text = node.textContent.trim();
      if (!text) return;
      const base = slugifyHeading(text);
      const prev = counts.get(base) ?? 0;
      counts.set(base, prev + 1);
      const id = prev === 0 ? base : `${base}-${prev + 1}`;
      items.push({
        id,
        level: Number(node.attrs.level ?? 2),
        text,
        pos,
      });
    }
  });

  return items;
}

export function useEditorOutline(editor: Editor | null) {
  const [items, setItems] = React.useState<OutlineItem[]>([]);
  const [activePos, setActivePos] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (!editor) return;

    const refreshOutline = () => {
      setItems(extractOutline(editor));
    };

    const refreshActive = () => {
      const cursor = editor.state.selection.from;
      const currentItems = extractOutline(editor);
      let current: number | null = null;
      for (const item of currentItems) {
        if (item.pos <= cursor) {
          current = item.pos;
        }
      }
      setActivePos(current);
    };

    refreshOutline();
    refreshActive();

    editor.on("update", refreshOutline);
    editor.on("selectionUpdate", refreshActive);

    return () => {
      editor.off("update", refreshOutline);
      editor.off("selectionUpdate", refreshActive);
    };
  }, [editor]);

  const jumpToHeading = React.useCallback(
    (pos: number) => {
      if (!editor) return;
      editor.chain().focus().setTextSelection(pos + 1).run();
      try {
        const dom = editor.view.nodeDOM(pos);
        if (dom instanceof HTMLElement) {
          dom.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } catch {
        // Ignore DOM scroll if node is not mounted
      }
    },
    [editor],
  );

  return { items, activePos, jumpToHeading };
}
