import type { ArticleBlock, BlogPost, TiptapDoc } from "../types/post";

export type NewPostInput = {
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string;
  doc?: TiptapDoc;
  parsedBlocks?: ArticleBlock[];
  hiTitle?: string;
  hiSubtitle?: string;
  hiExcerpt?: string;
  hiContent?: string;
  hiDoc?: TiptapDoc;
  hiParsedBlocks?: ArticleBlock[];
  categoryName?: string;
  tags?: string[];
  status?: "draft" | "published";
  featured?: boolean;
  coverImage?: string;
  author: string;
  authorId: string;
};

export type UpdatePostInput = Omit<NewPostInput, "author" | "authorId">;

export type AutosavePostInput = {
  title: string;
  subtitle: string;
  excerpt: string;
  content: ArticleBlock[];
  doc?: TiptapDoc;
  readingTimeMinutes: number;
  hiTitle?: string;
  hiSubtitle?: string;
  hiExcerpt?: string;
  hiContent?: ArticleBlock[];
  hiDoc?: TiptapDoc;
};

export interface PostsRepository {
  listAllPosts(): Promise<BlogPost[]>;
  findPostById(id: string): Promise<BlogPost | null>;
  listPublishedPosts(): Promise<BlogPost[]>;
  findPublishedPost(slug: string): Promise<BlogPost | null>;
  findPostBySlug(slug: string): Promise<BlogPost | null>;
  createPost(input: NewPostInput): Promise<BlogPost>;
  updatePost(id: string, input: UpdatePostInput): Promise<BlogPost | null>;
  togglePostStatus(id: string): Promise<BlogPost | null>;
  deletePost(id: string): Promise<boolean>;
  autosavePost(id: string, patch: AutosavePostInput): Promise<BlogPost | null>;
}

export class PersistentStorageRequiredError extends Error {
  constructor() {
    super(
      "The JSON article repository is read-only in production. Configure a persistent repository adapter before editing articles.",
    );
    this.name = "PersistentStorageRequiredError";
  }
}
