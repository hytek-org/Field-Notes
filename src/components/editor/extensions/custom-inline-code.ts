import Code from "@tiptap/extension-code";
import { resolveSupportedLanguage } from "@/lib/code-language";

export const CustomInlineCode = Code.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      language: {
        default: "text",
        parseHTML: (element) => {
          const explicit = element.getAttribute("data-language");
          if (explicit) return resolveSupportedLanguage(explicit);
          const match = element.className?.match(/language-([a-zA-Z0-9+#-]+)/);
          return resolveSupportedLanguage(match?.[1] ?? "text");
        },
        renderHTML: (attributes) => {
          const lang = resolveSupportedLanguage(
            typeof attributes.language === "string"
              ? attributes.language
              : "text",
          );
          if (lang === "text") return {};
          return {
            "data-language": lang,
            class: `language-${lang}`,
          };
        },
      },
    };
  },
});
