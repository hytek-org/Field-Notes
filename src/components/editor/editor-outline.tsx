"use client";

import type { OutlineItem } from "@/hooks/use-editor-outline";
import { cn } from "@/lib/utils";

export function EditorOutline({
  items,
  activePos,
  onSelect,
}: {
  items: OutlineItem[];
  activePos: number | null;
  onSelect: (pos: number) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Document Outline
      </h3>
      {items.length === 0 ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          Add headings (H1–H6) to generate a navigable outline.
        </p>
      ) : (
        <nav aria-label="Document outline" className="space-y-0.5">
          {items.map((item) => {
            const isActive = item.pos === activePos;
            const indent = Math.max(0, item.level - 1) * 12;
            return (
              <button
                key={`${item.id}-${item.pos}`}
                type="button"
                onClick={() => onSelect(item.pos)}
                style={{ paddingLeft: `${10 + indent}px` }}
                className={cn(
                  "block w-full truncate rounded-lg py-1.5 pr-3 text-left text-xs transition-colors",
                  isActive
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                )}
              >
                {item.text}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
