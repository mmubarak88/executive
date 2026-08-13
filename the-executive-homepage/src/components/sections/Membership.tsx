import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

const pathways = [
  { label: "Request membership", href: "/membership" },
  { label: "Book a workspace", href: "/book" },
  { label: "Book a meeting room", href: "/book" },
  { label: "Host an event", href: "/events" },
  { label: "Arrange a tour", href: "/contact" },
];

export function Membership() {
  return (
    <section id="membership" className="relative bg-[var(--color-ivory)] py-[var(--section-py)]">
      <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6">09 — Membership</p>
            <h2 className="font-display text-[var(--text-display-lg)] font-normal leading-[1.05]">
              Your place at
              <br />
              The Executive.
            </h2>
            <p className="mt-8 max-w-sm text-[var(--color-ink-70)]">
              Access is considered rather than automatic. Tell us what brings you here and we will
              take it from there.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-[var(--color-line)]">
            {pathways.map((pathway, i) => (
              <Reveal key={pathway.label} delay={0.05 * i}>
                <li>
                  <Link
                    href={pathway.href}
                    className="group flex items-center justify-between border-b border-[var(--color-line)] py-6 sm:py-7"
                  >
                    <span className="font-display text-2xl font-normal transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                      {pathway.label}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-line-strong)] text-[var(--color-ink)] transition-colors duration-300 group-hover:border-[var(--color-ink)] group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-ivory)]">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
