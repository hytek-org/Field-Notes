import type { ArticleBlock, TiptapDoc } from "@/types/post";
import { CodeBlock } from "@/components/code-block";
import { TiptapDocRenderer } from "@/components/tiptap-doc-renderer";
import { cn } from "@/lib/utils";

export function ArticleBlocks({
  blocks,
  doc,
}: {
  blocks: ArticleBlock[];
  doc?: TiptapDoc;
}) {
  if (doc && doc.content.length > 0) {
    return <TiptapDocRenderer doc={doc} />;
  }
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-[68ch] prose-headings:font-display prose-headings:font-medium prose-headings:tracking-tight prose-p:leading-[1.8] prose-p:text-foreground/85 prose-a:text-primary prose-a:underline-offset-4 prose-li:leading-[1.75] prose-li:text-foreground/85">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={index}>{block.text}</p>;

          case "heading":
            if (block.level === 2) {
              return (
                <h2 key={index} className="mt-12 mb-4 text-2xl sm:text-[1.65rem]">
                  {block.text}
                </h2>
              );
            }
            return (
              <h3 key={index} className="mt-8 mb-3 text-xl">
                {block.text}
              </h3>
            );

          case "list":
            if (block.style === "ordered") {
              return (
                <ol key={index} className="my-6 space-y-2">
                  {block.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={index} className="my-6 space-y-2">
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );

          case "code":
            return (
              <CodeBlock
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
              />
            );

          case "callout":
            return (
              <aside
                key={index}
                className={cn(
                  "not-prose my-8 border-l-2 py-1 pl-5",
                  block.tone === "warning"
                    ? "border-destructive"
                    : "border-primary",
                )}
              >
                <div className="font-display text-sm font-medium text-foreground">
                  {block.title}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {block.text}
                </p>
              </aside>
            );
        }
      })}
    </div>
  );
}
