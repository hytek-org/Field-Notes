"use client";

import { useEffect, useState } from "react";

export interface FeatureChapterItem {
  index: string;
  id: string;
  title: string;
  kicker: string;
}

export function FeaturesChapterNav({
  chapters,
}: {
  chapters: FeatureChapterItem[];
}) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "");
  // A primitive dependency keeps the observer stable even if the parent
  // recreates the chapters array during a render.
  const chapterIds = chapters.map((chapter) => chapter.id).join("|");

  useEffect(() => {
    const ids = chapterIds ? chapterIds.split("|") : [];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        const nextId = visible[0]?.target.id;
        if (nextId) setActiveId(nextId);
      },
      {
        // The active chapter changes as its section enters the upper-middle
        // reading area, rather than flickering at the viewport edges.
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chapterIds]);

  return (
    <nav
      aria-label="Feature chapters"
      className="sticky top-16 z-30 w-full min-w-0 bg-background/85 py-3 backdrop-blur-xl"
    >
      <div className="mx-auto w-full max-w-7xl min-w-0 px-5 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-2xl bg-muted/45 p-1">
          <div className="flex w-full min-w-0 gap-1 overflow-x-auto overscroll-x-contain scroll-smooth no-scrollbar xl:justify-between">
            {chapters.map((chapter) => {
              const isActive = activeId === chapter.id;

              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "location" : undefined}
                  aria-label={`${chapter.index}. ${chapter.kicker}: ${chapter.title}`}
                  className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:min-w-0 xl:flex-1 xl:px-2 ${
                    isActive
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-background/60 hover:text-foreground"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive ? "text-primary" : "text-muted-foreground/70"
                    }`}
                  >
                    {chapter.index}
                  </span>
                  <span className="whitespace-nowrap font-medium">
                    {chapter.title}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
