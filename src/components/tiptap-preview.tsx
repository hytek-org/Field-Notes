"use client";

import * as React from "react";
import type { TiptapDoc, TiptapMark, TiptapNode } from "@/types/post";
import { CodeBlockCopy } from "@/components/code-block-copy";
import { extractYouTubeVideoId, isSafeUrl } from "@/lib/editor-validation";
import { resolveSupportedLanguage } from "@/lib/code-language";
import { cn } from "@/lib/utils";

function renderTextWithMarks(
  text: string,
  marks: TiptapMark[] | undefined,
  key: React.Key,
): React.ReactNode {
  let node: React.ReactNode = text;

  if (!marks || marks.length === 0) {
    return <React.Fragment key={key}>{node}</React.Fragment>;
  }

  for (const mark of marks) {
    switch (mark.type) {
      case "bold":
        node = <strong>{node}</strong>;
        break;
      case "italic":
        node = <em>{node}</em>;
        break;
      case "underline":
        node = <u>{node}</u>;
        break;
      case "strike":
        node = <s>{node}</s>;
        break;
      case "code": {
        const inlineLang = resolveSupportedLanguage(
          typeof mark.attrs?.language === "string"
            ? mark.attrs.language
            : "text",
        );
        node = (
          <code
            data-language={inlineLang !== "text" ? inlineLang : undefined}
            title={inlineLang !== "text" ? inlineLang : undefined}
            className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]"
          >
            {node}
          </code>
        );
        break;
      }
      case "subscript":
        node = <sub>{node}</sub>;
        break;
      case "superscript":
        node = <sup>{node}</sup>;
        break;
      case "textStyle": {
        const color =
          typeof mark.attrs?.color === "string" ? mark.attrs.color : undefined;
        if (color) node = <span style={{ color }}>{node}</span>;
        break;
      }
      case "highlight": {
        const bg =
          typeof mark.attrs?.color === "string"
            ? mark.attrs.color
            : "#fef3c7";
        node = (
          <mark
            style={{ backgroundColor: bg }}
            className="rounded px-1 text-foreground"
          >
            {node}
          </mark>
        );
        break;
      }
      case "link": {
        const href =
          typeof mark.attrs?.href === "string" ? mark.attrs.href : "";
        if (isSafeUrl(href)) {
          node = (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-primary underline underline-offset-4"
            >
              {node}
            </a>
          );
        }
        break;
      }
    }
  }

  return <React.Fragment key={key}>{node}</React.Fragment>;
}

function renderInline(nodes?: TiptapNode[]): React.ReactNode {
  if (!nodes) return null;
  return nodes.map((child, idx) => {
    if (child.type === "text") {
      return renderTextWithMarks(child.text ?? "", child.marks, idx);
    }
    if (child.type === "hardBreak") {
      return <br key={idx} />;
    }
    return null;
  });
}

