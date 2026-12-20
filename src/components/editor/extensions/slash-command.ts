import { Extension } from "@tiptap/core";
import Suggestion, { type SuggestionOptions } from "@tiptap/suggestion";
import { ReactRenderer } from "@tiptap/react";
import {
  EditorSlashMenu,
  SLASH_COMMANDS,
  type SlashCommandItem,
  type SlashMenuHandle,
} from "@/components/editor/editor-slash-menu";

export function createSlashCommandExtension() {
  return Extension.create({
    name: "slashCommand",

    addOptions() {
      return {
        suggestion: {
          char: "/",
          startOfLine: false,
          items: ({ query }: { query: string }) => {
            const q = query.trim().toLowerCase();
            if (!q) return SLASH_COMMANDS;
            return SLASH_COMMANDS.filter(
              (item) =>
                item.title.toLowerCase().includes(q) ||
                item.keywords.some((kw) => kw.includes(q)),
            );
          },
          command: ({ editor, range, props }) => {
            const item = props as SlashCommandItem;
            const dispatchAction = (action: "image" | "link" | "youtube") => {
              window.dispatchEvent(
                new CustomEvent("field-notes-slash-action", { detail: action }),
              );
            };
            item.action({
              editor,
              range,
              openImagePicker: () => dispatchAction("image"),
              openLinkModal: () => dispatchAction("link"),
              openYouTubeModal: () => dispatchAction("youtube"),
            });
          },
          render: () => {
            let component: ReactRenderer<SlashMenuHandle> | null = null;
            let popupEl: HTMLDivElement | null = null;

            const positionPopup = (
              clientRect?: (() => DOMRect | null) | null,
            ) => {
              if (!popupEl || !clientRect) return;
              const rect = clientRect();
              if (!rect) return;
              popupEl.style.position = "fixed";
              popupEl.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - 300))}px`;
              popupEl.style.top = `${Math.min(rect.bottom + 8, window.innerHeight - 300)}px`;
              popupEl.style.zIndex = "60";
            };

            return {
              onStart: (props) => {
                component = new ReactRenderer(EditorSlashMenu, {
                  props: {
                    items: props.items,
                    command: (item: SlashCommandItem) => props.command(item),
                  },
                  editor: props.editor,
                });

                popupEl = document.createElement("div");
                popupEl.appendChild(component.element);
                document.body.appendChild(popupEl);
                positionPopup(props.clientRect);
              },

              onUpdate: (props) => {
                component?.updateProps({
                  items: props.items,
                  command: (item: SlashCommandItem) => props.command(item),
                });
                positionPopup(props.clientRect);
              },

              onKeyDown: (props) => {
                if (props.event.key === "Escape") {
                  popupEl?.remove();
                  popupEl = null;
                  component?.destroy();
                  component = null;
                  return true;
                }
                return component?.ref?.onKeyDown(props.event) ?? false;
              },

              onExit: () => {
                popupEl?.remove();
                popupEl = null;
                component?.destroy();
                component = null;
              },
            };
          },
        } satisfies Partial<SuggestionOptions<SlashCommandItem>>,
      };
    },

    addProseMirrorPlugins() {
      return [
        Suggestion({
          editor: this.editor,
          ...this.options.suggestion,
        }),
      ];
    },
  });
}
