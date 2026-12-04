"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const footerLinks = {
  Studio: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Selected Work", href: "#portfolio" },
    { label: "Pricing", href: "#pricing" },
  ],
  Capabilities: [
    { label: "Design Systems", href: "#features" },
    { label: "Product Architecture", href: "#services" },
    { label: "Interactive Showcase", href: "#showcase" },
    { label: "Edge Engineering", href: "#showcase" },
  ],
  Connect: [
    { label: "hello@fieldnotes.studio", href: "mailto:hello@fieldnotes.studio" },
    { label: "San Francisco / Remote", href: "#contact" },
    { label: "X (Twitter)", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-border/70 bg-muted/25">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <Link href="#home" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-card">
                <Image
                  src="/images/logo.png"
                  alt="Field Notes logo"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-display text-base font-semibold tracking-tight text-foreground">
                Field Notes
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Independent digital product &amp; architecture studio crafting
              category-defining software for ambitious teams.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-7 max-w-sm" noValidate>
              <label
                htmlFor="footer-newsletter"
                className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
              >
                Dispatch — Quarterly Notes
              </label>
              <div className="mt-2.5 flex items-center gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="you@company.com"
                  className="h-10 w-full rounded-full border border-border/80 bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-90"
                >
                  {submitted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {error && (
                <p className="mt-2 text-xs text-destructive">{error}</p>
              )}
              {submitted && (
                <p className="mt-2 text-xs text-foreground">
                  Subscribed. Welcome to Field Notes.
                </p>
              )}
            </form>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Field Notes Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#contact" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="#contact" className="hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
