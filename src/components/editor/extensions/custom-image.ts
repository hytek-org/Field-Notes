import Image from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { EditorImageNode } from "@/components/editor/editor-image-node";

export const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      caption: {
        default: "",
      },
      align: {
        default: "center",
      },
      width: {
        default: "100%",
      },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorImageNode);
  },
});
