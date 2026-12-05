"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createPost } from "@/lib/posts-repository";
import { requireEditor } from "@/lib/dal";
import { isLocale } from "@/lib/i18n";

export type CreatePostState = {
  message: string;
  fieldErrors?: Record<string, string>;
};

function readText(formData: FormData, fieldName: string): string {
  const value = formData.get(fieldName);
  return typeof value === "string" ? value.trim() : "";
}

export async function createPostAction(
  _previousState: CreatePostState,
  formData: FormData,
): Promise<CreatePostState> {
  const lang = readText(formData, "lang");

  if (!isLocale(lang)) {
    return { message: "The selected language is not supported." };
  }

  const editor = await requireEditor(lang);

  const title = readText(formData, "title");
  const excerpt = readText(formData, "excerpt");
  const content = readText(formData, "content");

  const fieldErrors: Record<string, string> = {};

  if (title.length < 5 || title.length > 100) {
    fieldErrors.title = "The title must be between 5 and 100 characters.";
  }

  if (excerpt.length < 15 || excerpt.length > 240) {
    fieldErrors.excerpt =
      "The summary must be between 15 and 240 characters.";
  }

  if (content.length < 30) {
    fieldErrors.content =
      "The article body must contain at least 30 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      message: "Please correct the highlighted fields.",
      fieldErrors,
    };
  }

  const post = await createPost({
    title,
    excerpt,
    content,
    author: editor.name,
    authorId: editor.id,
  });

  updateTag("blog-posts");
  revalidatePath(`/${lang}`);
  revalidatePath(`/${lang}/blog`);

  redirect(`/${lang}/blog/${post.slug}`);
}
