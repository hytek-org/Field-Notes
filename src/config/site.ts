export const siteConfig = {
  name: "Field Notes",
  description: "A Bilingual Editorial Starter for Next.js",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  logo: "/images/logo.png",
  favicon: "/icon.png",
  author: "HYTEK",
  contactEmail: "support@hytek.org.in",
  locales: ["en", "hi"] as const,
  defaultLocale: "en" as const,
  social: {
    github: "https://github.com/hytek-org/Field-Notes",
    twitter: "https://x.com/hytek21",
  },
};
