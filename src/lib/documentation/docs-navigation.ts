import {
  DOC_CATEGORIES,
  DOCS_INVENTORY,
  type DocCategory,
  type DocDefinition,
} from "./docs-config";

export type DocsNavGroup = {
  title: DocCategory;
  items: DocDefinition[];
};

export function getDocsNavigation(): DocsNavGroup[] {
  return DOC_CATEGORIES.map((category) => ({
    title: category,
    items: DOCS_INVENTORY.filter((doc) => doc.category === category).sort(
      (a, b) => a.order - b.order,
    ),
  })).filter((group) => group.items.length > 0);
}

export function getDocPagination(slug: string): {
  previous: DocDefinition | null;
  next: DocDefinition | null;
} {
  const ordered = [...DOCS_INVENTORY].sort((a, b) => a.order - b.order);
  const index = ordered.findIndex((doc) => doc.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  };
}
