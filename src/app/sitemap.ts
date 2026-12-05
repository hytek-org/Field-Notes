import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { locales } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const posts = await getPublishedPosts();

  const staticPages = locales.flatMap((lang) => [
    {
      url: `${baseUrl}/${lang}`,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/${lang}/blog`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/${lang}/about`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ]);

  const articlePages = locales.flatMap((lang) =>
    posts.map((post) => ({
      url: `${baseUrl}/${lang}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  return [...staticPages, ...articlePages];
}
