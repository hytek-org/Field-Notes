import CodeBlock from "@tiptap/extension-code-block";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { EditorCodeBlock } from "@/components/editor/editor-code-block";
import { resolveSupportedLanguage } from "@/lib/code-language";

export const CustomCodeBlock = CodeBlock.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      language: {
        default: "typescript",
        parseHTML: (element) => {
          const explicit = element.getAttribute("data-language");
          if (explicit) return resolveSupportedLanguage(explicit);
          const codeEl = element.querySelector("code");
          const cls = codeEl?.className || element.className || "";
          const match = cls.match(/language-([a-zA-Z0-9+#-]+)/);
          return resolveSupportedLanguage(match?.[1] ?? "typescript");
        },
        renderHTML: (attributes) => {
          const lang = resolveSupportedLanguage(
            typeof attributes.language === "string"
              ? attributes.language
              : "typescript",
          );
          return {
            "data-language": lang,
            class: `language-${lang}`,
          };
        },
      },
      filename: {
        default: "",
        parseHTML: (element) => element.getAttribute("data-filename") || "",
        renderHTML: (attributes) => {
          const name =
            typeof attributes.filename === "string"
              ? attributes.filename.trim()
              : "";
          return name ? { "data-filename": name } : {};
        },
      },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorCodeBlock);
  },
});
