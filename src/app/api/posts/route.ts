import { listPublishedPosts } from "@/lib/posts-repository";

export async function GET() {
  const posts = await listPublishedPosts();
  return Response.json(posts);
}
