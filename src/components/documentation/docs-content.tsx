import Link from "next/link";
import type { ReactNode } from "react";
import { CheckSquare, Square, Link as LinkIcon } from "lucide-react";
import type { DocBlock } from "@/lib/documentation/docs-parser";
import { DocsCodeBlock } from "./docs-code-block";

function isSafeHref(href: string): boolean {
  if (href.startsWith("/") || href.startsWith("#")) return true;
  try {
    const parsed = new URL(href);
    return (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern =
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const part = match[0];
    if (part.startsWith("`") && part.endsWith("`")) {
      tokens.push(
        <code
          key={key++}
          className="rounded-md border border-border/70 bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>,
      );
    } else if (part.startsWith("**") && part.endsWith("**")) {
      tokens.push(
        <strong key={key++} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>,
      );
    } else if (part.startsWith("*") && part.endsWith("*")) {
      tokens.push(
        <em key={key++} className="italic">
          {part.slice(1, -1)}
        </em>,
      );
    } else if (part.startsWith("[")) {
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch && isSafeHref(linkMatch[2])) {
        const [, label, href] = linkMatch;
        if (href.startsWith("/") || href.startsWith("#")) {
          tokens.push(
            <Link
              key={key++}
              href={href}
              className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
            >
              {label}
            </Link>,
          );
        } else {
          tokens.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
            >
              {label}
            </a>,
          );
        }
      } else {
        tokens.push(part);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

export async function DocsContent({ blocks }: { blocks: DocBlock[] }) {
  return (
    <article className="min-w-0 max-w-none space-y-4 text-[15px] leading-7 text-foreground/90">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const Tag = `h${block.level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
            const classes: Record<number, string> = {
              1: "mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl",
              2: "group mt-10 scroll-mt-24 border-b border-border pb-2 font-display text-2xl font-semibold tracking-tight text-foreground",
              3: "group mt-8 scroll-mt-24 font-display text-lg font-semibold tracking-tight text-foreground",
              4: "mt-6 scroll-mt-24 font-display text-base font-semibold text-foreground",
              5: "mt-5 scroll-mt-24 text-sm font-semibold text-foreground",
              6: "mt-5 scroll-mt-24 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
            };
            return (
              <Tag key={index} id={block.id} className={classes[block.level]}>
                <a
                  href={`#${block.id}`}
                  className="inline-flex items-center gap-2 focus-visible:outline-none"
                >
                  <span>{renderInline(block.text)}</span>
                  {block.level === 2 || block.level === 3 ? (
                    <LinkIcon
                      className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              </Tag>
            );
          }

          case "paragraph":
            return (
              <p key={index} className="leading-7 text-muted-foreground">
                {renderInline(block.text)}
              </p>
            );

          case "image":
            if (!block.src.startsWith("/") || block.src.startsWith("//")) {
              return null;
            }
            return (
              <figure
                key={index}
                className="my-7 overflow-hidden rounded-xl border border-border bg-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- Preserve the intrinsic dimensions of Markdown-provided screenshots. */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                {block.alt ? (
                  <figcaption className="border-t border-border px-4 py-2.5 text-center text-xs text-muted-foreground">
                    {block.alt}
                  </figcaption>
                ) : null}
              </figure>
            );

          case "code":
            return (
              <DocsCodeBlock
                key={index}
                code={block.code}
                language={block.language}
              />
            );

          case "blockquote":
            return (
              <blockquote
                key={index}
                className="my-5 rounded-r-lg border-l-2 border-primary bg-muted/40 px-4 py-3 text-sm leading-6 text-muted-foreground"
              >
                {block.lines.map((line, i) => (
                  <p key={i}>{renderInline(line)}</p>
                ))}
              </blockquote>
            );

          case "list":
            if (block.ordered) {
              return (
                <ol
                  key={index}
                  className="my-4 list-decimal space-y-2 pl-6 text-muted-foreground"
                >
                  {block.items.map((item, i) => (
                    <li key={i} className="leading-7">
                      {renderInline(item.text)}
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul
                key={index}
                className="my-4 space-y-2 pl-1 text-muted-foreground"
              >
                {block.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-7">
                    {typeof item.checked === "boolean" ? (
                      item.checked ? (
                        <CheckSquare className="mt-1.5 h-4 w-4 shrink-0 text-primary" />
                      ) : (
                        <Square className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      )
                    ) : (
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-border"
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0 flex-1">
                      {renderInline(item.text)}
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "table":
            return (
              <div
                key={index}
                className="my-6 overflow-x-auto rounded-xl border border-border"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-muted/60 text-foreground">
                    <tr>
                      {block.headers.map((header, i) => (
                        <th
                          key={i}
                          className="border-b border-border px-4 py-2.5 font-semibold"
                        >
                          {renderInline(header)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-4 py-2.5 text-muted-foreground align-top"
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "hr":
            return <hr key={index} className="my-8 border-border" />;

          default:
            return null;
        }
      })}
    </article>
  );
}