function renderNode(node: TiptapNode, key: React.Key): React.ReactNode {
  const align =
    typeof node.attrs?.textAlign === "string" ? node.attrs.textAlign : undefined;
  const alignStyle = align
    ? ({ textAlign: align } as React.CSSProperties)
    : undefined;

  switch (node.type) {
    case "paragraph":
      return (
        <p key={key} style={alignStyle}>
          {renderInline(node.content)}
        </p>
      );

    case "heading": {
      const level = Number(node.attrs?.level ?? 2);
      const children = renderInline(node.content);
      if (level === 1) return <h1 key={key} style={alignStyle}>{children}</h1>;
      if (level === 2) return <h2 key={key} style={alignStyle}>{children}</h2>;
      if (level === 3) return <h3 key={key} style={alignStyle}>{children}</h3>;
      if (level === 4) return <h4 key={key} style={alignStyle}>{children}</h4>;
      if (level === 5) return <h5 key={key} style={alignStyle}>{children}</h5>;
      return <h6 key={key} style={alignStyle}>{children}</h6>;
    }

    case "bulletList":
      return (
        <ul key={key}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </ul>
      );

    case "orderedList":
      return (
        <ol key={key}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </ol>
      );

    case "listItem":
      return (
        <li key={key}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </li>
      );

    case "taskList":
      return (
        <ul key={key} className="not-prose my-6 list-none space-y-2 pl-0">
          {node.content?.map((child, i) => renderNode(child, i))}
        </ul>
      );

    case "taskItem": {
      const checked = Boolean(node.attrs?.checked);
      return (
        <li key={key} className="flex items-start gap-2.5">
          <input
            type="checkbox"
            checked={checked}
            readOnly
            aria-label="Task status"
            className="mt-1 h-4 w-4 rounded border-border accent-primary"
          />
          <div className={cn(checked && "line-through text-muted-foreground")}>
            {node.content?.map((child, i) => renderNode(child, i))}
          </div>
        </li>
      );
    }

    case "blockquote":
      return (
        <blockquote key={key}>
          {node.content?.map((child, i) => renderNode(child, i))}
        </blockquote>
      );

    case "horizontalRule":
      return <hr key={key} className="my-10 border-border" />;

    case "codeBlock": {
      const code = (node.content ?? []).map((n) => n.text ?? "").join("");
      const language = resolveSupportedLanguage(
        typeof node.attrs?.language === "string" ? node.attrs.language : "text",
      );
      const filename =
        typeof node.attrs?.filename === "string"
          ? node.attrs.filename
          : undefined;
      return (
        <figure
          key={key}
          className="not-prose my-6 overflow-hidden rounded-3xl border border-border/60 bg-card"
        >
          <figcaption className="flex items-center justify-between gap-4 border-b border-border/60 bg-muted/40 px-5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              {filename ? (
                <span className="truncate font-mono text-xs font-medium text-foreground">
                  {filename}
                </span>
              ) : (
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {language}
                </span>
              )}
              {filename && (
                <span className="rounded-full border border-border/60 bg-background px-2 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
                  {language}
                </span>
              )}
            </div>
            <CodeBlockCopy code={code} label={filename || language} />
          </figcaption>
          <div className="overflow-x-auto p-5">
            <pre className="m-0 font-mono text-xs leading-[1.7] text-foreground sm:text-[13px]">
              <code>{code}</code>
            </pre>
          </div>
        </figure>
      );
    }

    case "image": {
      const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
      if (!isSafeUrl(src)) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      const title =
        typeof node.attrs?.title === "string" ? node.attrs.title : undefined;
      const caption =
        typeof node.attrs?.caption === "string" ? node.attrs.caption : "";
      const imgAlign =
        typeof node.attrs?.align === "string" ? node.attrs.align : "center";
      const width =
        typeof node.attrs?.width === "string" ? node.attrs.width : "100%";

      return (
        <figure
          key={key}
          style={
            imgAlign === "full"
              ? { width: "100%" }
              : { width, maxWidth: "100%" }
          }
          className={cn(
            "not-prose my-8 overflow-hidden rounded-3xl border border-border/60 bg-card",
            imgAlign === "left"
              ? "mr-auto"
              : imgAlign === "right"
                ? "ml-auto"
                : "mx-auto",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            title={title}
            className="block h-auto w-full object-cover"
          />
          {caption && (
            <figcaption className="border-t border-border/50 px-4 py-2.5 text-center font-mono text-xs text-muted-foreground">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    }

    case "youtube": {
      const videoId = extractYouTubeVideoId(node.attrs?.src);
      if (!videoId) return null;
      return (
        <div
          key={key}
          className="not-prose my-8 aspect-video w-full overflow-hidden rounded-3xl border border-border/60 bg-muted"
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title="Embedded YouTube video"
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
            loading="lazy"
          />
        </div>
      );
    }

    case "table": {
      const rows = node.content ?? [];
      const headRows = rows.filter(
        (r) =>
          r.type === "tableRow" &&
          (r.content?.length ?? 0) > 0 &&
          r.content?.every((c) => c.type === "tableHeader"),
      );
      const bodyRows = rows.filter((r) => !headRows.includes(r));

      return (
        <div
          key={key}
          className="not-prose my-8 overflow-x-auto rounded-2xl border border-border/70 bg-card"
        >
          <table className="w-full border-collapse text-left text-sm">
            {headRows.length > 0 && (
              <thead>{headRows.map((row, i) => renderNode(row, i))}</thead>
            )}
            <tbody>{bodyRows.map((row, i) => renderNode(row, i))}</tbody>
          </table>
        </div>
      );
    }

    case "tableRow":
      return (
        <tr key={key} className="border-b border-border/60 last:border-b-0">
          {node.content?.map((cell, i) => renderNode(cell, i))}
        </tr>
      );

    case "tableHeader": {
      const colSpan = Number(node.attrs?.colspan);
      const rowSpan = Number(node.attrs?.rowspan);
      const bg =
        typeof node.attrs?.backgroundColor === "string"
          ? node.attrs.backgroundColor
          : undefined;
      return (
        <th
          key={key}
          colSpan={colSpan > 1 ? colSpan : undefined}
          rowSpan={rowSpan > 1 ? rowSpan : undefined}
          style={bg ? { backgroundColor: bg } : undefined}
          className="border-b border-r border-border/60 bg-muted/50 px-4 py-2.5 font-display font-medium text-foreground last:border-r-0 [&_p]:m-0 [&_p]:leading-relaxed"
        >
          {node.content?.map((child, i) => renderNode(child, i))}
        </th>
      );
    }

    case "tableCell": {
      const colSpan = Number(node.attrs?.colspan);
      const rowSpan = Number(node.attrs?.rowspan);
      const bg =
        typeof node.attrs?.backgroundColor === "string"
          ? node.attrs.backgroundColor
          : undefined;
      return (
        <td
          key={key}
          colSpan={colSpan > 1 ? colSpan : undefined}
          rowSpan={rowSpan > 1 ? rowSpan : undefined}
          style={bg ? { backgroundColor: bg } : undefined}
          className="border-r border-border/60 px-4 py-2.5 text-muted-foreground last:border-r-0 [&_p]:m-0 [&_p]:leading-relaxed"
        >
          {node.content?.map((child, i) => renderNode(child, i))}
        </td>
      );
    }

    default:
      return null;
  }
}

export function TiptapPreview({ doc }: { doc: TiptapDoc }) {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none min-h-105 prose-headings:font-display prose-headings:font-medium prose-headings:tracking-tight prose-p:leading-[1.8] prose-p:text-foreground/85 prose-a:text-primary prose-a:underline-offset-4 prose-li:leading-[1.75] prose-li:text-foreground/85">
      {doc.content.map((node, idx) => renderNode(node, idx))}
    </div>
  );
}
