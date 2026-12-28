import type { BlogPost } from "../types/post";
import { siteConfig } from "../config/site.ts";

export const locales = siteConfig.locales;

export type Locale = (typeof locales)[number];

const dictionaries = {
  en: {
    home: "Home",
    blog: "Blog",
    about: "About",
    features: "Features",
    architecture: "Architecture",
    contact: "Contact",
    studio: "Studio",
    openStudio: "Open Studio",
    journal: "Journal",
    theJournal: "The Journal",
    search: "Search by title, summary, or category...",
    readArticle: "Read article",
    backToArticles: "Back to articles",
    minRead: "min read",
    published: "published",
    draft: "draft",
    newArticle: "New Article",
    edit: "Edit",
    view: "View",
    publish: "Publish",
    unpublish: "Unpublish",
    delete: "Delete",
    deleteTitle: "Delete this article?",
    deleteDescription:
      "This article will be permanently deleted. This action cannot be undone.",
    cancel: "Cancel",
    confirmDelete: "Yes, delete",
    editorialStudio: "Editorial Studio",
    publicSite: "Public site",
    totalArticles: "total articles",
    drafts: "drafts",
    backToStudio: "Back to Studio",
    editArticle: "Edit",
    article: "article.",
    updateArticleDescription:
      "Update content, Hindi translation, or publishing status for",
    createArticle: "Create a new",
    createArticleItalic: "article.",
    createArticleDescription:
      "Compose in English and Hindi, configure taxonomy, and publish directly to the journal.",
    latestFromJournal: "Latest from the Journal",
    recentlyPublished: "Recently",
    recentlyPublishedItalic: "published.",
    exploreAll: "Explore all articles",
    heroBadge: "A Bilingual Editorial Starter for Next.js",
    heroBadgeRight: "EN / HI Locales",
    heroTitle: "Ideas, stories, and practical notes",
    heroTitleItalic: "worth keeping.",
    heroDesc:
      "Build a bilingual publication with English and Hindi article editing, a Tiptap-powered studio, and bring-your-own authentication, database, and media storage.",
    heroPrimaryCta: "Explore the Journal",
    heroSecondaryCta: "Inspect Architecture",
    heroCardLabel: "Editorial Pipeline",
    heroCardValue: "RSC + Server Actions",
    aboutBadge: "01 / About the Journal",
    aboutTitle: "A calm reading space,",
    aboutTitleItalic: "backed by modern architecture.",
    aboutP1:
      "Field Notes brings together a distraction-free public reading experience and a dedicated Editorial Studio. Visitors can browse published articles, search topics interactively, and read full essays in English or Hindi.",
    aboutP2:
      "Under the hood, it demonstrates Next.js 16 App Router patterns: Server Components, Server Actions, a controlled Data Access Layer, Cache Components, and bilingual English/Hindi routing.",
    aboutStat1Desc: "Locale-aware routing via proxy.ts",
    aboutStat2Desc: "Server-rendered & validated mutations",
    aboutCta: "Explore our capabilities",
    aboutPageBadge: "About Field Notes",
    aboutPageTitle1: "A journal for clear thinking,",
    aboutPageTitleItalic: "thoughtful work,",
    aboutPageTitle2: "and practical ideas.",
    aboutPageP1:
      "Field Notes is an open-source bilingual publishing starter built with the Next.js App Router, React, TypeScript, and a Tiptap-powered editorial studio.",
    aboutPageP2:
      "It combines a calm, distraction-free public reading experience with an integrated Editorial Studio for creating and publishing new articles.",
    browseJournal: "Browse the Journal",
    newsletterLabel: "Newsletter",
    newsletterHeading: "A thoughtful note from the journal",
    newsletterDescription:
      "Occasional stories and ideas worth keeping, delivered to your inbox.",
    newsletterPageDescription:
      "A quiet collection of essays, practical notes, and new ideas from the journal, delivered occasionally. No noise—just thoughtful reading when there is something worth sharing.",
    newsletterPrivacy:
      "By subscribing, you agree to receive occasional email updates. You can unsubscribe at any time.",
    newsletterBackToJournal: "Back to the journal",
    newsletterEmailLabel: "Email address",
    newsletterEmailPlaceholder: "you@example.com",
    newsletterSubscribe: "Subscribe",
    newsletterChecking: "Checking…",
    newsletterSubmitting: "Subscribing…",
    newsletterConsent:
      "I agree to receive occasional newsletter emails.",
    newsletterRequired: "Enter your email address.",
    newsletterInvalidEmail: "Enter a valid email address.",
    newsletterConsentRequired: "Please confirm you want to receive the newsletter.",
    newsletterSuccess:
      "Thanks for subscribing. Check your inbox if email confirmation is required.",
    newsletterAlreadySubscribed: "This email address is already subscribed.",
    newsletterUnavailableTitle: "Subscriptions aren't open just yet",
    newsletterUnavailable:
      "Newsletter signup is not connected yet. Please check back soon.",
    newsletterRateLimited:
      "Too many attempts. Please wait a moment before trying again.",
    newsletterError:
      "We couldn't complete your subscription. Please try again.",
    legalLink: "Legal",
    storageUnavailable:
      "Editorial writes are disabled until a persistent repository is configured.",
    copyright: "All rights reserved.",
    notFoundTitle: "Article not found",
    notFoundDesc: "This article may have been removed or is not published.",
    returnToJournal: "Return to the journal",
    previous: "Previous",
    next: "Next",
    showing: "Showing",
    of: "of",
    articles: "articles",
    pageLabel: "Page",
  },
  hi: {
    home: "होम",
    blog: "ब्लॉग",
    about: "परिचय",
    features: "विशेषताएं",
    architecture: "आर्किटेक्चर",
    contact: "संपर्क",
    studio: "स्टूडियो",
    openStudio: "स्टूडियो खोलें",
    journal: "जर्नल",
    theJournal: "जर्नल",
    search: "शीर्षक, सारांश या श्रेणी से खोजें...",
    readArticle: "लेख पढ़ें",
    backToArticles: "लेखों पर वापस जाएं",
    minRead: "मिनट का पठन",
    published: "प्रकाशित",
    draft: "ड्राफ्ट",
    newArticle: "नया लेख",
    edit: "संपादित करें",
    view: "देखें",
    publish: "प्रकाशित करें",
    unpublish: "अप्रकाशित करें",
    delete: "हटाएं",
    deleteTitle: "क्या आप यह लेख हटाना चाहते हैं?",
    deleteDescription:
      "यह लेख स्थायी रूप से हटा दिया जाएगा। इस कार्रवाई को पूर्ववत नहीं किया जा सकता।",
    cancel: "रद्द करें",
    confirmDelete: "हां, हटाएं",
    editorialStudio: "संपादकीय स्टूडियो",
    publicSite: "सार्वजनिक साइट",
    totalArticles: "कुल लेख",
    drafts: "ड्राफ्ट",
    backToStudio: "स्टूडियो पर वापस जाएं",
    editArticle: "संपादित करें",
    article: "लेख।",
    updateArticleDescription:
      "इस लेख की सामग्री, हिंदी अनुवाद या प्रकाशन स्थिति अपडेट करें",
    createArticle: "एक नया",
    createArticleItalic: "लेख बनाएं।",
    createArticleDescription:
      "अंग्रेज़ी और हिंदी में लेख लिखें, श्रेणी व टैग सेट करें, और सीधे जर्नल में प्रकाशित करें।",
    latestFromJournal: "जर्नल से नवीनतम",
    recentlyPublished: "हाल ही में",
    recentlyPublishedItalic: "प्रकाशित।",
    exploreAll: "सभी लेख देखें",
    heroBadge: "Next.js के लिए द्विभाषी संपादकीय स्टार्टर",
    heroBadgeRight: "EN / HI भाषाएं",
    heroTitle: "विचार, कहानियां और व्यावहारिक नोट्स",
    heroTitleItalic: "सहेजने योग्य।",
    heroDesc:
      "अंग्रेज़ी और हिंदी में लेख लिखने, Tiptap संपादकीय स्टूडियो इस्तेमाल करने और अपना प्रमाणीकरण, डेटाबेस व मीडिया स्टोरेज जोड़ने के लिए द्विभाषी प्रकाशन साइट बनाएं।",
    heroPrimaryCta: "जर्नल देखें",
    heroSecondaryCta: "आर्किटेक्चर जांचें",
    heroCardLabel: "संपादकीय पाइपलाइन",
    heroCardValue: "RSC + Server Actions",
    aboutBadge: "01 / जर्नल के बारे में",
    aboutTitle: "एक शांत पठन अनुभव,",
    aboutTitleItalic: "आधुनिक आर्किटेक्चर द्वारा समर्थित।",
    aboutP1:
      "Field Notes एक शांत सार्वजनिक पठन अनुभव और एक समर्पित संपादकीय स्टूडियो को एक साथ लाता है। पाठक प्रकाशित लेख ब्राउज़ कर सकते हैं, विषयों को खोज सकते हैं, और अंग्रेज़ी या हिंदी में पूरे लेख पढ़ सकते हैं।",
    aboutP2:
      "इसके पीछे Next.js 16 App Router पैटर्न काम करते हैं: Server Components, Server Actions, एक नियंत्रित Data Access Layer, Cache Components, और द्विभाषी अंग्रेज़ी/हिंदी रूटिंग।",
    aboutStat1Desc: "proxy.ts द्वारा भाषा-आधारित रूटिंग",
    aboutStat2Desc: "सर्वर-रेंडर और सत्यापित म्यूटेशन",
    aboutCta: "हमारी क्षमताएं देखें",
    aboutPageBadge: "Field Notes के बारे में",
    aboutPageTitle1: "स्पष्ट सोच,",
    aboutPageTitleItalic: "विचारशील कार्य,",
    aboutPageTitle2: "और व्यावहारिक विचारों का जर्नल।",
    aboutPageP1:
      "Field Notes एक ओपन-सोर्स द्विभाषी प्रकाशन स्टार्टर है, जो Next.js App Router, React, TypeScript और Tiptap संपादकीय स्टूडियो के साथ बनाया गया है।",
    aboutPageP2:
      "यह एक शांत पठन अनुभव को नए लेख बनाने और प्रकाशित करने के लिए एक एकीकृत संपादकीय स्टूडियो के साथ जोड़ता है।",
    browseJournal: "जर्नल ब्राउज़ करें",
    newsletterLabel: "न्यूज़लेटर",
    newsletterHeading: "जर्नल से एक विचारपूर्ण संदेश",
    newsletterDescription:
      "सहेजने योग्य कहानियां और विचार, कभी-कभी सीधे आपके इनबॉक्स में।",
    newsletterPageDescription:
      "जर्नल से निबंध, उपयोगी नोट्स और नए विचार कभी-कभी सीधे आपके इनबॉक्स में। बिना शोर के, केवल पढ़ने योग्य कुछ खास।",
    newsletterPrivacy:
      "सदस्यता लेकर आप कभी-कभी ईमेल अपडेट पाने के लिए सहमत होते हैं। आप किसी भी समय सदस्यता रद्द कर सकते हैं।",
    newsletterBackToJournal: "जर्नल पर वापस जाएं",
    newsletterEmailLabel: "ईमेल पता",
    newsletterEmailPlaceholder: "you@example.com",
    newsletterSubscribe: "सदस्यता लें",
    newsletterChecking: "जांच हो रही है…",
    newsletterSubmitting: "सदस्यता ली जा रही है…",
    newsletterConsent:
      "मैं कभी-कभी न्यूज़लेटर ईमेल पाने के लिए सहमत हूं।",
    newsletterRequired: "अपना ईमेल पता दर्ज करें।",
    newsletterInvalidEmail: "एक मान्य ईमेल पता दर्ज करें।",
    newsletterConsentRequired: "कृपया न्यूज़लेटर पाने की सहमति दें।",
    newsletterSuccess:
      "सदस्यता लेने के लिए धन्यवाद। पुष्टि आवश्यक होने पर अपना इनबॉक्स देखें।",
    newsletterAlreadySubscribed: "यह ईमेल पता पहले से सदस्यता में है।",
    newsletterUnavailableTitle: "न्यूज़लेटर सदस्यता अभी शुरू नहीं हुई है",
    newsletterUnavailable:
      "न्यूज़लेटर साइन-अप अभी जुड़ा नहीं है। कृपया बाद में देखें।",
    newsletterRateLimited:
      "बहुत अधिक प्रयास हुए। फिर से कोशिश करने से पहले थोड़ा इंतज़ार करें।",
    newsletterError:
      "आपकी सदस्यता पूरी नहीं हो सकी। कृपया फिर से कोशिश करें।",
    legalLink: "कानूनी जानकारी",
    storageUnavailable:
      "स्थायी रिपॉज़िटरी कॉन्फ़िगर होने तक संपादकीय बदलाव बंद हैं।",
    copyright: "सर्वाधिकार सुरक्षित।",
    notFoundTitle: "लेख नहीं मिला",
    notFoundDesc: "यह लेख हटाया जा चुका है या अभी प्रकाशित नहीं हुआ है।",
    returnToJournal: "जर्नल पर वापस जाएं",
    previous: "पिछला",
    next: "अगला",
    showing: "दिखा रहे हैं",
    of: "में से",
    articles: "लेख",
    pageLabel: "पृष्ठ",
  },
} satisfies Record<Locale, Record<string, string>>;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocale(value?: string): Locale {
  return value && isLocale(value) ? value : siteConfig.defaultLocale;
}

