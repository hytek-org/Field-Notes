export type DocCategory =
  | "Getting Started"
  | "Customization"
  | "Integrations"
  | "Publishing"
  | "Deployment";

export type DocDefinition = {
  slug: string;
  title: string;
  description: string;
  category: DocCategory;
  filePath: string; // Relative to repository root, strictly allowlisted
  order: number;
};

export const DOCS_INVENTORY: readonly DocDefinition[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description:
      "Project overview, local setup, architecture summary, and scripts for Field Notes.",
    category: "Getting Started",
    filePath: "docs/getting-started.md",
    order: 1,
  },
  {
    slug: "branding",
    title: "Branding",
    description:
      "Configure publication name, description, logo, favicon, author, and social links.",
    category: "Customization",
    filePath: "docs/branding.md",
    order: 2,
  },
  {
    slug: "customization",
    title: "Customization",
    description:
      "Customize shared color tokens, themes, typography, layouts, and navigation.",
    category: "Customization",
    filePath: "docs/customization.md",
    order: 3,
  },
  {
    slug: "authentication",
    title: "Authentication",
    description:
      "Understand the demo session boundary and wire up your production auth provider.",
    category: "Integrations",
    filePath: "docs/authentication.md",
    order: 4,
  },
  {
    slug: "database-integration",
    title: "Database Integration",
    description:
      "Implement the server-only PostsRepository contract for persistent article storage.",
    category: "Integrations",
    filePath: "docs/database-integration.md",
    order: 6,
  },
  {
    slug: "media-storage",
    title: "Media Storage",
    description:
      "Handle cover images, inline Tiptap image nodes, and external media hosting.",
    category: "Integrations",
    filePath: "docs/media-storage.md",
    order: 7,
  },
  {
    slug: "internationalization",
    title: "Internationalization",
    description:
      "Configure English and Hindi locale routing, dictionaries, and independent content.",
    category: "Publishing",
    filePath: "docs/internationalization.md",
    order: 8,
  },
  {
    slug: "deployment",
    title: "Deployment",
    description:
      "Local requirements, environment variables, Vercel, and self-hosted Next.js deployment.",
    category: "Deployment",
    filePath: "docs/deployment.md",
    order: 9,
  },
  {
    slug: "newsletter",
    title: "Newsletter",
    description:
      "Configure the footer signup, REST provider contract, consent, email validation, and error responses.",
    category: "Integrations",
    filePath: "docs/newsletter.md",
    order: 5,
  },
];

export const DOC_CATEGORIES: readonly DocCategory[] = [
  "Getting Started",
  "Customization",
  "Integrations",
  "Publishing",
  "Deployment",
];

export function getDocBySlug(slug: string): DocDefinition | undefined {
  return DOCS_INVENTORY.find((doc) => doc.slug === slug);
}
