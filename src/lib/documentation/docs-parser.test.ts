import assert from "node:assert/strict";
import test from "node:test";
import { parseMarkdown } from "./docs-parser.ts";

test("parses standalone Markdown images as image blocks", () => {
  const parsed = parseMarkdown(
    "# Guide\n\n![Publication homepage](/marketing/public-site.jpg)",
  );

  assert.deepEqual(parsed.blocks[1], {
    type: "image",
    alt: "Publication homepage",
    src: "/marketing/public-site.jpg",
  });
  assert.match(parsed.plainText, /Publication homepage/);
});
