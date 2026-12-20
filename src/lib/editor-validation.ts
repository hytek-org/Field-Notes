import type { TiptapDoc, TiptapNode } from "@/types/post";

const ALLOWED_URL_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/**
 * Validates that a URL is either a safe relative path ("/...") or uses an
 * allowlisted protocol (http, https, mailto). Rejects javascript:, data:, vbscript:.
 */
export function isSafeUrl(rawUrl: unknown): boolean {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return false;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return ALLOWED_URL_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Extracts a safe 11-character YouTube video ID from standard YouTube URLs.
 */
export function extractYouTubeVideoId(rawUrl: unknown): string | null {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    let id: string | null = null;

    if (host === "youtu.be") {
      id = parsed.pathname.slice(1).split("/")[0] ?? null;
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        id = parsed.searchParams.get("v");
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/")
      ) {
        id = parsed.pathname.split("/")[2] ?? null;
      }
    }

    if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) {
      return id;
    }
    return null;
  } catch {
    return null;
  }
}

const ALLOWED_NODE_TYPES = new Set([
  "doc",
  "paragraph",
  "heading",
  "text",
  "hardBreak",
  "horizontalRule",
  "blockquote",
  "bulletList",
  "orderedList",
  "listItem",
  "taskList",
  "taskItem",
  "codeBlock",
  "image",
  "youtube",
  "table",
  "tableRow",
  "tableHeader",
  "tableCell",
]);

const ALLOWED_MARK_TYPES = new Set([
  "bold",
  "italic",
  "underline",
  "strike",
  "code",
  "link",
  "textStyle",
  "highlight",
  "subscript",
  "superscript",
]);

const MAX_DOC_NODES = 2_500;
const MAX_DOC_CHARS = 250_000;

export function isSafeCssColor(rawColor: unknown): boolean {
  if (typeof rawColor !== "string") return false;
  const trimmed = rawColor.trim();
  if (!trimmed || trimmed.length > 64) return false;
  return (
    /^#[0-9a-fA-F]{3,8}$/.test(trimmed) ||
    /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(\s*,\s*(0|1|0?\.\d+))?\s*\)$/.test(
      trimmed,
    )
  );
}

function sanitizeNode(
  node: unknown,
  depth: number,
  counter: { count: number },
): TiptapNode | null {
  if (depth > 30 || counter.count >= MAX_DOC_NODES || !node || typeof node !== "object") {
    return null;
  }
  const candidate = node as Record<string, unknown>;
  if (
    typeof candidate.type !== "string" ||
    !ALLOWED_NODE_TYPES.has(candidate.type)
  ) {
    return null;
  }

  counter.count += 1;
  const sanitized: TiptapNode = { type: candidate.type };

  if (typeof candidate.text === "string") {
    sanitized.text = candidate.text;
  }

  if (candidate.attrs && typeof candidate.attrs === "object") {
    const rawAttrs = candidate.attrs as Record<string, unknown>;
    const cleanAttrs: Record<string, unknown> = { ...rawAttrs };

    if (candidate.type === "image") {
      if (!isSafeUrl(rawAttrs.src)) {
        return null;
      }
    }
    if (candidate.type === "youtube") {
      const videoId = extractYouTubeVideoId(rawAttrs.src);
      if (!videoId) {
        return null;
      }
      cleanAttrs.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
    }
    if (
      (candidate.type === "tableCell" || candidate.type === "tableHeader") &&
      "backgroundColor" in cleanAttrs
    ) {
      if (!isSafeCssColor(cleanAttrs.backgroundColor)) {
        delete cleanAttrs.backgroundColor;
      }
    }

    sanitized.attrs = cleanAttrs;
  }

  if (Array.isArray(candidate.marks)) {
    const cleanMarks = candidate.marks
      .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === "object"))
      .filter(
        (m) =>
          typeof m.type === "string" && ALLOWED_MARK_TYPES.has(m.type),
      )
      .map((m) => {
        if (m.type === "link" && m.attrs && typeof m.attrs === "object") {
          const href = (m.attrs as Record<string, unknown>).href;
          if (!isSafeUrl(href)) {
            return null;
          }
        }
        if (
          (m.type === "textStyle" || m.type === "highlight") &&
          m.attrs &&
          typeof m.attrs === "object"
        ) {
          const color = (m.attrs as Record<string, unknown>).color;
          if (color !== undefined && !isSafeCssColor(color)) {
            return null;
          }
        }
        return {
          type: m.type as string,
          ...(m.attrs && typeof m.attrs === "object"
            ? { attrs: m.attrs as Record<string, unknown> }
            : {}),
        };
      })
      .filter((m): m is NonNullable<typeof m> => m !== null);

    if (cleanMarks.length > 0) {
      sanitized.marks = cleanMarks;
    }
  }

  if (Array.isArray(candidate.content)) {
    const children = candidate.content
      .map((child) => sanitizeNode(child, depth + 1, counter))
      .filter((child): child is TiptapNode => child !== null);
    sanitized.content = children;
  }

  return sanitized;
}

/**
 * Validates and sanitizes an untrusted Tiptap JSON document against the
 * editor's node/mark/URL allowlist. Returns null if the root is invalid.
 */
export function validateAndSanitizeTiptapDoc(raw: unknown): TiptapDoc | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Record<string, unknown>;
  if (candidate.type !== "doc" || !Array.isArray(candidate.content)) {
    return null;
  }

  try {
    if (JSON.stringify(raw).length > MAX_DOC_CHARS) {
      return null;
    }
  } catch {
    return null;
  }

  const counter = { count: 0 };
  const clean = sanitizeNode(candidate, 0, counter);
  if (!clean || clean.type !== "doc") return null;

  return {
    type: "doc",
    content: clean.content ?? [],
  };
}
