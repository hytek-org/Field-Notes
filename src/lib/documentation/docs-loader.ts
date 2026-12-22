import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  DOCS_INVENTORY,
  getDocBySlug,
  type DocDefinition,
} from "./docs-config";
import { parseMarkdown, type ParsedDoc } from "./docs-parser";

export type LoadedDoc = {
  meta: DocDefinition;
  parsed: ParsedDoc;
};

export type DocSearchEntry = {
  slug: string;
  title: string;
  description: string;
  category: string;
  headings: Array<{ id: string; text: string }>;
  excerpt: string;
};

const REPO_ROOT = process.cwd();

export async function loadDocBySlug(slug: string): Promise<LoadedDoc | null> {
  "use cache";
  const meta = getDocBySlug(slug);
  if (!meta) return null;

  const resolvedPath = path.resolve(REPO_ROOT, meta.filePath);
  if (!resolvedPath.startsWith(REPO_ROOT)) {
    return null;
  }

  const raw = await readFile(resolvedPath, "utf8");
  const parsed = parseMarkdown(raw);
  return { meta, parsed };
}

export async function getAllDocsSearchIndex(): Promise<DocSearchEntry[]> {
  "use cache";
  const entries = await Promise.all(
    DOCS_INVENTORY.map(async (meta) => {
      const loaded = await loadDocBySlug(meta.slug);
      return {
        slug: meta.slug,
        title: meta.title,
        description: meta.description,
        category: meta.category,
        headings: loaded
          ? loaded.parsed.toc.map((h) => ({ id: h.id, text: h.text }))
          : [],
        excerpt: loaded ? loaded.parsed.plainText.slice(0, 1200) : "",
      };
    }),
  );
  return entries;
}
