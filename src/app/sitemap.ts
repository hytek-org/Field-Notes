import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { hasTranslation, locales } from "@/lib/i18n";
import { siteConfig } from "@/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();

  const staticPages = ["", "/blog", "/about"].flatMap((path) => {
    const languages = Object.fromEntries(
      locales.map((locale) => [
        locale,
        new URL(`/${locale}${path}`, siteConfig.url).toString(),
      ]),
    );

    return locales.map((lang) => ({
      url: new URL(`/${lang}${path}`, siteConfig.url).toString(),
      alternates: { languages },
      changeFrequency: path === "/blog" ? ("daily" as const) : ("weekly" as const),
      priority: path === "" ? 1 : path === "/blog" ? 0.9 : 0.6,
    }));
  });

  const articlePages = posts.flatMap((post) => {
    const hindiAvailable = hasTranslation(post, "hi");
    const languages = {
      en: new URL(`/en/blog/${post.slug}`, siteConfig.url).toString(),
      ...(hindiAvailable
        ? { hi: new URL(`/hi/blog/${post.slug}`, siteConfig.url).toString() }
        : {}),
    };
    const availableLocales = locales.filter(
      (lang) => lang === "en" || hindiAvailable,
    );

    return availableLocales.map((lang) => ({
      url: new URL(`/${lang}/blog/${post.slug}`, siteConfig.url).toString(),
      alternates: { languages },
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  });

  return [...staticPages, ...articlePages];
}
