import type { BlogPost } from "@/types/post";

export const locales = ["en", "hi"] as const;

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
    latestFromJournal: "Latest from the Journal",
    recentlyPublished: "Recently",
    recentlyPublishedItalic: "published.",
    exploreAll: "Explore all articles",
    heroBadge: "Next.js 16 & React 19 Publishing Platform",
    heroBadgeRight: "EN / HI Locales",
    heroTitle: "Ideas, stories, and practical notes",
    heroTitleItalic: "worth keeping.",
    heroDesc:
      "Field Notes is a thoughtful, full-stack blog and digital publishing platform. Explore curated essays on design, work, and creativity—or step into the Editorial Studio to write, validate, and publish new articles.",
    heroPrimaryCta: "Explore the Journal",
    heroSecondaryCta: "Inspect Architecture",
    heroTrust1: "Trusted by 40+ product leaders",
    heroTrust2: "4.98/5 partner satisfaction",
    heroTrust3: "WCAG AA & 100 Lighthouse",
    heroCardLabel: "Editorial Pipeline",
    heroCardValue: "RSC + Server Actions",
    trustedByTitle: "Trusted by category-defining teams",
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
      "Field Notes is a modern, full-stack blog application built with Next.js 16 App Router, React 19, TypeScript, Server Components, Server Actions, and a controlled Data Access Layer.",
    aboutPageP2:
      "It combines a calm, distraction-free public reading experience with an integrated Editorial Studio for creating and publishing new articles.",
    browseJournal: "Browse the Journal",
    footerDesc:
      "Independent digital publishing platform & journal crafting thoughtful essays on design, work, and technology.",
    newsletterLabel: "Dispatch — Quarterly Notes",
    newsletterPlaceholder: "you@company.com",
    newsletterSuccess: "Subscribed. Welcome to Field Notes.",
    newsletterError: "Please enter a valid email address.",
    copyright: "© 2026 Field Notes. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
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
    latestFromJournal: "जर्नल से नवीनतम",
    recentlyPublished: "हाल ही में",
    recentlyPublishedItalic: "प्रकाशित।",
    exploreAll: "सभी लेख देखें",
    heroBadge: "Next.js 16 और React 19 प्रकाशन प्लेटफ़ॉर्म",
    heroBadgeRight: "EN / HI भाषाएं",
    heroTitle: "विचार, कहानियां और व्यावहारिक नोट्स",
    heroTitleItalic: "सहेजने योग्य।",
    heroDesc:
      "Field Notes एक विचारशील, फुल-स्टैक ब्लॉग और डिजिटल प्रकाशन प्लेटफ़ॉर्म है। डिज़ाइन, कार्य और रचनात्मकता पर चुनिंदा लेख पढ़ें—या नए लेख लिखने, सत्यापित करने और प्रकाशित करने के लिए संपादकीय स्टूडियो में जाएं।",
    heroPrimaryCta: "जर्नल देखें",
    heroSecondaryCta: "आर्किटेक्चर जांचें",
    heroTrust1: "40+ प्रोडक्ट लीडर्स का भरोसा",
    heroTrust2: "4.98/5 पार्टनर संतुष्टि",
    heroTrust3: "WCAG AA और 100 लाइटहाउस",
    heroCardLabel: "संपादकीय पाइपलाइन",
    heroCardValue: "RSC + Server Actions",
    trustedByTitle: "अग्रणी टीमों द्वारा विश्वसनीय",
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
      "Field Notes एक आधुनिक, फुल-स्टैक ब्लॉग एप्लिकेशन है जिसे Next.js 16 App Router, React 19, TypeScript, Server Components, Server Actions और एक नियंत्रित Data Access Layer के साथ बनाया गया है।",
    aboutPageP2:
      "यह एक शांत पठन अनुभव को नए लेख बनाने और प्रकाशित करने के लिए एक एकीकृत संपादकीय स्टूडियो के साथ जोड़ता है।",
    browseJournal: "जर्नल ब्राउज़ करें",
    footerDesc:
      "डिज़ाइन, कार्य और तकनीक पर विचारशील लेख प्रकाशित करने वाला स्वतंत्र डिजिटल प्रकाशन प्लेटफ़ॉर्म।",
    newsletterLabel: "डिस्पैच — त्रैमासिक नोट्स",
    newsletterPlaceholder: "you@company.com",
    newsletterSuccess: "सदस्यता सफल। Field Notes में आपका स्वागत है।",
    newsletterError: "कृपया एक मान्य ईमेल पता दर्ज करें।",
    copyright: "© 2026 Field Notes. सर्वाधिकार सुरक्षित।",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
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
  return value && isLocale(value) ? value : "en";
}

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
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
