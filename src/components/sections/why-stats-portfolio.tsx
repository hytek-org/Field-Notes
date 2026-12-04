"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "$2.4B+", label: "Client valuation unlocked" },
  { value: "48+", label: "Flagship products shipped" },
  { value: "99.4%", label: "On-time milestone delivery" },
  { value: "14x", label: "Average conversion lift" },
];

const pillars = [
  {
    title: "Zero Agency Bloat",
    description:
      "You work directly with staff-level designers and engineers—never account managers.",
  },
  {
    title: "Weekly Shipped Builds",
    description:
      "Live staging URLs every Friday so you can feel the product in your hands.",
  },
  {
    title: "IP & Code Ownership",
    description:
      "Clean, documented TypeScript repositories that your internal team loves to inherit.",
  },
];

const projects = [
  {
    title: "Designing for Calm Focus",
    category: "Design & Craft · 6 min read",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Notes on Meaningful Work",
    category: "Work & Culture · 5 min read",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Everyday Ideas Worth Keeping",
    category: "Creativity · 4 min read",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85",
  },
];

export function WhyStatsPortfolioSection() {
  return (
    <>
      {/* Why Choose Us & Statistics */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                05 / Why Field Notes
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Built for teams that{" "}
                <span className="font-serif italic font-normal">
                  refuse average.
                </span>
              </h2>
              <div className="mt-8 space-y-6">
                {pillars.map((p) => (
                  <div key={p.title} className="flex gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {p.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Statistics Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8"
                  >
                    <div className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                      {stat.value}
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Gallery */}
      <section
        id="portfolio"
        className="border-t border-border/60 bg-muted/20 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                06 / Recent Dispatches
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Featured{" "}
                <span className="font-serif italic font-normal">
                  articles.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Thoughtful essays on design, work, creativity, and everyday ideas
              from the Field Notes journal.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {projects.map((project, idx) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/70 bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:underline underline-offset-4">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                    <span>{project.year}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
