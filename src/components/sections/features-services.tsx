"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Zap,
  Shield,
  Compass,
  Code2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Layers,
    title: "Public Reading Experience",
    description:
      "Clean, editorial-grade article cards, interactive search, and dynamic article detail pages with not-found handling.",
    span: "md:col-span-2",
  },
  {
    icon: Zap,
    title: "Interactive Article Preview",
    description:
      "Contextual article modals powered by Next.js Parallel Routes and Intercepting Routes, preserving direct URLs.",
    span: "md:col-span-1",
  },
  {
    icon: Shield,
    title: "Editorial Studio & DAL",
    description:
      "Dedicated publishing workspace with server-side validation, Server Actions, and controlled Data Access Layer.",
    span: "md:col-span-1",
  },
  {
    icon: Compass,
    title: "Bilingual i18n & SEO",
    description:
      "English (/en) and Hindi (/hi) locale-aware routing via proxy.ts, canonical metadata, sitemap, and robots.txt.",
    span: "md:col-span-2",
  },
];

const services = [
  {
    number: "01",
    title: "Blog & Reading Routes",
    description:
      "Browse recently published notes on /en, filter all articles on /en/blog, and read full essays at /en/blog/[slug].",
    tags: ["RSC", "Dynamic Routes", "Search"],
  },
  {
    number: "02",
    title: "Editorial Studio",
    description:
      "Create and publish new articles from /en/studio/posts/new with server-side validation and instant cache invalidation.",
    tags: ["Server Actions", "Validation", "Studio"],
  },
  {
    number: "03",
    title: "API & Event Streaming",
    description:
      "Read-only /api/posts endpoints, real-time /api/activity streams, and /api/cache-webhook invalidation.",
    tags: ["Route Handlers", "SSE", "Caching"],
  },
];

export function FeaturesAndServicesSection() {
  return (
    <>
      {/* Features Bento Section */}
      <section
        id="features"
        className="border-t border-border/60 bg-muted/20 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
              02 / Foundation
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Engineered for precision,{" "}
              <span className="font-serif italic font-normal">
                built to endure.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`group relative overflow-hidden rounded-3xl border border-border/80 bg-card p-8 transition-all duration-300 hover:border-foreground/30 hover:shadow-lg ${feat.span}`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-background text-foreground transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                03 / Capabilities
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Focused disciplines,{" "}
                <span className="font-serif italic font-normal">
                  singular quality.
                </span>
              </h2>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-muted-foreground"
            >
              <span>Request a capability deck</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 divide-y divide-border/70 border-y border-border/70">
            {services.map((service, idx) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group grid grid-cols-1 items-center gap-6 py-9 md:grid-cols-12"
              >
                <div className="font-mono text-sm text-muted-foreground md:col-span-2">
                  {service.number}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-semibold text-foreground transition-transform duration-300 group-hover:translate-x-1">
                    {service.title}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 md:col-span-2 md:justify-end">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/80 bg-muted/50 px-3 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
