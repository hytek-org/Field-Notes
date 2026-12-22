import "server-only";
import { redirect } from "next/navigation";
import { findPostBySlug } from "@/lib/posts-repository";
import { getCurrentUser } from "@/lib/session";
import { isEditor } from "@/lib/authorization";

export async function requireEditor(lang: string) {
  const user = await getCurrentUser();

  if (!isEditor(user)) {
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
  const canEdit = isEditor(user);

  if (!isAuthor && !canEdit) {
    return null;
  }

  return post;
}
