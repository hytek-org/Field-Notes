"use client";

import * as React from "react";
import {
  NodeViewContent,
  NodeViewWrapper,
  type NodeViewProps,
} from "@tiptap/react";
import { CodeBlockCopy } from "@/components/code-block-copy";
import {
  SUPPORTED_LANGUAGE_OPTIONS,
  resolveSupportedLanguage,
} from "@/lib/code-language";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function EditorCodeBlock({ node, updateAttributes }: NodeViewProps) {
  const language = resolveSupportedLanguage(
    typeof node.attrs.language === "string"
      ? node.attrs.language
      : "typescript",
  );
  const filename = String(node.attrs.filename || "");
  const codeText = node.textContent || "";

  return (
    <NodeViewWrapper className="not-prose my-6 overflow-hidden rounded-3xl border border-border/60 bg-card">
      <div
        contentEditable={false}
        className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-muted/40 px-4 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <Select
            value={language}
            onValueChange={(value) =>
              updateAttributes({
                language: resolveSupportedLanguage(value ?? "typescript"),
              })
            }
          >
            <SelectTrigger
              aria-label="Code block language"
              className="h-7 w-fit rounded-full px-3 font-mono text-[11px] text-foreground"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SUPPORTED_LANGUAGE_OPTIONS.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <input
            type="text"
            value={filename}
            onChange={(e) => updateAttributes({ filename: e.target.value })}
            placeholder="filename.ts (optional)"
            aria-label="Code block filename"
            className="h-7 w-40 rounded-full border border-border/60 bg-background px-3 font-mono text-[11px] text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none sm:w-52"
          />
        </div>

        <CodeBlockCopy code={codeText} label={filename || language} />
      </div>

      <div className="overflow-x-auto p-5">
        <pre className="m-0 font-mono text-xs leading-[1.7] text-foreground sm:text-[13px]">
          <code>
            <NodeViewContent />
          </code>
        </pre>
      </div>
    </NodeViewWrapper>
  );
}
