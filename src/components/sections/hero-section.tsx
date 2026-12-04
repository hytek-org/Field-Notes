"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, ShieldCheck, Sparkles, Star } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle Ambient Lighting & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(120,119,198,0.14),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(120,119,198,0.22),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.06)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_50%,transparent_100%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-foreground" />
              <span>Next.js 16 &amp; React 19 Publishing Platform</span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span className="text-foreground">EN / HI Locales</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
              className="mt-7 font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            >
              Ideas, stories, and practical notes{" "}
              <span className="font-serif italic font-normal text-foreground/90">
                worth keeping.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Field Notes is a thoughtful, full-stack blog and digital
              publishing platform. Explore curated essays on design, work, and
              creativity—or step into the Editorial Studio to write, validate,
              and publish new articles.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background shadow-lg shadow-foreground/10 transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <span>Explore the Journal</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#showcase"
                className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/80 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-foreground/30 hover:bg-muted/60"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground/10 text-foreground">
                  <Play className="h-2.5 w-2.5 fill-current" />
                </span>
                <span>Inspect Architecture</span>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border/60 pt-7 text-xs text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {[
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
                    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80",
                  ].map((src, i) => (
                    <Image
                      key={i}
                      src={src}
                      alt="Client partner avatar"
                      width={26}
                      height={26}
                      className="h-6 w-6 rounded-full border border-background object-cover"
                    />
                  ))}
                </div>
                <span>Trusted by 40+ product leaders</span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-foreground">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span>4.98/5 partner satisfaction</span>
              </div>

              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-foreground" />
                <span>WCAG AA &amp; 100 Lighthouse</span>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            className="relative lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/70 bg-muted shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85"
                alt="Abstract architectural light and sculptural form"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />

              {/* Floating Glassmorphic UI Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-background/80 p-4 backdrop-blur-xl shadow-xl dark:border-white/10"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Editorial Pipeline
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-foreground">
                      RSC + Server Actions
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
                    <span className="font-mono text-xs font-semibold">99.9</span>
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "92%" }}
                    transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                    className="h-full rounded-full bg-foreground"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
