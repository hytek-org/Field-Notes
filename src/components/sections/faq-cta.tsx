"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    q: "How quickly can Field Notes start on a new engagement?",
    a: "We typically onboard 2–3 new partners per quarter. Once we align on scope, we can kick off within 5 business days with a dedicated principal designer and engineer.",
  },
  {
    q: "Do you deliver production code or only Figma files?",
    a: "Both. Our core strength is bridging art direction and production engineering—delivering clean, documented Next.js, TypeScript, and Tailwind CSS repositories ready for deployment.",
  },
  {
    q: "How do you handle dark mode and accessibility?",
    a: "Every component is engineered with semantic OKLCH tokens, tested for WCAG 2.1 AA contrast in both light and dark modes, and verified with keyboard and screen-reader workflows.",
  },
  {
    q: "Can we pause or scale our Partner Retainer?",
    a: "Yes. Retainers operate on a flexible monthly cadence with zero long-term lock-in, allowing you to scale up for major launches or pause between milestones.",
  },
];

export function FaqAndCtaSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <>
      {/* FAQ Accordion */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
              09 / Clarity
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Frequently asked{" "}
              <span className="font-serif italic font-normal">questions.</span>
            </h2>
          </div>

          <div className="mt-12 divide-y divide-border/70 border-y border-border/70">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-medium text-foreground sm:text-lg">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/80 bg-card text-foreground">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-foreground px-8 py-16 text-background shadow-2xl sm:px-14 sm:py-20 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-background/10 blur-3xl"
            />
            <div className="relative z-10 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-background/70">
                10 / Next Step
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">
                Ready to build something{" "}
                <span className="font-serif italic font-normal">
                  unforgettable?
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-background/80 sm:text-lg">
                Tell us about your product, timeline, and ambitions. We respond
                to every inquiry within 24 hours.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="mailto:hello@fieldnotes.studio"
                  className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
                >
                  <span>hello@fieldnotes.studio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-background/25 px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-background/10"
                >
                  <span>View Engagement Models</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
