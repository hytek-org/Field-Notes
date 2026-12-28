import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { hasTranslation, locales } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { DOCS_INVENTORY } from "@/lib/documentation/docs-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();

  const marketingRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/features", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/showcase", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/integrations", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/customization", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/documentation", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  ].map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const staticPages = ["", "/blog", "/about", "/legal"].flatMap((path) => {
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

  const docRoutes = DOCS_INVENTORY.map((doc) => ({
    url: new URL(`/documentation/${doc.slug}`, siteConfig.url).toString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...marketingRoutes, ...docRoutes, ...staticPages, ...articlePages];
}
