import { randomUUID } from "node:crypto";
import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import samplePosts from "../data/posts.json" with { type: "json" };
import type { ArticleBlock, BlogPost } from "../types/post";
import type {
  AutosavePostInput,
  NewPostInput,
  PostsRepository,
  UpdatePostInput,
} from "./posts-repository-contract";
import { PersistentStorageRequiredError } from "./posts-repository-contract.ts";
import { siteConfig } from "../config/site.ts";

export function createJsonPostRepository(
  postsFile = path.join(process.cwd(), "src", "data", "posts.json"),
): PostsRepository {
  let writeQueue: Promise<void> = Promise.resolve();

  async function readAllPosts(): Promise<BlogPost[]> {
    if (process.env.NODE_ENV === "production") {
      return samplePosts as BlogPost[];
    }

    const fileContents = await readFile(
      /*turbopackIgnore: true*/ postsFile,
      "utf8",
    );
    return JSON.parse(fileContents) as BlogPost[];
  }

  async function writeAllPosts(posts: BlogPost[]): Promise<void> {
    if (process.env.NODE_ENV === "production") {
      throw new PersistentStorageRequiredError();
    }

    const payload = `${JSON.stringify(posts, null, 2)}\n`;
    writeQueue = writeQueue.then(async () => {
      const tmpFile = `${postsFile}.${randomUUID()}.tmp`;
      await writeFile(tmpFile, payload, "utf8");
      await rename(tmpFile, postsFile);
    });
    return writeQueue;
  }

  async function listAllPosts(): Promise<BlogPost[]> {
    const posts = await readAllPosts();
    return posts.sort(
      (a, b) =>
        new Date(b.updatedAt || b.publishedAt).getTime() -
        new Date(a.updatedAt || a.publishedAt).getTime(),
    );
  }
  
  async function findPostById(id: string): Promise<BlogPost | null> {
    const posts = await readAllPosts();
    return posts.find((post) => post.id === id) ?? null;
  }
  
  async function listPublishedPosts(): Promise<BlogPost[]> {
    const posts = await readAllPosts();
  
    return posts
      .filter((post) => post.status === "published")
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      );
  }
  
  async function findPublishedPost(
    slug: string,
  ): Promise<BlogPost | null> {
    const posts = await readAllPosts();
  
    return (
      posts.find(
        (post) => post.slug === slug && post.status === "published",
      ) ?? null
    );
  }
  
  async function findPostBySlug(
    slug: string,
  ): Promise<BlogPost | null> {
    const posts = await readAllPosts();
    return posts.find((post) => post.slug === slug) ?? null;
  }
  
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
  
  async function createPost(input: NewPostInput): Promise<BlogPost> {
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
      input.tags && input.tags.length > 0 ? input.tags : [siteConfig.name];
  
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
      content: input.parsedBlocks ?? toArticleBlocks(input.content),
      ...(input.doc ? { doc: input.doc, schemaVersion: 1 } : {}),
      relatedPostSlugs: [],
      ...(input.hiTitle?.trim() ||
      input.hiExcerpt?.trim() ||
      input.hiContent?.trim() ||
      input.hiDoc
        ? {
            hi: {
              title: input.hiTitle?.trim() || input.title,
              subtitle:
                input.hiSubtitle?.trim() ||
                input.hiExcerpt?.trim() ||
                input.excerpt,
              excerpt: input.hiExcerpt?.trim() || input.excerpt,
              content:
                input.hiParsedBlocks ??
                (input.hiContent?.trim()
                  ? toArticleBlocks(input.hiContent)
                  : toArticleBlocks(input.content)),
              ...(input.hiDoc ? { doc: input.hiDoc } : {}),
            },
          }
        : {}),
    };
  
    await writeAllPosts([...posts, post]);
    return post;
  }
  
  async function updatePost(
    id: string,
    input: UpdatePostInput,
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
      content: input.parsedBlocks ?? toArticleBlocks(input.content),
      ...(input.doc
        ? { doc: input.doc, schemaVersion: 1 }
        : existing.doc
          ? { doc: existing.doc, schemaVersion: existing.schemaVersion ?? 1 }
          : {}),
      ...(input.hiTitle?.trim() ||
      input.hiExcerpt?.trim() ||
      input.hiContent?.trim() ||
      input.hiDoc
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
              content:
                input.hiParsedBlocks ??
                (input.hiContent?.trim()
                  ? toArticleBlocks(input.hiContent)
                  : existing.hi?.content || toArticleBlocks(input.content)),
              ...(input.hiDoc
                ? { doc: input.hiDoc }
                : existing.hi?.doc
                  ? { doc: existing.hi.doc }
                  : {}),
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
  
  async function togglePostStatus(id: string): Promise<BlogPost | null> {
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
  
  async function deletePost(id: string): Promise<boolean> {
    const posts = await readAllPosts();
    const filtered = posts.filter((p) => p.id !== id);
    if (filtered.length === posts.length) return false;
    await writeAllPosts(filtered);
    return true;
  }
  
  async function autosavePost(
    id: string,
    patch: AutosavePostInput,
  ): Promise<BlogPost | null> {
    const posts = await readAllPosts();
    const index = posts.findIndex((p) => p.id === id);
    if (index === -1) return null;
  
    const existing = posts[index];
    const now = new Date().toISOString();
  
    const updated: BlogPost = {
      ...existing,
      title: patch.title,
      subtitle: patch.subtitle,
      excerpt: patch.excerpt,
      content: patch.content,
      ...(patch.doc ? { doc: patch.doc, schemaVersion: 1 } : {}),
      readingTimeMinutes: patch.readingTimeMinutes,
      updatedAt: now,
      ...(patch.hiTitle || patch.hiExcerpt || patch.hiDoc
        ? {
            hi: {
              title: patch.hiTitle || existing.hi?.title || patch.title,
              subtitle: patch.hiSubtitle || existing.hi?.subtitle || patch.subtitle,
              excerpt: patch.hiExcerpt || existing.hi?.excerpt || patch.excerpt,
              content:
                patch.hiContent || existing.hi?.content || patch.content,
              ...(patch.hiDoc
                ? { doc: patch.hiDoc }
                : existing.hi?.doc
                  ? { doc: existing.hi.doc }
                  : {}),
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
  
  return {
    listAllPosts,
    findPostById,
    listPublishedPosts,
    findPublishedPost,
    findPostBySlug,
    createPost,
    updatePost,
    togglePostStatus,
    deletePost,
    autosavePost,
  };
}
