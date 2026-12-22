"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  extractDocPlainText,
  tiptapDocToArticleBlocks,
} from "@/lib/editor-serialization";
import {
  isSafeUrl,
  validateAndSanitizeTiptapDoc,
} from "@/lib/editor-validation";
import {
  createPost,
  deletePost,
  PersistentStorageRequiredError,
  togglePostStatus,
  updatePost,
} from "@/lib/posts-repository";
import { requireEditor } from "@/lib/dal";
import { isLocale } from "@/lib/i18n";

export type PostFormState = {
  message: string;
  fieldErrors?: Record<string, string>;
};

function readText(formData: FormData, fieldName: string): string {
  const value = formData.get(fieldName);
  return typeof value === "string" ? value.trim() : "";
}

function validatePostFields(formData: FormData) {
  const title = readText(formData, "title");
  const subtitle = readText(formData, "subtitle");
  const excerpt = readText(formData, "excerpt");
  const hiTitle = readText(formData, "hiTitle");
  const hiSubtitle = readText(formData, "hiSubtitle");
  const hiExcerpt = readText(formData, "hiExcerpt");
  const categoryName = readText(formData, "categoryName");
  const tagsRaw = readText(formData, "tags");
  const coverImage = readText(formData, "coverImage");
  const status = readText(formData, "status") === "draft" ? "draft" : "published";
  const featured = formData.get("featured") === "on";
  const rawDoc = readText(formData, "docJson");
  const rawHiDoc = readText(formData, "hiDocJson");

  let doc = undefined;
  if (rawDoc) {
    try {
      doc = validateAndSanitizeTiptapDoc(JSON.parse(rawDoc)) ?? undefined;
    } catch {
      doc = undefined;
    }
  }

  let hiDoc = undefined;
  if (rawHiDoc) {
    try {
      hiDoc = validateAndSanitizeTiptapDoc(JSON.parse(rawHiDoc)) ?? undefined;
    } catch {
      hiDoc = undefined;
    }
  }

  const fallbackContent = readText(formData, "content");
  const content = doc ? extractDocPlainText(doc) : fallbackContent;
  const parsedBlocks = doc ? tiptapDocToArticleBlocks(doc) : undefined;
  const hiParsedBlocks = hiDoc ? tiptapDocToArticleBlocks(hiDoc) : undefined;
  const hiContent = hiDoc ? extractDocPlainText(hiDoc) : readText(formData, "hiContent");

  const fieldErrors: Record<string, string> = {};

  if (title.length < 5 || title.length > 120) {
    fieldErrors.title = "Title must be between 5 and 120 characters.";
  }

  if (excerpt.length < 15 || excerpt.length > 300) {
    fieldErrors.excerpt = "Summary must be between 15 and 300 characters.";
  }

  if (content.length < 30) {
    fieldErrors.content = "Article body must contain at least 30 characters.";
  }

  if (coverImage && !isSafeUrl(coverImage)) {
    fieldErrors.coverImage =
      "Cover image URL must use https://, http://, or a relative / path.";
  }

  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return {
    data: {
      title,
      subtitle,
      excerpt,
      hiTitle,
      hiSubtitle,
      hiExcerpt,
      hiContent,
      hiDoc,
      hiParsedBlocks,
      categoryName,
      tags,
      coverImage,
      status: status as "draft" | "published",
      featured,
      content,
      doc,
      parsedBlocks,
    },
    fieldErrors,
  };
}

function invalidateAll(lang: string, slug?: string) {
  updateTag("blog-posts");
  if (slug) {
    updateTag(`post-${slug}`);
    revalidatePath(`/${lang}/blog/${slug}`);
  }
  revalidatePath(`/${lang}`);
  revalidatePath(`/${lang}/blog`);
  revalidatePath(`/${lang}/studio`);
}

export async function createStudioPostAction(
  _prev: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const lang = readText(formData, "lang");
  if (!isLocale(lang)) {
    return { message: "Unsupported language." };
  }

  const editor = await requireEditor(lang);
  const { data, fieldErrors } = validatePostFields(formData);

  if (Object.keys(fieldErrors).length > 0) {
    return { message: "Please correct the highlighted fields.", fieldErrors };
  }

  let post;
  try {
    post = await createPost({
      ...data,
      author: editor.name,
      authorId: editor.id,
    });
  } catch (error) {
    if (error instanceof PersistentStorageRequiredError) {
      return { message: error.message };
    }
    throw error;
  }

  invalidateAll(lang, post.slug);
  redirect(`/${lang}/studio`);
}

export async function updateStudioPostAction(
  _prev: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const lang = readText(formData, "lang");
  const id = readText(formData, "id");

  if (!isLocale(lang) || !id) {
    return { message: "Invalid request." };
  }

  await requireEditor(lang);
  const { data, fieldErrors } = validatePostFields(formData);

  if (Object.keys(fieldErrors).length > 0) {
    return { message: "Please correct the highlighted fields.", fieldErrors };
  }

  let updated;
  try {
    updated = await updatePost(id, data);
  } catch (error) {
    if (error instanceof PersistentStorageRequiredError) {
      return { message: error.message };
    }
    throw error;
  }
  if (!updated) {
    return { message: "Article not found." };
  }

  invalidateAll(lang, updated.slug);
  redirect(`/${lang}/studio`);
}

export async function togglePostStatusAction(formData: FormData) {
  const lang = readText(formData, "lang");
  const id = readText(formData, "id");
  if (!isLocale(lang) || !id) return;

  await requireEditor(lang);
  let updated;
  try {
    updated = await togglePostStatus(id);
  } catch (error) {
    if (error instanceof PersistentStorageRequiredError) {
      redirect(`/${lang}/studio?error=storage-required`);
    }
    throw error;
  }
  invalidateAll(lang, updated?.slug);
}

export async function deletePostAction(formData: FormData) {
  const lang = readText(formData, "lang");
  const id = readText(formData, "id");
  if (!isLocale(lang) || !id) return;

  await requireEditor(lang);
  try {
    await deletePost(id);
  } catch (error) {
    if (error instanceof PersistentStorageRequiredError) {
      redirect(`/${lang}/studio?error=storage-required`);
    }
    throw error;
  }
  invalidateAll(lang);
}
