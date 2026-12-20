import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";
import type { Highlighter } from "shiki";
import {
  ALLOWED_LANGUAGES,
  resolveSupportedLanguage,
  type SupportedLanguage,
} from "@/lib/code-language";

const shikiPluginKey = new PluginKey("shikiCodeHighlight");

let clientHighlighterPromise: Promise<Highlighter> | null = null;
let cachedHighlighter: Highlighter | null = null;
const loadedLangs = new Set<SupportedLanguage>();

async function getClientHighlighter(
  lang: SupportedLanguage,
): Promise<Highlighter | null> {
  if (lang === "text") return null;

  if (!clientHighlighterPromise) {
    clientHighlighterPromise = import("shiki")
      .then(({ createHighlighter }) =>
        createHighlighter({
          themes: ["github-light", "github-dark"],
          langs: [lang],
        }),
      )
      .then((h) => {
        cachedHighlighter = h;
        loadedLangs.add(lang);
        return h;
      })
      .catch(() => {
        clientHighlighterPromise = null;
        return null as unknown as Highlighter;
      });
  }

  const highlighter = await clientHighlighterPromise;
  if (!highlighter) return null;

  if (!loadedLangs.has(lang) && ALLOWED_LANGUAGES.includes(lang)) {
    try {
      await highlighter.loadLanguage(lang);
      loadedLangs.add(lang);
    } catch {
      return null;
    }
  }

  return highlighter;
}

function buildDecorations(
  doc: ProseMirrorNode,
  highlighter: Highlighter | null,
): DecorationSet {
  if (!highlighter) return DecorationSet.empty;

  const decorations: Decoration[] = [];

  doc.descendants((node, pos) => {
    if (node.type.name !== "codeBlock") return;

    const lang = resolveSupportedLanguage(
      typeof node.attrs.language === "string" ? node.attrs.language : "text",
    );
    if (lang === "text" || !loadedLangs.has(lang)) return;

    const text = node.textContent;
    if (!text || text.length > 20_000) return;

    try {
      const tokenLines = highlighter.codeToTokensWithThemes(text, {
        lang,
        themes: {
          light: "github-light",
          dark: "github-dark",
        },
      });

      let offset = pos + 1;
      for (let lineIdx = 0; lineIdx < tokenLines.length; lineIdx++) {
        const line = tokenLines[lineIdx];
        for (const token of line) {
          const from = offset;
          const to = offset + token.content.length;
          offset = to;

          const light = token.variants.light?.color;
          const dark = token.variants.dark?.color;
          if (to > from && (light || dark)) {
            const style = [
              light ? `--code-light:${light}` : "",
              dark ? `--code-dark:${dark}` : "",
            ]
              .filter(Boolean)
              .join(";");

            decorations.push(
              Decoration.inline(from, to, {
                class: "code-token",
                style,
              }),
            );
          }
        }
        // Account for newline between lines
        if (lineIdx < tokenLines.length - 1) {
          offset += 1;
        }
      }
    } catch {
      // Ignore tokenization errors for incomplete/malformed code
    }
  });

  return DecorationSet.create(doc, decorations);
}

export const ShikiCodeHighlight = Extension.create({
  name: "shikiCodeHighlight",

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: shikiPluginKey,
        state: {
          init: (_, state) => {
            return buildDecorations(state.doc, cachedHighlighter);
          },
          apply: (tr, oldSet, _oldState, newState) => {
            if (tr.getMeta(shikiPluginKey)) {
              return buildDecorations(newState.doc, cachedHighlighter);
            }
            if (tr.docChanged) {
              return buildDecorations(newState.doc, cachedHighlighter);
            }
            return oldSet.map(tr.mapping, tr.doc);
          },
        },
        view: (editorView) => {
          let destroyed = false;

          const ensureLanguagesLoaded = () => {
            const langsToLoad = new Set<SupportedLanguage>();
            editorView.state.doc.descendants((node) => {
              if (node.type.name === "codeBlock") {
                const lang = resolveSupportedLanguage(
                  typeof node.attrs.language === "string"
                    ? node.attrs.language
                    : "text",
                );
                if (lang !== "text" && !loadedLangs.has(lang)) {
                  langsToLoad.add(lang);
                }
              }
            });

            if (langsToLoad.size === 0) return;

            void Promise.all(
              Array.from(langsToLoad).map((l) => getClientHighlighter(l)),
            ).then((results) => {
              if (destroyed) return;
              const found = results.find(Boolean) ?? null;
              if (found) {
                cachedHighlighter = found;
                editorView.dispatch(
                  editorView.state.tr.setMeta(shikiPluginKey, true),
                );
              }
            });
          };

          ensureLanguagesLoaded();

          return {
            update: (view, prevState) => {
              if (view.state.doc !== prevState.doc) {
                ensureLanguagesLoaded();
              }
            },
            destroy: () => {
              destroyed = true;
            },
          };
        },
        props: {
          decorations(state) {
            return this.getState(state);
          },
        },
      }),
    ];
  },
});
