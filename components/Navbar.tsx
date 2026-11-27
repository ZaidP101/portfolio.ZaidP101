"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/theme-provider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { cn } from "@/lib/utils";
import { scrollToId, scrollToTop } from "@/lib/lenis";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActive("#contact");
        return;
      }

      const current = navLinks
        .map((link) => {
          const el = document.querySelector(link.href) as HTMLElement | null;
          return {
            href: link.href,
            top: el ? el.getBoundingClientRect().top + window.scrollY : Infinity,
          };
        })
        .filter((item) => item.top <= window.scrollY + 160)
        .pop();

      setActive(current?.href ?? "");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollToId(href);
  };

  const themeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="grid h-9 w-9 place-items-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <ScrollProgress />
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <div
          className={cn(
            "flex h-14 items-center justify-between rounded-full border px-3 backdrop-blur-xl transition-all duration-300 sm:px-4",
            scrolled
              ? "border-border/80 bg-background/80 shadow-lg shadow-black/5"
              : "border-border/50 bg-background/40"
          )}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
          >
            <span className="bg-brand-gradient grid h-8 w-8 place-items-center rounded-xl text-[0.7rem] font-bold text-primary-foreground shadow-[0_6px_20px_-8px_hsl(var(--primary))]">
              ZP
            </span>
            <span className="hidden text-foreground sm:inline">Zaid Patel</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {themeToggle}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav("#contact");
              }}
              className="bg-brand-gradient hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-primary-foreground shadow-[0_10px_28px_-12px_hsl(var(--primary))] transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-border/70 bg-card/40 text-muted-foreground md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-2 flex flex-col gap-1 rounded-2xl border border-border/80 bg-background/95 p-2 shadow-xl backdrop-blur-xl">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className={cn(
                      "rounded-xl px-4 py-2.5 text-sm transition-colors",
                      active === link.href
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-card/70 hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
