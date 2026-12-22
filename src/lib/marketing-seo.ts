import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type MarketingMetadataInput = {
  path: string;
  title: string;
  description: string;
};

export function getMarketingMetadata({
  path,
  title,
  description,
}: MarketingMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = new URL(normalizedPath, siteConfig.url).toString();
  const socialImage = "/en/opengraph-image";

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [
        {
          url: socialImage,
          alt: `${title} | ${siteConfig.name}`,
          width: 1200,
          height: 630,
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
