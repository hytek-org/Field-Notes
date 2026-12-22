import { revalidatePath, revalidateTag } from "next/cache";
import { getCurrentUser } from "@/lib/session";
import { isEditor } from "@/lib/authorization";
import { PersistentStorageRequiredError } from "@/lib/posts-repository";
import { hasPostSaveConflict } from "@/lib/post-conflict";
import { validateAndSanitizeTiptapDoc } from "@/lib/editor-validation";
import {
  extractDocPlainText,
  tiptapDocToArticleBlocks,
} from "@/lib/editor-serialization";
import { findPostById, autosavePost } from "@/lib/posts-repository";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  if (!isEditor(user)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await findPostById(id);
  if (!existing) {
    return Response.json({ error: "Article not found" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const expectedUpdatedAt =
    typeof body.expectedUpdatedAt === "string" ? body.expectedUpdatedAt : null;

  if (hasPostSaveConflict(expectedUpdatedAt, existing.updatedAt)) {
    return Response.json(
      {
        error: "A newer version of this article exists on the server.",
        serverUpdatedAt: existing.updatedAt,
      },
      { status: 409 },
    );
  }

  const doc = body.doc ? validateAndSanitizeTiptapDoc(body.doc) : undefined;
  const hiDoc = body.hiDoc
    ? validateAndSanitizeTiptapDoc(body.hiDoc)
    : undefined;

  if (body.doc && !doc) {
    return Response.json(
      { error: "Invalid article document schema" },
      { status: 400 },
    );
  }

  const title =
    typeof body.title === "string" && body.title.trim().length >= 5
      ? body.title.trim().slice(0, 120)
      : existing.title;
  const subtitle =
    typeof body.subtitle === "string"
      ? body.subtitle.trim().slice(0, 240)
      : existing.subtitle;
  const excerpt =
    typeof body.excerpt === "string" && body.excerpt.trim().length >= 15
      ? body.excerpt.trim().slice(0, 300)
      : existing.excerpt;

  const content = doc ? tiptapDocToArticleBlocks(doc) : existing.content;
  const plainText = doc ? extractDocPlainText(doc) : "";
  const words = plainText ? plainText.split(/\s+/).length : 0;
  const readingTimeMinutes = doc
    ? Math.max(1, Math.ceil(words / 200))
    : existing.readingTimeMinutes;

  let updated;
  try {
    updated = await autosavePost(id, {
      title,
      subtitle,
      excerpt,
      content,
      doc: doc ?? existing.doc,
      readingTimeMinutes,
      hiTitle: typeof body.hiTitle === "string" ? body.hiTitle.trim() : undefined,
      hiSubtitle:
        typeof body.hiSubtitle === "string" ? body.hiSubtitle.trim() : undefined,
      hiExcerpt:
        typeof body.hiExcerpt === "string" ? body.hiExcerpt.trim() : undefined,
      hiContent: hiDoc ? tiptapDocToArticleBlocks(hiDoc) : undefined,
      hiDoc: hiDoc ?? undefined,
    });
  } catch (error) {
    if (error instanceof PersistentStorageRequiredError) {
      return Response.json({ error: error.message }, { status: 503 });
    }
    throw error;
  }

  if (!updated) {
    return Response.json({ error: "Article not found" }, { status: 404 });
  }

  if (updated.status === "published") {
    revalidateTag("blog-posts", "max");
    revalidateTag(`post-${updated.slug}`, "max");
    revalidatePath(`/en/blog/${updated.slug}`);
    revalidatePath(`/hi/blog/${updated.slug}`);
    revalidatePath("/en/blog");
    revalidatePath("/hi/blog");
  }

  return Response.json({
    updatedAt: updated.updatedAt,
    readingTimeMinutes: updated.readingTimeMinutes,
  });
}
