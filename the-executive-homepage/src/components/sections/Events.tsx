import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { eventTypes } from "@/data/events";

export function Events() {
  return (
    <section id="events" className="relative bg-[var(--color-ivory-deep)] py-[var(--section-py)]">
      <div className="container-editorial">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow mb-6">07 — Events</p>
            <h2 className="font-display max-w-xl text-[var(--text-display-lg)] font-normal leading-[1.05]">
              Gatherings built for the reason people came.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/events" variant="ghost" className="shrink-0">
              Explore Events
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {eventTypes.map((event, i) => (
            <Reveal
              key={event.label}
              delay={0.06 * i}
              className={i === 0 ? "sm:row-span-2" : undefined}
            >
              <div
                className={`group relative overflow-hidden ${
                  i === 0 ? "aspect-[4/5] sm:h-full" : "aspect-[4/3]"
                }`}
              >
                <PlaceholderImage
                  label={event.placeholder}
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 sm:p-6">
                  <h3 className="font-display text-xl text-white sm:text-2xl">{event.label}</h3>
                  <p className="max-w-xs text-sm text-white/75">{event.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
