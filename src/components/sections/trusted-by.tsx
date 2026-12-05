"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { getDictionary, getLocale } from "@/lib/i18n";

const brands = [
  { name: "Vanguard Labs", symbol: "VL" },
  { name: "Monolith", symbol: "MN" },
  { name: "Aetheris", symbol: "AE" },
  { name: "Kinetix", symbol: "KX" },
  { name: "Solstice AI", symbol: "SL" },
  { name: "Northstar", symbol: "NS" },
];

export function TrustedBySection() {
  const params = useParams<{ lang?: string }>();
  const dict = getDictionary(getLocale(params?.lang));

  return (
    <section className="border-y border-border/60 bg-muted/25 py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-mono uppercase tracking-[0.22em] text-muted-foreground">
          {dict.trustedByTitle}
        </p>
        <div className="mt-7 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex items-center justify-center gap-2.5 text-muted-foreground/75 transition-colors hover:text-foreground"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border/80 bg-background font-mono text-[11px] font-semibold tracking-tighter text-foreground/80 transition-colors group-hover:border-foreground/40">
                {brand.symbol}
              </span>
              <span className="font-display text-sm font-semibold tracking-tight">
                {brand.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
