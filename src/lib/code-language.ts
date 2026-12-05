export const ALLOWED_LANGUAGES = [
  "typescript",
  "tsx",
  "javascript",
  "jsx",
  "json",
  "bash",
  "css",
  "html",
  "markdown",
  "yaml",
  "sql",
  "python",
  "text",
] as const;

export type SupportedLanguage = (typeof ALLOWED_LANGUAGES)[number];

const ALLOWED_SET = new Set<string>(ALLOWED_LANGUAGES);

const LANGUAGE_ALIASES: Record<string, SupportedLanguage> = {
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  console: "bash",
  yml: "yaml",
  md: "markdown",
  mdx: "markdown",
  py: "python",
  txt: "text",
  plain: "text",
  plaintext: "text",
};

/**
 * Resolves untrusted or aliased language metadata to an explicit allowlisted
 * Shiki grammar. Unknown or malformed inputs safely fall back to "text".
 */
export function resolveSupportedLanguage(rawLanguage?: string): SupportedLanguage {
  if (typeof rawLanguage !== "string") {
    return "text";
  }

  const normalized = rawLanguage.trim().toLowerCase();
  if (!normalized || normalized.length > 32) {
    return "text";
  }

  if (ALLOWED_SET.has(normalized)) {
    return normalized as SupportedLanguage;
  }

  return LANGUAGE_ALIASES[normalized] ?? "text";
}
