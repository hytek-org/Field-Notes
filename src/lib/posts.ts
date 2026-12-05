import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  findPublishedPost,
  listPublishedPosts,
} from "@/lib/posts-repository";

export async function getPublishedPosts() {
  "use cache";

  cacheLife("blog");
  cacheTag("blog-posts");

  return listPublishedPosts();
}

export async function getPublishedPost(slug: string) {
  "use cache";

  cacheLife("blog");
  cacheTag("blog-posts", `post-${slug}`);

  return findPublishedPost(slug);
}