export function selectLocale(acceptLanguage?: string | null): Locale {
  const candidates = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [language = "", qualityPart] = entry.trim().split(";");
      const quality = qualityPart?.trim().startsWith("q=")
        ? Number(qualityPart.trim().slice(2))
        : 1;
      return { language: language.toLowerCase(), quality };
    })
    .filter(({ language, quality }) => language && quality > 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality);

  for (const { language } of candidates) {
    const locale = language.split("-")[0];
    if (isLocale(locale)) return locale;
  }

  return siteConfig.defaultLocale;
}

export function getDictionary(locale: Locale) {
  return Object.fromEntries(
    Object.entries(dictionaries[locale]).map(([key, value]) => [
      key,
      value.replaceAll("Field Notes", siteConfig.name),
    ]),
  ) as Record<keyof (typeof dictionaries)["en"], string>;
}

export function hasTranslation(post: BlogPost, locale: string): boolean {
  if (locale === "en") return true;
  if (locale !== "hi" || !post.hi) return false;

  const translationHasContent =
    post.hi.content?.length > 0 || (post.hi.doc?.content?.length ?? 0) > 0;

  return Boolean(
    post.hi.title?.trim() && post.hi.excerpt?.trim() && translationHasContent,
  );
}

export function localizePost(post: BlogPost, lang: string): BlogPost {
  if (lang === "hi" && post.hi) {
    return {
      ...post,
      title: post.hi.title || post.title,
      subtitle: post.hi.subtitle || post.subtitle,
      excerpt: post.hi.excerpt || post.excerpt,
      content:
        post.hi.content && post.hi.content.length > 0
          ? post.hi.content
          : post.content,
    };
  }
  return post;
}
