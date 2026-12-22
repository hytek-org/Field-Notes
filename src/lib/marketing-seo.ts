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
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
