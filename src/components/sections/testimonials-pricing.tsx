"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "Field Notes transformed our entire product perception. Our enterprise close rate doubled within sixty days of launching the new interface.",
    author: "Elena Rostova",
    role: "VP of Product, Vanguard Labs",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  },
  {
    quote:
      "Rarely do you find a studio that understands both editorial typography and React Server Components at this depth. Truly world-class.",
    author: "Marcus Vance",
    role: "Co-founder & CTO, Aetheris AI",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
];

const plans = [
  {
    name: "Sprint",
    price: "$18,000",
    period: "2-week intensive",
    description:
      "Ideal for high-impact landing pages, design audits, or interactive prototypes.",
    features: [
      "Senior Principal Designer & Engineer",
      "Custom Figma + Next.js deliverable",
      "Dark & light mode architecture",
      "100 Lighthouse performance target",
    ],
    featured: false,
  },
  {
    name: "Partner Retainer",
    price: "$32,000",
    period: "per month",
    description:
      "Embedded product design and frontend engineering for ambitious scaling teams.",
    features: [
      "Dedicated 2-person principal pod",
      "Full design system & token library",
      "Weekly production-ready PRs",
      "Priority Slack & async Loom reviews",
    ],
    featured: true,
  },
  {
    name: "Flagship",
    price: "Custom",
    period: "8–12 weeks",
    description:
      "Complete 0-to-1 product architecture, brand identity, and multi-platform launch.",
    features: [
      "End-to-end product & brand direction",
      "Custom motion & SVG/3D systems",
      "Enterprise accessibility audit",
      "Post-launch handoff & team training",
    ],
    featured: false,
  },
];

export function TestimonialsAndPricingSection() {
  return (
    <>
      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            07 / Partner Voices
          </span>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((t, idx) => (
              <motion.blockquote
                key={t.author}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-8 sm:p-10"
              >
                <p className="font-serif text-xl italic leading-relaxed text-foreground sm:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-8 flex items-center gap-3.5">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover border border-border"
                  />
                  <div>
                    <div className="font-display text-sm font-semibold text-foreground">
                      {t.author}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t.role}
                    </div>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="border-t border-border/60 bg-muted/20 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
              08 / Engagement
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Transparent,{" "}
              <span className="font-serif italic font-normal">
                outcome-aligned
              </span>{" "}
              models.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={cn(
                  "flex flex-col justify-between rounded-3xl border p-8 transition-all",
                  plan.featured
                    ? "border-foreground bg-foreground text-background shadow-2xl"
                    : "border-border/80 bg-card text-foreground",
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-full bg-background/15 px-3 py-1 text-[11px] font-mono uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-semibold tracking-tight">
                      {plan.price}
                    </span>
                    <span
                      className={cn(
                        "text-xs",
                        plan.featured
                          ? "text-background/70"
                          : "text-muted-foreground",
                      )}
                    >
                      / {plan.period}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      plan.featured
                        ? "text-background/80"
                        : "text-muted-foreground",
                    )}
                  >
                    {plan.description}
                  </p>

                  <ul className="mt-8 space-y-3 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90",
                    plan.featured
                      ? "bg-background text-foreground"
                      : "bg-foreground text-background",
                  )}
                >
                  <span>Select {plan.name}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
