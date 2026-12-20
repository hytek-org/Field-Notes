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
  "java",
  "c",
  "cpp",
  "csharp",
  "go",
  "rust",
  "php",
  "dockerfile",
  "text",
] as const;

export type SupportedLanguage = (typeof ALLOWED_LANGUAGES)[number];

export const SUPPORTED_LANGUAGE_OPTIONS: ReadonlyArray<{
  value: SupportedLanguage;
  label: string;
}> = [
  { value: "typescript", label: "TypeScript" },
  { value: "tsx", label: "TSX" },
  { value: "javascript", label: "JavaScript" },
  { value: "jsx", label: "JSX" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "json", label: "JSON" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "c", label: "C" },
  { value: "cpp", label: "C++" },
  { value: "csharp", label: "C#" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "php", label: "PHP" },
  { value: "sql", label: "SQL" },
  { value: "bash", label: "Bash" },
  { value: "markdown", label: "Markdown" },
  { value: "yaml", label: "YAML" },
  { value: "dockerfile", label: "Dockerfile" },
  { value: "text", label: "Plain Text" },
];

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
  "c++": "cpp",
  "c#": "csharp",
  cs: "csharp",
  rs: "rust",
  golang: "go",
  docker: "dockerfile",
  txt: "text",
  plain: "text",
  plaintext: "text",
};

/**
 * Resolves untrusted or aliased language metadata to an explicit allowlisted
 * Shiki grammar. Unknown or malformed inputs safely fall back to "text".
 */
export function resolveSupportedLanguage(
  rawLanguage?: string,
): SupportedLanguage {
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
