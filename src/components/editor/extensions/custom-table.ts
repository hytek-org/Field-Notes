import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";

export const CustomTableCell = TableCell.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      backgroundColor: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-bg") || null,
        renderHTML: (attributes) => {
          if (!attributes.backgroundColor) return {};
          return {
            "data-bg": String(attributes.backgroundColor),
            style: `background-color: ${String(attributes.backgroundColor)}`,
          };
        },
      },
    };
  },
});

export const CustomTableHeader = TableHeader.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      backgroundColor: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-bg") || null,
        renderHTML: (attributes) => {
          if (!attributes.backgroundColor) return {};
          return {
            "data-bg": String(attributes.backgroundColor),
            style: `background-color: ${String(attributes.backgroundColor)}`,
          };
        },
      },
    };
  },
});
