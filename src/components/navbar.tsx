"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  Layers,
  Cpu,
  Compass,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const servicesDropdown = [
  {
    title: "Public Journal",
    description: "Browse published essays on design, work, and creativity.",
    href: "#portfolio",
    icon: Layers,
  },
  {
    title: "Editorial Studio",
    description: "Create, validate, and publish new articles in real time.",
    href: "#services",
    icon: Compass,
  },
  {
    title: "Interactive Preview",
    description: "Contextual article modals via Parallel & Intercepting Routes.",
    href: "#showcase",
    icon: Cpu,
  },
  {
    title: "Bilingual Routing",
    description: "Locale-aware English (/en) and Hindi (/hi) reading paths.",
    href: "#features",
    icon: Sparkles,
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journal", href: "#portfolio", hasDropdown: true },
  { label: "Features", href: "#features" },
  { label: "Architecture", href: "#showcase" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("Home");

  React.useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-[0_1px_24px_-8px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_24px_-8px_rgba(0,0,0,0.5)]"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="#home"
              onClick={() => setActiveSection("Home")}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-card shadow-xs transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo.png"
                  alt="Field Notes logo"
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-semibold tracking-tight text-foreground">
                  Field Notes
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground leading-none">
                  Journal
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {navLinks.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        className={cn(
                          "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                          activeSection === item.label
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                        aria-expanded={dropdownOpen}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            dropdownOpen && "rotate-180",
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute left-1/2 top-full mt-2 w-[420px] -translate-x-1/2 rounded-2xl border border-border/80 bg-popover/95 p-3 shadow-2xl backdrop-blur-xl"
                          >
                            <div className="grid grid-cols-1 gap-1">
                              {servicesDropdown.map((sub) => {
                                const Icon = sub.icon;
                                return (
                                  <Link
                                    key={sub.title}
                                    href={sub.href}
                                    onClick={() => {
                                      setDropdownOpen(false);
                                      setActiveSection("Services");
                                    }}
                                    className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-muted/70"
                                  >
                                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background text-foreground transition-colors group-hover:border-foreground/30">
                                      <Icon className="h-4 w-4" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium text-foreground">
                                        {sub.title}
                                      </div>
                                      <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                                        {sub.description}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveSection(item.label)}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      activeSection === item.label
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                    {activeSection === item.label && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute inset-x-3.5 -bottom-0.5 h-[1.5px] rounded-full bg-foreground"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark or light theme"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-card/80 text-foreground transition-all hover:border-foreground/40 hover:bg-muted"
              >
                {mounted ? (
                  resolvedTheme === "dark" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )
                ) : (
                  <span className="h-4 w-4" />
                )}
              </button>

              {/* Primary CTA */}
              <Link
                href="#contact"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <span>Open Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-card/80 text-foreground"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background/95 backdrop-blur-xl p-6 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.label);
                    setMobileOpen(false);
                  }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted/70"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-border">
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
                >
                  <span>Open Studio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
