"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Cpu, Palette, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "tokens",
    label: "Design Tokens",
    icon: Palette,
    title: "Semantic theming across light & dark surfaces",
    description:
      "Every surface, border, and elevation token is calibrated in OKLCH color space for perceptual uniformity and effortless contrast.",
    metrics: [
      { label: "Contrast Ratio", value: "14.2:1" },
      { label: "Token Coverage", value: "100%" },
      { label: "Theme Switch", value: "< 16ms" },
    ],
    code: `export const surface = {
  light: "oklch(0.99 0.002 240)",
  dark: "oklch(0.14 0.005 240)",
  border: "oklch(0.5 0.01 240 / 0.14)",
};`,
  },
  {
    id: "motion",
    label: "Motion Engine",
    icon: Zap,
    title: "Physics-based micro-interactions",
    description:
      "Spring-driven transitions and layout animations that respond to user intent without ever blocking the main thread.",
    metrics: [
      { label: "Frame Budget", value: "120fps" },
      { label: "Layout Shift", value: "0.00 CLS" },
      { label: "Bundle Impact", value: "4.2 kB" },
    ],
    code: `<motion.div
  layoutId="active-indicator"
  transition={{ type: "spring", stiffness: 380, damping: 30 }}
/>`,
  },
  {
    id: "edge",
    label: "Edge Architecture",
    icon: Cpu,
    title: "Global edge rendering & zero-latency hydration",
    description:
      "Built on React Server Components and partial prefetching so every route transitions instantaneously.",
    metrics: [
      { label: "TTFB Global", value: "18ms" },
      { label: "Lighthouse", value: "100 / 100" },
      { label: "Uptime SLA", value: "99.99%" },
    ],
    code: `export const config = {
  runtime: "edge",
  partialPrefetching: true,
  cacheComponents: true,
};`,
  },
];

export function InteractiveShowcaseSection() {
  const [activeTab, setActiveTab] = React.useState(tabs[0].id);
  const current = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <section
      id="showcase"
      className="border-y border-border/60 bg-muted/25 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            04 / Interactive System
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Inspect the{" "}
            <span className="font-serif italic font-normal">architecture.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground">
            Switch between core system layers to see how we bridge visual craft
            and production engineering.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-background"
                    : "border border-border/80 bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="showcase-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Panel */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border/80 bg-card shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="p-8 md:p-12 lg:col-span-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {current.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-foreground/90">
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-foreground" />
                      <span>Zero-runtime CSS overhead</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-foreground" />
                      <span>Strict TypeScript &amp; automated visual tests</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border/70 pt-6">
                  {current.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-xl font-semibold text-foreground">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border/70 bg-muted/40 p-8 md:p-12 lg:col-span-6 lg:border-l lg:border-t-0 flex items-center">
                <div className="w-full rounded-2xl border border-border/80 bg-background p-5 font-mono text-xs sm:text-sm text-foreground shadow-inner overflow-x-auto">
                  <div className="mb-3 flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="ml-2 text-[11px] text-muted-foreground">
                      system.config.ts
                    </span>
                  </div>
                  <pre className="leading-relaxed text-foreground/90">
                    <code>{current.code}</code>
                  </pre>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
