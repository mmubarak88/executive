import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function TheIdea() {
  return (
    <section id="philosophy" className="relative bg-[var(--color-ivory)] py-[var(--section-py)]">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow mb-10 sm:mb-14">02 — Philosophy</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <h2 className="font-display text-[var(--text-display-xl)] font-normal leading-[1.05] tracking-[-0.01em]">
              Not another place to work.
              <br />
              <em className="font-normal italic text-[var(--color-stone)]">A better place to do business.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-between gap-10 lg:col-span-4">
            <p className="max-w-sm text-[var(--text-body-lg)] leading-relaxed text-[var(--color-ink-70)]">
              The Executive combines workspace, hospitality, meetings, events and business
              connections within one premium environment, built around the people who use it
              rather than the desks they sit at.
            </p>
            <div className="relative h-40 w-full max-w-sm overflow-hidden sm:h-48">
              <PlaceholderImage label="Detail — stone and timber reception counter" className="h-full w-full" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
