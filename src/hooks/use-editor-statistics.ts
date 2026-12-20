"use client";

import * as React from "react";
import type { Editor } from "@tiptap/core";

export type EditorStatistics = {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  paragraphs: number;
  headings: number;
  readingTimeMinutes: number;
};

const EMPTY_STATS: EditorStatistics = {
  words: 0,
  characters: 0,
  charactersNoSpaces: 0,
  paragraphs: 0,
  headings: 0,
  readingTimeMinutes: 1,
};

function computeStats(editor: Editor, wordsPerMinute: number): EditorStatistics {
  const text = editor.getText({ blockSeparator: "\n" });
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, "").length;

  let paragraphs = 0;
  let headings = 0;

  editor.state.doc.descendants((node) => {
    if (node.type.name === "paragraph" && node.textContent.trim().length > 0) {
      paragraphs += 1;
    } else if (node.type.name === "heading") {
      headings += 1;
    }
  });

  return {
    words,
    characters,
    charactersNoSpaces,
    paragraphs,
    headings,
    readingTimeMinutes: Math.max(1, Math.ceil(words / wordsPerMinute)),
  };
}

export function useEditorStatistics(
  editor: Editor | null,
  wordsPerMinute = 200,
): EditorStatistics {
  const [stats, setStats] = React.useState<EditorStatistics>(EMPTY_STATS);

  React.useEffect(() => {
    if (!editor) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const update = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setStats(computeStats(editor, wordsPerMinute));
      }, 150);
    };

    const initialTimer = setTimeout(() => {
      setStats(computeStats(editor, wordsPerMinute));
    }, 0);
    editor.on("update", update);

    return () => {
      clearTimeout(initialTimer);
      if (timer) clearTimeout(timer);
      editor.off("update", update);
    };
  }, [editor, wordsPerMinute]);

  return stats;
}
