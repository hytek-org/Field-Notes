import type { CSSProperties } from "react";
import { highlightCodeToTokens } from "@/lib/code-highlighter";
import { CodeBlockCopy } from "@/components/code-block-copy";

type DocsCodeBlockProps = {
  code: string;
  language?: string;
};

export async function DocsCodeBlock({
  code,
  language = "text",
}: DocsCodeBlockProps) {
  const highlighted = await highlightCodeToTokens(code, language);

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2 text-xs">
        <span className="font-mono font-medium uppercase tracking-wider text-muted-foreground">
          {highlighted.language}
        </span>
        <CodeBlockCopy code={code} />
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="m-0 font-mono text-[13px] leading-6 text-foreground">
          <code>
            {highlighted.lines.map((line, lineIndex) => (
              <span key={lineIndex} className="block min-h-[1.5rem]">
                {line.map((token, tokenIndex) => {
                  const style: CSSProperties = {};
                  if (token.lightColor) {
                    (style as Record<string, string>)["--code-light"] =
                      token.lightColor;
                  }
                  if (token.darkColor) {
                    (style as Record<string, string>)["--code-dark"] =
                      token.darkColor;
                  }
                  if (token.fontStyle && token.fontStyle & 1) {
                    style.fontStyle = "italic";
                  }
                  if (token.fontStyle && token.fontStyle & 2) {
                    style.fontWeight = 600;
                  }
                  return (
                    <span key={tokenIndex} className="code-token" style={style}>
                      {token.content}
                    </span>
                  );
                })}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
