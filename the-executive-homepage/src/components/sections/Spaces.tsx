import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { spaces } from "@/data/spaces";

export function Spaces() {
  const [featured, ...rest] = spaces;

  return (
    <section id="spaces" className="relative bg-[var(--color-ivory)] py-[var(--section-py)]">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow mb-6">04 — Spaces</p>
        </Reveal>

        <Reveal delay={0.05} className="mb-14 sm:mb-20">
          <Link href={featured.href} className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
              <PlaceholderImage label={featured.placeholder} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col justify-end gap-5 lg:col-span-5">
              <span className="font-body text-xs tabular-nums text-[var(--color-brass)]">01</span>
              <h3 className="font-display text-[var(--text-display-md)] font-normal leading-[1.05]">
                {featured.name}
              </h3>
              <p className="max-w-md text-[var(--text-body-lg)] leading-relaxed text-[var(--color-ink-70)]">
                {featured.description}
              </p>
              <span className="inline-flex w-fit items-center gap-2 border-b border-[var(--color-ink)] pb-1 text-sm font-medium">
                View Private Offices
                <ArrowIcon />
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="border-t border-[var(--color-line)]">
          {rest.map((space, i) => (
            <Reveal key={space.slug} delay={0.05 * i}>
              <Link
                href={space.href}
                className="group grid grid-cols-1 items-center gap-4 border-b border-[var(--color-line)] py-7 sm:grid-cols-12 sm:gap-6 sm:py-8"
              >
                <span className="font-body text-xs tabular-nums text-[var(--color-brass)] sm:col-span-1">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-normal leading-tight sm:col-span-4 sm:text-3xl">
                  {space.name}
                </h3>
                <p className="text-[var(--color-ink-70)] sm:col-span-5">{space.description}</p>
                <div className="flex items-center justify-between gap-4 sm:col-span-2 sm:justify-end">
                  <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden sm:block">
                    <PlaceholderImage label={space.placeholder} className="h-full w-full" />
                  </div>
                  <span className="text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
