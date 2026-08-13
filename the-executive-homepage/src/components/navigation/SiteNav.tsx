"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open
            ? "border-b border-[var(--color-line)] bg-[var(--color-ivory)]/95 backdrop-blur"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-editorial flex h-20 items-center justify-between sm:h-24">
          <Link
            href="/"
            className={cn(
              "font-display text-[1.05rem] font-medium tracking-[0.06em] transition-colors duration-500 sm:text-lg",
              scrolled || open ? "text-[var(--color-ink)]" : "text-white",
            )}
          >
            THE&nbsp;EXECUTIVE
          </Link>

          <nav
            className={cn(
              "hidden items-center gap-9 text-sm font-medium tracking-wide lg:flex",
              scrolled || open ? "text-[var(--color-ink)]" : "text-white",
            )}
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 opacity-90 transition-opacity hover:opacity-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/book"
              className={cn(
                "hidden border-b pb-1 text-sm font-medium tracking-wide transition-colors duration-500 sm:inline-block",
                scrolled || open
                  ? "border-[var(--color-ink)] text-[var(--color-ink)]"
                  : "border-white/70 text-white",
              )}
            >
              Book Your Spot
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "relative z-10 flex h-9 w-9 flex-col items-center justify-center gap-[6px]",
                scrolled || open ? "text-[var(--color-ink)]" : "text-white",
              )}
            >
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[var(--color-deep)] px-[var(--gutter)]"
          >
            <nav className="mx-auto flex w-full max-w-xl flex-col gap-1">
              {primaryNav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-white/10 py-4"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl font-light text-[var(--color-ivory)] transition-opacity hover:opacity-70 sm:text-5xl"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 * primaryNav.length, ease: [0.16, 1, 0.3, 1] }}
                className="pt-8"
              >
                <Link
                  href="/book"
                  onClick={() => setOpen(false)}
                  className="inline-flex border-b border-[var(--color-brass-bright)] pb-1 text-lg text-[var(--color-brass-bright)]"
                >
                  Book Your Spot
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
