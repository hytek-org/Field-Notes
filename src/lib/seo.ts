import type { Metadata } from "next";
import { siteConfig } from "../config/site.ts";
import type { Locale } from "./i18n";

type LocalizedMetadataInput = {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  hindiAvailable?: boolean;
  type?: "website" | "article";
  image?: string;
  keywords?: string[];
};

export function getLocalizedMetadata({
  lang,
  path,
  title,
  description,
  hindiAvailable = true,
  type = "website",
  image,
  keywords,
}: LocalizedMetadataInput): Metadata {
  const normalizedPath = path
    ? path.startsWith("/")
      ? path
      : `/${path}`
    : "";
  const enPath = `/en${normalizedPath}`;
  const hiPath = `/hi${normalizedPath}`;
  const canonicalPath =
    lang === "hi" && !hindiAvailable ? enPath : `/${lang}${normalizedPath}`;
  const socialLocale = lang === "hi" && !hindiAvailable ? "en" : lang;
  const socialImage = image || `/${socialLocale}/opengraph-image`;
  const canonical = new URL(canonicalPath, siteConfig.url).toString();
  const englishUrl = new URL(enPath, siteConfig.url).toString();
  const hindiUrl = new URL(hiPath, siteConfig.url).toString();

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
      languages: {
        en: englishUrl,
        ...(hindiAvailable ? { hi: hindiUrl } : {}),
        "x-default": englishUrl,
      },
    },
    ...(!hindiAvailable && lang === "hi"
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      title,
      description,
      type,
      url: canonical,
      siteName: siteConfig.name,
      locale: socialLocale === "hi" ? "hi_IN" : "en_US",
      ...(hindiAvailable
        ? {
            alternateLocale:
              socialLocale === "hi" ? ["en_US"] : ["hi_IN"],
          }
        : {}),
      images: [
        {
          url: socialImage,
          alt: `${title} | ${siteConfig.name}`,
          ...(!image ? { width: 1200, height: 630 } : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
