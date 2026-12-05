"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getDictionary, getLocale } from "@/lib/i18n";

export function AboutSection() {
  const params = useParams<{ lang?: string }>();
  const lang = getLocale(params?.lang);
  const dict = getDictionary(lang);
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-border/70 bg-muted shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85"
                alt="Minimalist architectural studio workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
              {dict.aboutBadge}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {dict.aboutTitle}{" "}
              <span className="font-serif italic font-normal">
                {dict.aboutTitleItalic}
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.aboutP1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {dict.aboutP2}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border/70 pt-8">
              <div>
                <div className="font-display text-2xl font-semibold text-foreground">
                  EN / HI
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {dict.aboutStat1Desc}
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-foreground">
                  RSC + DAL
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {dict.aboutStat2Desc}
                </div>
              </div>
            </div>

            <Link
              href={`/${lang}#services`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              <span>{dict.aboutCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
