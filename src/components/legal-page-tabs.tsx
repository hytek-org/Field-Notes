"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type {
  LegalDocument,
  LegalPageContent,
  LegalSection,
} from "@/lib/legal-content";

type Props = {
  content: LegalPageContent;
  contactEmail: string;
};

type TabId = "privacy" | "terms";

function LegalSections({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="space-y-9 sm:space-y-11">
      {sections.map((section) => (
        <section key={section.heading}>
          <h3 className="font-display text-lg font-medium tracking-tight text-foreground sm:text-xl">
            {section.heading}
          </h3>
          {section.paragraphs?.map((paragraph, index) => (
            <p
              key={`${section.heading}-paragraph-${index}`}
              className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8"
            >
              {paragraph}
            </p>
          ))}
          {section.bullets ? (
            <ul className="mt-4 space-y-3 pl-5 text-sm leading-7 text-muted-foreground marker:text-primary sm:text-base sm:leading-8">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="list-disc">
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

function LegalPanel({
  id,
  document,
  hidden,
}: {
  id: TabId;
  document: LegalDocument;
  hidden: boolean;
}) {
  return (
    <section
      role="tabpanel"
      id={`legal-panel-${id}`}
      aria-labelledby={`legal-tab-${id}`}
      tabIndex={0}
      hidden={hidden}
      className="outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <header className="border-b border-border pb-7 sm:pb-9">
        <h2
          id={`legal-document-${id}`}
          className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl"
        >
          {document.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          {document.introduction}
        </p>
      </header>
      <div className="pt-8 sm:pt-10">
        <LegalSections sections={document.sections} />
      </div>
    </section>
  );
}

export function LegalPageTabs({ content, contactEmail }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("privacy");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabs: { id: TabId; document: LegalDocument }[] = [
    { id: "privacy", document: content.privacy },
    { id: "terms", document: content.terms },
  ];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const tab = tabs[nextIndex];
      setActiveTab(tab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={`${content.privacy.tabLabel} / ${content.terms.tabLabel}`}
        className="inline-flex max-w-full rounded-full border border-border bg-muted/40 p-1"
      >
        {tabs.map(({ id, document }, index) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`legal-tab-${id}`}
              aria-selected={isActive}
              aria-controls={`legal-panel-${id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`min-h-10 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 ${
                isActive
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {document.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-3xl border border-border bg-card p-5 shadow-sm sm:mt-8 sm:p-9 lg:p-12">
        {tabs.map(({ id, document }) => (
          <LegalPanel
            key={id}
            id={id}
            document={document}
            hidden={activeTab !== id}
          />
        ))}
      </div>

      <aside className="mt-6 rounded-3xl border border-border bg-muted/30 p-5 sm:mt-8 sm:p-7">
        <h2 className="font-display text-lg font-medium text-foreground">
          {content.contactTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          {content.contactDescription}
        </p>
        <a
          href={`mailto:${contactEmail}`}
          className="mt-4 inline-flex min-h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {content.contactAction}
        </a>
      </aside>
    </div>
  );
}
