import "server-only";
import { redirect } from "next/navigation";
import { findPostBySlug } from "@/lib/posts-repository";
import { getCurrentUser } from "@/lib/session";

export async function requireEditor(lang: string) {
  const user = await getCurrentUser();

  if (!user || user.role !== "editor") {
    redirect(`/${lang}`);
  }

  return user;
}

export async function getPostForViewer(slug: string) {
  const post = await findPostBySlug(slug);

  if (!post) {
    return null;
  }

  if (post.status === "published") {
    return post;
  }

  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const isAuthor = user.id === post.authorId;
  const isEditor = user.role === "editor";

  if (!isAuthor && !isEditor) {
    return null;
  }

  return post;
}
