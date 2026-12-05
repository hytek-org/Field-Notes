export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | {
      type: "list";
      style: "ordered" | "unordered";
      items: string[];
    }
  | {
      type: "code";
      language: string;
      filename?: string;
      code: string;
    }
  | {
      type: "callout";
      tone: "note" | "warning";
      title: string;
      text: string;
    };

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: {
    slug: string;
    name: string;
  };
  tags: string[];
  author: string;
  authorId: string;
  authorRole: string;
  coverImage: string;
  coverImageAlt: string;
  coverImageSource: string;
  coverImageWidth: number;
  coverImageHeight: number;
  publishedAt: string;
  updatedAt: string;
  status: "draft" | "published";
  featured: boolean;
  readingTimeMinutes: number;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  content: ArticleBlock[];
  relatedPostSlugs: string[];
  hi?: {
    title: string;
    subtitle?: string;
    excerpt: string;
    content: ArticleBlock[];
  };
};