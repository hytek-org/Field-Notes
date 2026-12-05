import "server-only";
import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ArticleBlock, BlogPost } from "@/types/post";

const postsFile = path.join(process.cwd(), "src", "data", "posts.json");

async function readAllPosts(): Promise<BlogPost[]> {
  const fileContents = await readFile(postsFile, "utf8");
  return JSON.parse(fileContents) as BlogPost[];
}

async function writeAllPosts(posts: BlogPost[]): Promise<void> {
  await writeFile(postsFile, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
}

export async function listAllPosts(): Promise<BlogPost[]> {
  const posts = await readAllPosts();
  return posts.sort(
    (a, b) =>
      new Date(b.updatedAt || b.publishedAt).getTime() -
      new Date(a.updatedAt || a.publishedAt).getTime(),
  );
}

export async function findPostById(id: string): Promise<BlogPost | null> {
  const posts = await readAllPosts();
  return posts.find((post) => post.id === id) ?? null;
}

export async function listPublishedPosts(): Promise<BlogPost[]> {
  const posts = await readAllPosts();

  return posts
    .filter((post) => post.status === "published")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export async function findPublishedPost(
  slug: string,
): Promise<BlogPost | null> {
  const posts = await readAllPosts();

  return (
    posts.find(
      (post) => post.slug === slug && post.status === "published",
    ) ?? null
  );
}

export async function findPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  const posts = await readAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export type NewPostInput = {
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string;
  hiTitle?: string;
  hiSubtitle?: string;
  hiExcerpt?: string;
  hiContent?: string;
  categoryName?: string;
  tags?: string[];
  status?: "draft" | "published";
  featured?: boolean;
  coverImage?: string;
  author: string;
  authorId: string;
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function toArticleBlocks(rawContent: string): ArticleBlock[] {
  return rawContent
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((text) => ({
      type: "paragraph" as const,
      text,
    }));
}

export async function createPost(input: NewPostInput): Promise<BlogPost> {
  const posts = await readAllPosts();
  const baseSlug = slugify(input.title) || "new-article";

  let slug = baseSlug;
  let suffix = 2;

  while (posts.some((post) => post.slug === slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const now = new Date().toISOString();
  const words = input.content.trim().split(/\s+/).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));
  const categoryName = input.categoryName?.trim() || "Editorial";
  const categorySlug = slugify(categoryName) || "editorial";
  const tags =
    input.tags && input.tags.length > 0 ? input.tags : ["Field Notes"];

  const post: BlogPost = {
    id: randomUUID(),
    slug,
    title: input.title,
    subtitle: input.subtitle?.trim() || input.excerpt,
    excerpt: input.excerpt,
    category: {
      slug: categorySlug,
      name: categoryName,
    },
    tags,
    author: input.author,
    authorId: input.authorId,
    authorRole: "Editorial team",
    coverImage:
      input.coverImage?.trim() ||
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    coverImageAlt: `Cover image for ${input.title}`,
    coverImageSource: "Unsplash",
    coverImageWidth: 1600,
    coverImageHeight: 900,
    publishedAt: now,
    updatedAt: now,
    status: input.status ?? "published",
    featured: input.featured ?? false,
    readingTimeMinutes,
    seo: {
      title: input.title,
      description: input.excerpt,
      keywords: tags,
    },
    content: toArticleBlocks(input.content),
    relatedPostSlugs: [],
    ...(input.hiTitle?.trim() || input.hiExcerpt?.trim() || input.hiContent?.trim()
      ? {
          hi: {
            title: input.hiTitle?.trim() || input.title,
            subtitle: input.hiSubtitle?.trim() || input.hiExcerpt?.trim() || input.excerpt,
            excerpt: input.hiExcerpt?.trim() || input.excerpt,
            content: input.hiContent?.trim()
              ? toArticleBlocks(input.hiContent)
              : toArticleBlocks(input.content),
          },
        }
      : {}),
  };

  await writeAllPosts([...posts, post]);
  return post;
}

export async function updatePost(
  id: string,
  input: Omit<NewPostInput, "author" | "authorId">,
): Promise<BlogPost | null> {
  const posts = await readAllPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = posts[index];
  const now = new Date().toISOString();
  const words = input.content.trim().split(/\s+/).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));
  const categoryName = input.categoryName?.trim() || existing.category.name;
  const categorySlug = slugify(categoryName) || existing.category.slug;
  const tags =
    input.tags && input.tags.length > 0 ? input.tags : existing.tags;

  const updated: BlogPost = {
    ...existing,
    title: input.title,
    subtitle: input.subtitle?.trim() || input.excerpt,
    excerpt: input.excerpt,
    category: {
      slug: categorySlug,
      name: categoryName,
    },
    tags,
    coverImage: input.coverImage?.trim() || existing.coverImage,
    coverImageAlt: `Cover image for ${input.title}`,
    updatedAt: now,
    status: input.status ?? existing.status,
    featured: input.featured ?? existing.featured,
    readingTimeMinutes,
    seo: {
      ...existing.seo,
      title: input.title,
      description: input.excerpt,
      keywords: tags,
    },
    content: toArticleBlocks(input.content),
    ...(input.hiTitle?.trim() || input.hiExcerpt?.trim() || input.hiContent?.trim()
      ? {
          hi: {
            title: input.hiTitle?.trim() || existing.hi?.title || input.title,
            subtitle:
              input.hiSubtitle?.trim() ||
              existing.hi?.subtitle ||
              input.hiExcerpt?.trim() ||
              input.excerpt,
            excerpt:
              input.hiExcerpt?.trim() || existing.hi?.excerpt || input.excerpt,
            content: input.hiContent?.trim()
              ? toArticleBlocks(input.hiContent)
              : existing.hi?.content || toArticleBlocks(input.content),
          },
        }
      : existing.hi
        ? { hi: existing.hi }
        : {}),
  };

  const nextPosts = [...posts];
  nextPosts[index] = updated;
  await writeAllPosts(nextPosts);
  return updated;
}

export async function togglePostStatus(id: string): Promise<BlogPost | null> {
  const posts = await readAllPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = posts[index];
  const updated: BlogPost = {
    ...existing,
    status: existing.status === "published" ? "draft" : "published",
    updatedAt: new Date().toISOString(),
  };

  const nextPosts = [...posts];
  nextPosts[index] = updated;
  await writeAllPosts(nextPosts);
  return updated;
}

export async function deletePost(id: string): Promise<boolean> {
  const posts = await readAllPosts();
  const filtered = posts.filter((p) => p.id !== id);
  if (filtered.length === posts.length) return false;
  await writeAllPosts(filtered);
  return true;
}
