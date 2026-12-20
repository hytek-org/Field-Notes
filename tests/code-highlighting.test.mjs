import test from "node:test";
import assert from "node:assert/strict";
import { createHighlighter } from "shiki";
import {
  ALLOWED_LANGUAGES,
  resolveSupportedLanguage,
} from "../src/lib/code-language.ts";

test("resolveSupportedLanguage handles allowlisted languages", () => {
  for (const lang of ALLOWED_LANGUAGES) {
    assert.equal(resolveSupportedLanguage(lang), lang);
  }
});

test("resolveSupportedLanguage maps common aliases", () => {
  assert.equal(resolveSupportedLanguage("ts"), "typescript");
  assert.equal(resolveSupportedLanguage("TS"), "typescript");
  assert.equal(resolveSupportedLanguage("js"), "javascript");
  assert.equal(resolveSupportedLanguage("sh"), "bash");
  assert.equal(resolveSupportedLanguage("shell"), "bash");
  assert.equal(resolveSupportedLanguage("yml"), "yaml");
  assert.equal(resolveSupportedLanguage("py"), "python");
  assert.equal(resolveSupportedLanguage("c++"), "cpp");
  assert.equal(resolveSupportedLanguage("c#"), "csharp");
  assert.equal(resolveSupportedLanguage("golang"), "go");
  assert.equal(resolveSupportedLanguage("rs"), "rust");
  assert.equal(resolveSupportedLanguage("docker"), "dockerfile");
  assert.equal(resolveSupportedLanguage("plaintext"), "text");
});

test("resolveSupportedLanguage falls back to text for unknown or malformed inputs", () => {
  assert.equal(resolveSupportedLanguage(undefined), "text");
  assert.equal(resolveSupportedLanguage(""), "text");
  assert.equal(resolveSupportedLanguage("   "), "text");
  assert.equal(resolveSupportedLanguage("evil-unknown-lang"), "text");
  assert.equal(resolveSupportedLanguage("a".repeat(64)), "text");
});

test("Shiki codeToTokensWithThemes produces light and dark token variants and preserves whitespace/unicode", async () => {
  const highlighter = await createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: ["typescript", "html"],
  });

  const sample = "  const greeting = 'नमस्ते 👋';\n\treturn greeting;";
  const lines = highlighter.codeToTokensWithThemes(sample, {
    lang: "typescript",
    themes: { light: "github-light", dark: "github-dark" },
  });

  assert.equal(lines.length, 2);
  const reconstructed = lines
    .map((line) => line.map((t) => t.content).join(""))
    .join("\n");
  assert.equal(reconstructed, sample);

  const firstKeyword = lines[0].find((t) => t.content === "const");
  assert.ok(firstKeyword?.variants.light?.color);
  assert.ok(firstKeyword?.variants.dark?.color);
});

test("XSS payloads remain plain text tokens without executable HTML", async () => {
  const highlighter = await createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: ["html"],
  });

  const payload = '<script>alert("xss")</script><img src=x onerror="alert(1)">';
  const lines = highlighter.codeToTokensWithThemes(payload, {
    lang: "html",
    themes: { light: "github-light", dark: "github-dark" },
  });

  const reconstructed = lines
    .map((line) => line.map((t) => t.content).join(""))
    .join("\n");
  assert.equal(reconstructed, payload);
});

test("Empty code blocks tokenize safely", async () => {
  const highlighter = await createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: ["text"],
  });

  const lines = highlighter.codeToTokensWithThemes("", {
    lang: "text",
    themes: { light: "github-light", dark: "github-dark" },
  });
  assert.equal(lines.length, 1);
  assert.equal(lines[0].map((t) => t.content).join(""), "");
});
