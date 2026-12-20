import test from "node:test";
import assert from "node:assert/strict";
import {
  extractYouTubeVideoId,
  isSafeCssColor,
  isSafeUrl,
  validateAndSanitizeTiptapDoc,
} from "../src/lib/editor-validation.ts";
import {
  articleBlocksToTiptapDoc,
  extractDocPlainText,
  tiptapDocToArticleBlocks,
} from "../src/lib/editor-serialization.ts";

test("isSafeUrl allows http, https, mailto, and relative paths while rejecting dangerous protocols", () => {
  assert.equal(isSafeUrl("https://fieldnotes.studio/blog"), true);
  assert.equal(isSafeUrl("http://localhost:3000/en"), true);
  assert.equal(isSafeUrl("mailto:hello@fieldnotes.studio"), true);
  assert.equal(isSafeUrl("/uploads/abc.png"), true);

  assert.equal(isSafeUrl("javascript:alert(1)"), false);
  assert.equal(isSafeUrl("JAVASCRIPT:alert(1)"), false);
  assert.equal(isSafeUrl("data:text/html,<script>alert(1)</script>"), false);
  assert.equal(isSafeUrl("//evil.com/phish"), false);
  assert.equal(isSafeUrl(""), false);
});

test("extractYouTubeVideoId safely extracts 11-char IDs and rejects invalid URLs", () => {
  assert.equal(
    extractYouTubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ"),
    "dQw4w9WgXcQ",
  );
  assert.equal(
    extractYouTubeVideoId("https://youtu.be/dQw4w9WgXcQ"),
    "dQw4w9WgXcQ",
  );
  assert.equal(
    extractYouTubeVideoId("https://youtube.com/embed/dQw4w9WgXcQ"),
    "dQw4w9WgXcQ",
  );
  assert.equal(extractYouTubeVideoId("https://evil.com/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(extractYouTubeVideoId("javascript:alert(1)"), null);
});

test("validateAndSanitizeTiptapDoc strips disallowed nodes, unsafe links, and invalid embeds", () => {
  const dirty = {
    type: "doc",
    content: [
      { type: "script", text: "alert(1)" },
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "Bad link",
            marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }],
          },
          {
            type: "text",
            text: "Good link",
            marks: [{ type: "link", attrs: { href: "https://example.com" } }],
          },
        ],
      },
      {
        type: "image",
        attrs: { src: "javascript:alert(1)", alt: "bad" },
      },
      {
        type: "youtube",
        attrs: { src: "https://youtu.be/dQw4w9WgXcQ" },
      },
    ],
  };

  const clean = validateAndSanitizeTiptapDoc(dirty);
  assert.ok(clean);
  assert.equal(clean.content.length, 2); // paragraph + youtube
  assert.equal(clean.content[0].content?.[0].marks, undefined);
  assert.equal(clean.content[0].content?.[1].marks?.[0].type, "link");
  assert.equal(
    clean.content[1].attrs?.src,
    "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
  );
});

test("articleBlocksToTiptapDoc and tiptapDocToArticleBlocks preserve structure", () => {
  const blocks = [
    { type: "heading", level: 2, text: "Architecture" },
    { type: "paragraph", text: "Keep server boundaries explicit." },
    { type: "list", style: "unordered", items: ["One", "Two"] },
    {
      type: "code",
      language: "typescript",
      filename: "dal.ts",
      code: "export const ok = true;",
    },
  ];

  const doc = articleBlocksToTiptapDoc(blocks);
  assert.equal(doc.type, "doc");
  assert.equal(doc.content.length, 4);

  const roundTrip = tiptapDocToArticleBlocks(doc);
  assert.equal(roundTrip.length, 4);
  assert.equal(roundTrip[0].type, "heading");
  assert.equal(roundTrip[3].type, "code");
  assert.ok(extractDocPlainText(doc).includes("Keep server boundaries explicit."));
});

test("isSafeCssColor and validateAndSanitizeTiptapDoc strip unsafe CSS and bound node count", () => {
  assert.equal(isSafeCssColor("#0f766e"), true);
  assert.equal(isSafeCssColor("rgba(13, 148, 136, 0.14)"), true);
  assert.equal(isSafeCssColor("expression(alert(1))"), false);
  assert.equal(isSafeCssColor("red; background: url(javascript:alert(1))"), false);

  const oversized = {
    type: "doc",
    content: Array.from({ length: 2600 }, () => ({
      type: "paragraph",
      content: [{ type: "text", text: "x" }],
    })),
  };
  const bounded = validateAndSanitizeTiptapDoc(oversized);
  assert.ok(bounded);
  assert.ok(bounded.content.length < 2600);
});
