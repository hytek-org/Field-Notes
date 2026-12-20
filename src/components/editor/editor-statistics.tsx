"use client";

import type { EditorStatistics } from "@/hooks/use-editor-statistics";

export function EditorStatisticsPanel({ stats }: { stats: EditorStatistics }) {
  const rows = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.characters },
    { label: "Without spaces", value: stats.charactersNoSpaces },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Headings", value: stats.headings },
    { label: "Reading time", value: `${stats.readingTimeMinutes} min` },
  ];

  return (
    <div className="space-y-3">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Article Statistics
      </h3>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:grid-cols-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-2 border-b border-border/40 pb-1.5"
          >
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="font-mono font-medium tabular-nums text-foreground">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
