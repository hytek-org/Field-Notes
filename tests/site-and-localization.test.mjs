import test from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "../src/config/site.ts";
import {
  getDictionary,
  getLocale,
  hasTranslation,
  isLocale,
  localizePost,
  selectLocale,
} from "../src/lib/i18n.ts";
import { getLocalizedMetadata } from "../src/lib/seo.ts";

test("site configuration centralizes the publication identity and supported locales", () => {
  assert.equal(siteConfig.name, "Field Notes");
  assert.equal(siteConfig.description, "A Bilingual Editorial Starter for Next.js");
  assert.equal(siteConfig.url, process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
  assert.deepEqual(siteConfig.locales, ["en", "hi"]);
  assert.equal(siteConfig.defaultLocale, "en");
  assert.equal(siteConfig.logo, "/images/logo.png");
  assert.equal(siteConfig.favicon, "/icon.png");
});

test("locale parsing and Accept-Language selection use supported languages and quality", () => {
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("hi"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(getLocale("hi"), "hi");
  assert.equal(getLocale("fr"), "en");
  assert.equal(selectLocale("hi-IN, en;q=0.8"), "hi");
  assert.equal(selectLocale("fr, en;q=0.7, hi;q=0.9"), "hi");
  assert.equal(selectLocale("hi;q=0, en;q=1"), "en");
  assert.equal(selectLocale(undefined), "en");
});

test("dictionary publication references follow siteConfig", () => {
  const english = getDictionary("en");
  const hindi = getDictionary("hi");

  assert.equal(english.aboutPageBadge, `About ${siteConfig.name}`);
  assert.ok(hindi.aboutPageBadge.includes(siteConfig.name));
  assert.equal(
    hindi.newsletterUnavailable,
    "न्यूज़लेटर साइन-अप अभी जुड़ा नहीं है। कृपया बाद में देखें।",
  );
});

test("post localization keeps independent Hindi fields and reports incomplete fallback", () => {
  const post = {
    id: "post-1",
    slug: "bilingual-writing",
    title: "English title",
    subtitle: "English subtitle",
    excerpt: "English excerpt",
    content: [{ type: "paragraph", text: "English body" }],
    hi: {
      title: "हिंदी शीर्षक",
      subtitle: "हिंदी उपशीर्षक",
      excerpt: "हिंदी सारांश",
      content: [{ type: "paragraph", text: "हिंदी लेख" }],
      doc: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी दस्तावेज़" }] }] },
    },
  };

  const localized = localizePost(post, "hi");
  assert.equal(localized.title, post.hi.title);
  assert.equal(localized.excerpt, post.hi.excerpt);
  assert.equal(localized.content[0].text, "हिंदी लेख");
  assert.equal(hasTranslation(post, "hi"), true);
  assert.equal(hasTranslation(post, "en"), true);
  assert.equal(hasTranslation({ ...post, hi: undefined }, "hi"), false);
  assert.equal(
    hasTranslation({ ...post, hi: { ...post.hi, content: [], doc: undefined } }, "hi"),
    false,
  );

  const fallback = localizePost({ ...post, hi: { ...post.hi, content: [] } }, "hi");
  assert.equal(fallback.content[0].text, "English body");
});

test("untranslated Hindi metadata is canonicalized to English and marked noindex", () => {
  const untranslated = getLocalizedMetadata({
    lang: "hi",
    path: "/blog/an-english-article",
    title: "English title",
    description: "English description",
    hindiAvailable: false,
    type: "article",
  });

  assert.equal(
    untranslated.alternates?.canonical,
    `${siteConfig.url}/en/blog/an-english-article`,
  );
  assert.equal(untranslated.robots?.index, false);
  assert.equal(untranslated.alternates?.languages?.hi, undefined);

  const translated = getLocalizedMetadata({
    lang: "hi",
    path: "/blog/a-translated-article",
    title: "हिंदी शीर्षक",
    description: "हिंदी सारांश",
    hindiAvailable: true,
    type: "article",
  });
  assert.equal(
    translated.alternates?.canonical,
    `${siteConfig.url}/hi/blog/a-translated-article`,
  );
  assert.equal(
    translated.alternates?.languages?.hi,
    `${siteConfig.url}/hi/blog/a-translated-article`,
  );
});
