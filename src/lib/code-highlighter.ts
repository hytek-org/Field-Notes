import "server-only";
import { cacheLife } from "next/cache";
import { createHighlighter, type Highlighter } from "shiki";
import {
  ALLOWED_LANGUAGES,
  resolveSupportedLanguage,
  type SupportedLanguage,
} from "@/lib/code-language";

export type HighlightedToken = {
  content: string;
  lightColor?: string;
  darkColor?: string;
  fontStyle?: number;
};

export type HighlightedCodeResult = {
  language: SupportedLanguage;
  lines: HighlightedToken[][];
  fallbackPlainText: boolean;
};

const MAX_HIGHLIGHT_CHARS = 50_000;
const MAX_HIGHLIGHT_LINES = 1_200;

let highlighterPromise: Promise<Highlighter> | null = null;

function getSharedHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-light", "github-dark"],
      langs: [...ALLOWED_LANGUAGES],
    }).catch((error) => {
      highlighterPromise = null;
      throw error;
    });
  }
  return highlighterPromise;
}

function toPlainLines(code: string): HighlightedToken[][] {
  if (code.length === 0) {
    return [[{ content: "" }]];
  }
  return code.split(/\r?\n/).map((line) => [{ content: line }]);
}

/**
 * Tokenizes source code on the server using a cached Shiki singleton and
 * returns structured tokens (never raw HTML) for XSS-safe React rendering.
 */
export async function highlightCodeToTokens(
  code: string,
  rawLanguage?: string,
): Promise<HighlightedCodeResult> {
  "use cache";
  cacheLife("blog");

  const safeCode = typeof code === "string" ? code : "";
  const language = resolveSupportedLanguage(rawLanguage);

  if (safeCode.length === 0) {
    return {
      language,
      lines: [[{ content: "" }]],
      fallbackPlainText: true,
    };
  }

  const lineCount = safeCode.split(/\r?\n/).length;
  if (
    language === "text" ||
    safeCode.length > MAX_HIGHLIGHT_CHARS ||
    lineCount > MAX_HIGHLIGHT_LINES
  ) {
    return {
      language,
      lines: toPlainLines(safeCode),
      fallbackPlainText: true,
    };
  }

  try {
    const highlighter = await getSharedHighlighter();
    const tokenLines = highlighter.codeToTokensWithThemes(safeCode, {
      lang: language,
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    });

    const lines: HighlightedToken[][] = tokenLines.map((line) =>
      line.map((token) => ({
        content: token.content,
        lightColor: token.variants.light?.color,
        darkColor: token.variants.dark?.color,
        fontStyle: token.variants.light?.fontStyle,
      })),
    );

    return {
      language,
      lines,
      fallbackPlainText: false,
    };
  } catch {
    return {
      language,
      lines: toPlainLines(safeCode),
      fallbackPlainText: true,
    };
  }
}
