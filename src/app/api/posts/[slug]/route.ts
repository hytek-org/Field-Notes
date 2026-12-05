import { findPublishedPost } from "@/lib/posts-repository";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  _request: Request,
  context: RouteContext,
) {
  const { slug } = await context.params;
  const post = await findPublishedPost(slug);

  if (!post) {
    return Response.json(
      { error: "Article not found" },
      { status: 404 },
    );
  }

  return Response.json(post);
}
