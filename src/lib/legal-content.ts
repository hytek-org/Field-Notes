export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDocument = {
  tabLabel: string;
  title: string;
  introduction: string;
  sections: LegalSection[];
};

export type LegalPageContent = {
  eyebrow: string;
  title: string;
  introduction: string;
  updated: string;
  reviewNoteTitle: string;
  reviewNote: string;
  contactTitle: string;
  contactDescription: string;
  contactAction: string;
  privacy: LegalDocument;
  terms: LegalDocument;
};

export const legalContent: Record<"en" | "hi", LegalPageContent> = {
  en: {
    eyebrow: "Site information",
    title: "Privacy & terms",
    introduction:
      "A clear explanation of the default Field Notes site, the information it handles, and the terms for using it.",
    updated: "Last reviewed: December 28, 2026",
    reviewNoteTitle: "For site operators",
    reviewNote:
      "Field Notes is a configurable starter, not a hosted service. Before using this page for a production publication, review it against your organization, location, hosting provider, enabled integrations, retention periods, and applicable law.",
    contactTitle: "Questions about privacy or these terms?",
    contactDescription:
      "For the Field Notes project, contact the maintainers. If you deploy this starter, replace this address with your own privacy contact.",
    contactAction: "Email the maintainers",
    privacy: {
      tabLabel: "Privacy",
      title: "Privacy policy",
      introduction:
        "This notice describes what the default Field Notes application does. The organization that operates a deployed copy is responsible for its own privacy practices and legal notices.",
      sections: [
        {
          heading: "Who is responsible",
          paragraphs: [
            "Field Notes is open-source publishing software, not a hosted CMS. The operator of the website you visit decides why and how visitor information is processed. For this project, the maintainer contact is listed below; another publisher using this starter must provide its own responsible organization and contact details.",
          ],
        },
        {
          heading: "Information handled by the default application",
          bullets: [
            "Theme preference: the selected light, dark, or system theme is stored in your browser's localStorage under the key “theme” until you clear it.",
            "Newsletter handoff: when you use the footer signup, the email address is briefly kept in browser session storage while opening the signup page. The page removes that session-storage entry after reading it; the address stays in an in-memory form store until you edit it or begin a valid, consented submission.",
            "Public content: published articles and their language versions are displayed publicly. The posts API returns published content and is not intended for private material.",
            "No built-in visitor account, hosted contact form, analytics service, advertising pixel, or cookie-based advertising tracker is included in the default application.",
          ],
        },
        {
          heading: "Newsletter subscriptions",
          paragraphs: [
            "Newsletter signup is disabled until the site operator configures a provider. If enabled, the application sends the email address, the visitor's explicit consent, and a server-generated consent timestamp to the endpoint configured by that operator. The application does not maintain its own subscriber database.",
            "The configured email provider receives and processes that information under its own terms and privacy notice. The operator is responsible for naming the provider, explaining its retention and transfer practices, and providing a working unsubscribe method. This starter does not include an unsubscribe endpoint.",
          ],
        },
        {
          heading: "Hosting, images, and other services",
          paragraphs: [
            "The application source does not add analytics or advertising trackers. The hosting, CDN, or security provider selected for a deployment may process connection data such as IP address, browser headers, request time, and security logs. Its practices depend on the operator's deployment configuration.",
            "Sample article images use Unsplash URLs and are served through the site's image optimization route. If an operator uses external images, the image host and deployment platform may receive technical request information. Links to GitHub and X open services with their own privacy practices. The default application does not send newsletter information to those services.",
          ],
        },
        {
          heading: "Storage and retention",
          paragraphs: [
            "Theme preference remains in localStorage until you remove it through your browser settings. The signup page removes the newsletter handoff from session storage after reading it. Its in-memory form value is cleared when you edit the address or begin a valid, consented submission; it is also discarded when the browser page is reloaded or closed.",
            "The application does not set a retention period for hosting logs or newsletter-provider records. The operator must configure and disclose retention with those providers. Do not put sensitive or confidential information into a newsletter address field or public article.",
          ],
        },
        {
          heading: "Your choices and rights",
          paragraphs: [
            "You can clear the theme preference in your browser's site-data settings. Newsletter subscribers should use the provider's unsubscribe link or contact the site operator. Depending on your location, you may have rights to access, correct, delete, or object to certain processing; contact the operator to make a request. The operator must respond under the laws that apply to its service.",
          ],
        },
        {
          heading: "Children's privacy",
          paragraphs: [
            "The default application is not designed to collect children's personal information. The site operator must set and publish any age-related rules required for its audience and jurisdiction.",
          ],
        },
        {
          heading: "Changes to this notice",
          paragraphs: [
            "The operator may update this notice when the site or its integrations change. The “Last reviewed” date above should be updated when the text is reviewed. Material changes should be communicated in a way appropriate to the service and applicable law.",
          ],
        },
      ],
    },
    terms: {
      tabLabel: "Terms",
      title: "Terms of use",
      introduction:
        "These terms cover use of a Field Notes website. The operator of each deployed site may need additional terms for its own publication and services.",
      sections: [
        {
          heading: "Scope and acceptance",
          paragraphs: [
            "By using this website, you agree to these terms and the privacy notice in the other tab. If you do not agree, do not use the site. These terms concern the deployed website; the Field Notes source code is separately governed by the MIT License in the repository.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: [
            "Use the site lawfully and do not disrupt it or other visitors. Do not attempt to bypass access controls, interfere with the service, introduce malicious code, scrape or overload endpoints in a harmful way, or use the site to violate another person's rights or applicable law.",
          ],
        },
        {
          heading: "Content and intellectual property",
          paragraphs: [
            "The Field Notes software is provided under the MIT License. That license applies to the software, not automatically to articles, photographs, trademarks, or other material published through a deployment. Content remains subject to the rights and licenses stated by its respective owner. Do not reproduce material unless you have permission or a lawful basis.",
            "If you operate a publication using this starter, you are responsible for having the rights and permissions needed for the content and media you publish.",
          ],
        },
        {
          heading: "Newsletter",
          paragraphs: [
            "Newsletter signup is optional and available only if the site operator configures an email provider. Subscribing requires your explicit consent. The configured provider may apply its own confirmation, delivery, and unsubscribe terms; use its unsubscribe mechanism to stop messages.",
          ],
        },
        {
          heading: "External services and links",
          paragraphs: [
            "The site may display externally hosted images or link to GitHub, X, and other third-party services. Those services are operated independently and have their own terms, privacy notices, availability, and security practices. The site operator does not control them.",
          ],
        },
        {
          heading: "Availability and disclaimer",
          paragraphs: [
            "The site and its content may change or become unavailable. The Field Notes starter is provided “as is,” without warranties, to the extent permitted by law. Nothing in these terms limits a consumer right or other protection that cannot legally be excluded.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the extent permitted by applicable law, the site operator is not liable for indirect or consequential loss arising from use of the site. This does not exclude liability that cannot lawfully be excluded or limited. The operator should adapt this section to the laws and services applicable to its deployment.",
          ],
        },
        {
          heading: "Updates and governing rules",
          paragraphs: [
            "The operator may revise these terms by publishing an updated version and changing the review date. This starter does not specify a governing-law jurisdiction because the deployment operator and location are not fixed. The operator must add jurisdiction-specific terms where appropriate; mandatory legal protections continue to apply.",
          ],
        },
      ],
    },
  },
  hi: {
    eyebrow: "साइट की जानकारी",
    title: "गोपनीयता और शर्तें",
    introduction:
      "Field Notes के डिफ़ॉल्ट साइट व्यवहार, संसाधित जानकारी और साइट उपयोग की शर्तों के बारे में स्पष्ट जानकारी।",
    updated: "अंतिम समीक्षा: 28 दिसंबर 2026",
    reviewNoteTitle: "साइट संचालकों के लिए",
    reviewNote:
      "Field Notes एक अनुकूलित किया जा सकने वाला स्टार्टर है, होस्ट की गई सेवा नहीं। इस पृष्ठ को किसी वास्तविक प्रकाशन में उपयोग करने से पहले इसे अपने संगठन, स्थान, होस्टिंग, सक्रिय इंटीग्रेशन, डेटा रखने की अवधि और लागू कानून के अनुसार जाँचें।",
    contactTitle: "गोपनीयता या इन शर्तों के बारे में सवाल हैं?",
    contactDescription:
      "Field Notes प्रोजेक्ट के लिए रखरखावकर्ताओं से संपर्क करें। यदि आप इस स्टार्टर को तैनात करते हैं, तो इस पते को अपने गोपनीयता संपर्क से बदलें।",
    contactAction: "रखरखावकर्ताओं को ईमेल करें",
    privacy: {
      tabLabel: "गोपनीयता",
      title: "गोपनीयता नीति",
      introduction:
        "यह सूचना बताती है कि Field Notes का डिफ़ॉल्ट एप्लिकेशन क्या करता है। तैनात कॉपी चलाने वाला संगठन यह तय करने और बताने के लिए जिम्मेदार है कि आगंतुकों की जानकारी कैसे संसाधित होती है।",
      sections: [
        {
          heading: "जिम्मेदारी किसकी है",
          paragraphs: [
            "Field Notes ओपन-सोर्स प्रकाशन सॉफ़्टवेयर है, होस्ट किया गया CMS नहीं। आप जिस वेबसाइट पर जाते हैं उसका संचालक तय करता है कि आगंतुकों की जानकारी क्यों और कैसे संसाधित की जाती है। इस प्रोजेक्ट के रखरखावकर्ता का संपर्क नीचे दिया गया है; इस स्टार्टर का उपयोग करने वाले अन्य प्रकाशकों को अपना जिम्मेदार संगठन और संपर्क बताना चाहिए।",
          ],
        },
        {
          heading: "डिफ़ॉल्ट एप्लिकेशन द्वारा संभाली जाने वाली जानकारी",
          bullets: [
            "थीम प्राथमिकता: चुनी गई light, dark या system थीम आपके ब्राउज़र के localStorage में “theme” नाम से तब तक रहती है जब तक आप इसे मिटाते नहीं।",
            "न्यूज़लेटर पृष्ठ पर जाना: फ़ुटर से साइन-अप खोलने पर ईमेल पता ब्राउज़र के session storage में थोड़ी देर रखा जाता है। साइन-अप पृष्ठ पढ़ने के बाद session storage से इसे हटा देता है; पता in-memory फ़ॉर्म स्टोर में तब तक रहता है जब तक आप इसे बदलते नहीं या वैध सहमति वाला submission शुरू नहीं करते।",
            "सार्वजनिक सामग्री: प्रकाशित लेख और उनके भाषा संस्करण सार्वजनिक रूप से दिखाए जाते हैं। Posts API प्रकाशित सामग्री लौटाता है; इसका उपयोग निजी सामग्री के लिए नहीं है।",
            "डिफ़ॉल्ट एप्लिकेशन में आगंतुक खाते, होस्ट किया गया संपर्क फ़ॉर्म, analytics सेवा, विज्ञापन pixel या cookie-आधारित विज्ञापन tracking शामिल नहीं है।",
          ],
        },
        {
          heading: "न्यूज़लेटर सदस्यता",
          paragraphs: [
            "जब तक साइट संचालक provider कॉन्फ़िगर नहीं करता, न्यूज़लेटर साइन-अप बंद रहता है। सक्षम होने पर एप्लिकेशन ईमेल पता, आगंतुक की स्पष्ट सहमति और सर्वर द्वारा बनाया गया सहमति-समय संचालक द्वारा कॉन्फ़िगर किए गए endpoint को भेजता है। एप्लिकेशन अपनी subscriber database नहीं रखता।",
            "कॉन्फ़िगर किया गया ईमेल provider अपनी शर्तों और गोपनीयता सूचना के अनुसार जानकारी प्राप्त और संसाधित करता है। Provider का नाम, डेटा रखने और स्थानांतरण की जानकारी बताना तथा काम करने वाला unsubscribe तरीका देना संचालक की जिम्मेदारी है। इस स्टार्टर में unsubscribe endpoint शामिल नहीं है।",
          ],
        },
        {
          heading: "होस्टिंग, चित्र और अन्य सेवाएं",
          paragraphs: [
            "एप्लिकेशन स्रोत में analytics या विज्ञापन tracking नहीं जोड़ी गई है। चुना गया hosting, CDN या सुरक्षा provider सेवा और सुरक्षा के लिए IP पता, browser headers, अनुरोध का समय और सुरक्षा logs जैसी connection जानकारी संसाधित कर सकता है। इसकी प्रक्रिया संचालक की deployment configuration पर निर्भर करती है।",
            "नमूना लेखों के चित्र Unsplash URL का उपयोग करते हैं और साइट के image optimization route से दिए जाते हैं। बाहरी चित्रों का उपयोग करने पर image host और deployment platform को तकनीकी request जानकारी मिल सकती है। GitHub और X के links अपनी अलग गोपनीयता नीतियों वाली सेवाएं खोलते हैं। डिफ़ॉल्ट एप्लिकेशन न्यूज़लेटर जानकारी उन सेवाओं को नहीं भेजता।",
          ],
        },
        {
          heading: "भंडारण और जानकारी रखने की अवधि",
          paragraphs: [
            "थीम प्राथमिकता localStorage में तब तक रहती है जब तक आप browser settings से इसे नहीं हटाते। साइन-अप पृष्ठ ईमेल पढ़ने के बाद session storage से उसे हटा देता है। ईमेल का in-memory फ़ॉर्म मान पता बदलने या वैध सहमति वाले submission की शुरुआत पर साफ़ होता है; browser page reload या बंद होने पर भी यह हट जाता है।",
            "एप्लिकेशन hosting logs या newsletter provider के records के लिए कोई अवधि तय नहीं करता। उन providers के साथ अवधि तय करना और बताना संचालक की जिम्मेदारी है। न्यूज़लेटर ईमेल या सार्वजनिक लेख में संवेदनशील या गोपनीय जानकारी न डालें।",
          ],
        },
        {
          heading: "आपके विकल्प और अधिकार",
          paragraphs: [
            "आप browser की site-data settings से थीम प्राथमिकता मिटा सकते हैं। न्यूज़लेटर रोकने के लिए provider का unsubscribe link इस्तेमाल करें या साइट संचालक से संपर्क करें। आपके स्थान के आधार पर आपको कुछ जानकारी देखने, सुधारने, मिटाने या उसके उपयोग पर आपत्ति करने के अधिकार हो सकते हैं। अनुरोध के लिए संचालक से संपर्क करें; संचालक लागू कानून के अनुसार जवाब देगा।",
          ],
        },
        {
          heading: "बच्चों की गोपनीयता",
          paragraphs: [
            "डिफ़ॉल्ट एप्लिकेशन बच्चों की व्यक्तिगत जानकारी एकत्र करने के लिए नहीं बनाया गया है। अपने पाठकों और क्षेत्र के लिए जरूरी आयु-संबंधी नियम तय करना और प्रकाशित करना साइट संचालक की जिम्मेदारी है।",
          ],
        },
        {
          heading: "इस सूचना में बदलाव",
          paragraphs: [
            "साइट या इंटीग्रेशन बदलने पर संचालक इस सूचना को अपडेट कर सकता है। समीक्षा होने पर ऊपर दी गई “अंतिम समीक्षा” तारीख अपडेट करें। महत्वपूर्ण बदलावों की सूचना सेवा और लागू कानून के अनुसार दी जानी चाहिए।",
          ],
        },
      ],
    },
    terms: {
      tabLabel: "शर्तें",
      title: "उपयोग की शर्तें",
      introduction:
        "ये शर्तें Field Notes वेबसाइट के उपयोग पर लागू होती हैं। तैनात साइट के संचालक को अपने प्रकाशन और सेवाओं के लिए अतिरिक्त शर्तें जोड़नी पड़ सकती हैं।",
      sections: [
        {
          heading: "दायरा और सहमति",
          paragraphs: [
            "इस वेबसाइट का उपयोग करके आप इन शर्तों और दूसरे टैब में दी गई गोपनीयता सूचना से सहमत होते हैं। असहमत होने पर साइट का उपयोग न करें। ये शर्तें तैनात वेबसाइट के लिए हैं; Field Notes स्रोत कोड पर repository का MIT License अलग से लागू होता है।",
          ],
        },
        {
          heading: "स्वीकार्य उपयोग",
          paragraphs: [
            "साइट का उपयोग कानून के अनुसार करें और साइट या अन्य आगंतुकों को बाधित न करें। प्रवेश नियंत्रण को पार करने, सेवा में हस्तक्षेप करने, हानिकारक कोड डालने, endpoints पर हानिकारक दबाव डालने, या किसी व्यक्ति के अधिकारों अथवा लागू कानून का उल्लंघन करने के लिए साइट का उपयोग न करें।",
          ],
        },
        {
          heading: "सामग्री और बौद्धिक संपदा",
          paragraphs: [
            "Field Notes सॉफ़्टवेयर MIT License के अंतर्गत उपलब्ध है। यह license सॉफ़्टवेयर पर लागू होता है, किसी तैनाती में प्रकाशित लेखों, तस्वीरों, ट्रेडमार्क या अन्य सामग्री पर अपने-आप नहीं। ऐसी सामग्री उसके संबंधित मालिक के अधिकारों और license के अधीन रहती है। अनुमति या वैध आधार के बिना सामग्री दोबारा प्रकाशित न करें।",
            "यदि आप इस स्टार्टर से प्रकाशन चलाते हैं, तो प्रकाशित सामग्री और मीडिया के लिए आवश्यक अधिकार और अनुमतियां प्राप्त करना आपकी जिम्मेदारी है।",
          ],
        },
        {
          heading: "न्यूज़लेटर",
          paragraphs: [
            "न्यूज़लेटर वैकल्पिक है और तभी उपलब्ध होगा जब साइट संचालक ईमेल provider कॉन्फ़िगर करे। सदस्यता के लिए आपकी स्पष्ट सहमति जरूरी है। Provider अपनी पुष्टि, ईमेल भेजने और unsubscribe की शर्तें लागू कर सकता है; संदेश रोकने के लिए उसका unsubscribe तरीका इस्तेमाल करें।",
          ],
        },
        {
          heading: "बाहरी सेवाएं और links",
          paragraphs: [
            "साइट बाहरी रूप से होस्ट किए गए चित्र दिखा सकती है या GitHub, X और अन्य third-party सेवाओं के links दे सकती है। ये सेवाएं स्वतंत्र रूप से चलती हैं और उनकी अपनी शर्तें, गोपनीयता सूचनाएं, उपलब्धता तथा सुरक्षा प्रक्रियाएं हैं। साइट संचालक उन्हें नियंत्रित नहीं करता।",
          ],
        },
        {
          heading: "उपलब्धता और अस्वीकरण",
          paragraphs: [
            "साइट और इसकी सामग्री बदल सकती है या उपलब्ध नहीं हो सकती। कानून जितनी अनुमति देता है, Field Notes starter बिना किसी warranty के “जैसा है” आधार पर दिया जाता है। ये शर्तें ऐसे उपभोक्ता अधिकार या सुरक्षा को सीमित नहीं करतीं जिन्हें कानूनन हटाया नहीं जा सकता।",
          ],
        },
        {
          heading: "दायित्व की सीमा",
          paragraphs: [
            "लागू कानून जितनी अनुमति देता है, साइट संचालक साइट के उपयोग से होने वाली अप्रत्यक्ष या परिणामी हानि के लिए जिम्मेदार नहीं होगा। ऐसा दायित्व इसमें शामिल नहीं है जिसे कानूनन सीमित या हटाया नहीं जा सकता। संचालक को इस अनुभाग को अपनी deployment पर लागू कानून और सेवाओं के अनुसार ढालना चाहिए।",
          ],
        },
        {
          heading: "बदलाव और लागू नियम",
          paragraphs: [
            "संचालक नया संस्करण प्रकाशित करके और समीक्षा तारीख बदलकर इन शर्तों को संशोधित कर सकता है। इस स्टार्टर में लागू कानून का क्षेत्र नहीं चुना गया है क्योंकि तैनाती का संचालक और स्थान तय नहीं हैं। जरूरत के अनुसार क्षेत्र-विशिष्ट शर्तें जोड़ना संचालक की जिम्मेदारी है; अनिवार्य कानूनी सुरक्षा फिर भी लागू रहती है।",
          ],
        },
      ],
    },
  },
};
