import { Node, mergeAttributes } from "@tiptap/core";
import { extractYouTubeVideoId } from "@/lib/editor-validation";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    youtube: {
      setYouTubeVideo: (options: { src: string }) => ReturnType;
    };
  }
}

export const YouTubeEmbed = Node.create({
  name: "youtube",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'iframe[src*="youtube"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const videoId = extractYouTubeVideoId(HTMLAttributes.src);
    if (!videoId) {
      return ["div", { "data-invalid-youtube": "true" }];
    }

    return [
      "div",
      {
        class:
          "my-6 aspect-video w-full overflow-hidden rounded-3xl border border-border/60 bg-muted",
      },
      [
        "iframe",
        mergeAttributes(HTMLAttributes, {
          src: `https://www.youtube-nocookie.com/embed/${videoId}`,
          class: "h-full w-full border-0",
          allow:
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
          allowfullscreen: "true",
          sandbox: "allow-scripts allow-same-origin allow-presentation",
          loading: "lazy",
          title: "Embedded YouTube video",
        }),
      ],
    ];
  },

  addCommands() {
    return {
      setYouTubeVideo:
        (options) =>
        ({ commands }) => {
          const videoId = extractYouTubeVideoId(options.src);
          if (!videoId) return false;
          return commands.insertContent({
            type: this.name,
            attrs: {
              src: `https://www.youtube-nocookie.com/embed/${videoId}`,
            },
          });
        },
    };
  },
});
