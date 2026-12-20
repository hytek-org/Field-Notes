import type { ArticleBlock, TiptapDoc, TiptapNode } from "@/types/post";

function extractPlainText(node?: TiptapNode): string {
  if (!node) return "";
  if (typeof node.text === "string") return node.text;
  if (!Array.isArray(node.content)) return "";
  return node.content.map(extractPlainText).join("");
}

/**
 * Converts a Tiptap JSON document into legacy ArticleBlock[] summaries so
 * existing consumers (search excerpts, fallbacks) remain 100% compatible.
 */
export function tiptapDocToArticleBlocks(doc: TiptapDoc): ArticleBlock[] {
  const blocks: ArticleBlock[] = [];

  for (const node of doc.content) {
    if (node.type === "paragraph") {
      const text = extractPlainText(node).trim();
      if (text) {
        blocks.push({ type: "paragraph", text });
      }
    } else if (node.type === "heading") {
      const text = extractPlainText(node).trim();
      const rawLevel = Number(node.attrs?.level ?? 2);
      const level: 2 | 3 = rawLevel >= 3 ? 3 : 2;
      if (text) {
        blocks.push({ type: "heading", level, text });
      }
    } else if (node.type === "bulletList" || node.type === "orderedList") {
      const items = (node.content ?? [])
        .map((item) => extractPlainText(item).trim())
        .filter(Boolean);
      if (items.length > 0) {
        blocks.push({
          type: "list",
          style: node.type === "orderedList" ? "ordered" : "unordered",
          items,
        });
      }
    } else if (node.type === "codeBlock") {
      const code = extractPlainText(node);
      const language =
        typeof node.attrs?.language === "string" ? node.attrs.language : "text";
      const filename =
        typeof node.attrs?.filename === "string"
          ? node.attrs.filename
          : undefined;
      blocks.push({ type: "code", language, filename, code });
    } else if (node.type === "blockquote") {
      const text = extractPlainText(node).trim();
      if (text) {
        blocks.push({
          type: "callout",
          tone: "note",
          title: "Note",
          text,
        });
      }
    }
  }

  return blocks;
}

/**
 * Hydrates legacy ArticleBlock[] content into a valid Tiptap JSON document
 * so existing posts in posts.json open seamlessly in the Tiptap editor.
 */
export function articleBlocksToTiptapDoc(blocks: ArticleBlock[]): TiptapDoc {
  const content: TiptapNode[] = [];

  for (const block of blocks) {
    switch (block.type) {
      case "paragraph":
        content.push({
          type: "paragraph",
          content: block.text ? [{ type: "text", text: block.text }] : [],
        });
        break;
      case "heading":
        content.push({
          type: "heading",
          attrs: { level: block.level },
          content: block.text ? [{ type: "text", text: block.text }] : [],
        });
        break;
      case "list":
        content.push({
          type: block.style === "ordered" ? "orderedList" : "bulletList",
          content: block.items.map((item) => ({
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: item ? [{ type: "text", text: item }] : [],
              },
            ],
          })),
        });
        break;
      case "code":
        content.push({
          type: "codeBlock",
          attrs: {
            language: block.language || "text",
            ...(block.filename ? { filename: block.filename } : {}),
          },
          content: block.code ? [{ type: "text", text: block.code }] : [],
        });
        break;
      case "callout":
        content.push({
          type: "blockquote",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  marks: [{ type: "bold" }],
                  text: `${block.title}: `,
                },
                { type: "text", text: block.text },
              ],
            },
          ],
        });
        break;
    }
  }

  if (content.length === 0) {
    content.push({ type: "paragraph", content: [] });
  }

  return { type: "doc", content };
}

export function extractDocPlainText(doc: TiptapDoc): string {
  return doc.content.map(extractPlainText).join("\n\n").trim();
}
