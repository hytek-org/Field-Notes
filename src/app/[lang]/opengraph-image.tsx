/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.description}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function toDataUrl(relativePath: string, mime: string) {
  const buffer = await readFile(path.join(process.cwd(), "public", relativePath));
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

const copy = {
  en: {
    pill: "English Edition · Next.js Starter",
    headline: "Ideas, stories, and practical notes worth keeping.",
    subtitle:
      "A bilingual publishing website with an integrated Tiptap editorial studio.",
    footerRight: "Tiptap 3 · App Router · MIT",
    previewPath: "marketing/hero-studio.png",
    previewMime: "image/png",
  },
  hi: {
    pill: "हिन्दी संस्करण · Next.js स्टार्टर",
    headline: "विचार, कहानियां और व्यावहारिक नोट्स सहेजने योग्य।",
    subtitle:
      "एकीकृत Tiptap संपादकीय स्टूडियो के साथ द्विभाषी प्रकाशन वेबसाइट।",
    footerRight: "Tiptap 3 · App Router · MIT",
    previewPath: "marketing/hero-studio.png",
    previewMime: "image/png",
  },
} as const;

export default async function LocalizedOpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = lang === "hi" ? copy.hi : copy.en;

  const [logoSrc, previewSrc] = await Promise.all([
    toDataUrl("images/logo.png", "image/png"),
    toDataUrl(t.previewPath, t.previewMime),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "stretch",
          padding: "56px 64px",
          gap: "44px",
          background:
            "radial-gradient(ellipse 80% 65% at 20% 0%, rgba(56, 152, 178, 0.30), transparent 70%), #0b0e14",
          color: "#f4f6f8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: "1 1 54%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img
              src={logoSrc}
              alt={siteConfig.name}
              width={44}
              height={44}
              style={{
                borderRadius: "12px",
                objectFit: "cover",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            />
            <span
              style={{
                fontSize: "26px",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              {siteConfig.name}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: "6px 14px",
                borderRadius: "9999px",
                border: "1px solid rgba(125, 211, 232, 0.35)",
                background: "rgba(56, 152, 178, 0.16)",
                fontSize: "14px",
                color: "#7dd3e8",
              }}
            >
              {t.pill}
            </div>
            <div
              style={{
                fontSize: "46px",
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
              }}
            >
              {t.headline}
            </div>
            <div
              style={{
                fontSize: "20px",
                lineHeight: 1.45,
                color: "#94a3b8",
              }}
            >
              {t.subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "15px",
              color: "#94a3b8",
              borderTop: "1px solid rgba(255,255,255,0.12)",
              paddingTop: "18px",
            }}
          >
            <span>Built by {siteConfig.author}</span>
            <span>·</span>
            <span>{t.footerRight}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flex: "1 1 46%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              maxHeight: "420px",
              borderRadius: "20px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.16)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
              background: "#11161f",
            }}
          >
            <img
              src={previewSrc}
              alt={siteConfig.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
