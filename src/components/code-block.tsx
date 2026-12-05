import * as React from "react";
import { highlightCodeToTokens } from "@/lib/code-highlighter";
import { CodeBlockCopy } from "@/components/code-block-copy";

type CodeBlockProps = {
  code: string;
  language?: string;
  filename?: string;
};

export async function CodeBlock({
  code,
  language = "text",
  filename,
}: CodeBlockProps) {
  const safeCode = typeof code === "string" ? code : "";
  const { language: resolvedLang, lines } = await highlightCodeToTokens(
    safeCode,
    language,
  );
  const label = filename || resolvedLang;

  return (
    <figure
      aria-label={`Code snippet: ${label}`}
      className="not-prose my-8 overflow-hidden rounded-3xl border border-border/60 bg-card"
    >
      <figcaption className="flex items-center justify-between gap-4 border-b border-border/60 bg-muted/40 px-5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {filename ? (
            <span className="truncate font-mono text-xs font-medium text-foreground">
              {filename}
            </span>
          ) : (
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {resolvedLang}
            </span>
          )}
          {filename && resolvedLang !== "text" && (
            <span className="rounded-full border border-border/60 bg-background px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {resolvedLang}
            </span>
          )}
        </div>
        <CodeBlockCopy code={safeCode} label={label} />
      </figcaption>

      <div className="overflow-x-auto p-5">
        <pre className="m-0 font-mono text-xs leading-[1.7] text-foreground sm:text-[13px]">
          <code>
            {lines.map((line, lineIdx) => (
              <React.Fragment key={lineIdx}>
                {line.map((token, tokenIdx) => {
                  const style: React.CSSProperties & {
                    "--code-light"?: string;
                    "--code-dark"?: string;
                  } = {};
                  if (token.lightColor) {
                    style["--code-light"] = token.lightColor;
                  }
                  if (token.darkColor) {
                    style["--code-dark"] = token.darkColor;
                  }
                  const isItalic = token.fontStyle === 1;
                  const isBold = token.fontStyle === 2;

                  return (
                    <span
                      key={tokenIdx}
                      style={style}
                      className={`code-token${isItalic ? " italic" : ""}${isBold ? " font-semibold" : ""}`}
                    >
                      {token.content}
                    </span>
                  );
                })}
                {lineIdx < lines.length - 1 ? "\n" : null}
              </React.Fragment>
            ))}
          </code>
        </pre>
      </div>
    </figure>
  );
}
