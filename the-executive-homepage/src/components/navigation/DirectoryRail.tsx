"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const chapters = [
  { id: "arrival", index: "01", label: "Arrival" },
  { id: "philosophy", index: "02", label: "Philosophy" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "spaces", index: "04", label: "Spaces" },
  { id: "beyond", index: "05", label: "Beyond The Desk" },
  { id: "community", index: "06", label: "Community" },
  { id: "events", index: "07", label: "Events" },
  { id: "testimony", index: "08", label: "Testimony" },
  { id: "membership", index: "09", label: "Membership" },
  { id: "departure", index: "10", label: "Departure" },
] as const;

/**
 * Signature element. The Executive is an address with a directory board in
 * its lobby — this rail is that board, translated to the page: a persistent
 * index of where you are in the building, updating as you move through it.
 */
export function DirectoryRail() {
  const [active, setActive] = useState<string>(chapters[0].id);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((el) => observer.observe(el));

    const heroEl = document.getElementById("arrival");
    const onScroll = () => setVisible(window.scrollY > (heroEl?.offsetHeight ?? 800) * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed right-7 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-[7px] transition-opacity duration-700 3xl:right-14 xl:flex",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden="true"
    >
      {chapters.map((chapter) => {
        const isActive = chapter.id === active;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="group flex items-center gap-2.5 py-[3px]"
          >
            <span
              className={cn(
                "max-w-0 overflow-hidden whitespace-nowrap font-body text-[11px] tracking-[0.08em] text-[var(--color-ink-45)] opacity-0 transition-all duration-300 group-hover:max-w-[9rem] group-hover:opacity-100",
                isActive && "max-w-[9rem] text-[var(--color-ink)] opacity-100",
              )}
            >
              {chapter.label}
            </span>
            <span
              className={cn(
                "font-body text-[11px] tabular-nums transition-colors duration-300",
                isActive ? "text-[var(--color-brass)]" : "text-[var(--color-ink-45)]",
              )}
            >
              {chapter.index}
            </span>
            <span
              className={cn(
                "h-px transition-all duration-300",
                isActive
                  ? "w-5 bg-[var(--color-brass)]"
                  : "w-2.5 bg-[var(--color-ink-45)] group-hover:w-4",
              )}
            />
          </a>
        );
      })}
    </div>
  );
}
