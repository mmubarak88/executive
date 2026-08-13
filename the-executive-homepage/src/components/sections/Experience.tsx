import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const moments = [
  { time: "8:00", label: "Morning coffee", placeholder: "Coffee poured at the lounge counter" },
  { time: "9:30", label: "Focused work", placeholder: "Quiet floor, one person at a desk by the window" },
  { time: "11:00", label: "Private meeting", placeholder: "Two people at a small meeting table" },
  { time: "13:00", label: "Business lunch", placeholder: "Lunch table set for three, mid-conversation" },
  { time: "15:00", label: "Presentation", placeholder: "Presenter at the front of a boardroom" },
  { time: "17:30", label: "Networking", placeholder: "Small group standing, informal conversation" },
  { time: "19:00", label: "Evening event", placeholder: "Reception in progress, warm evening light" },
];

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-[var(--color-ivory-deep)] py-[var(--section-py)]">
      <div className="container-editorial mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="eyebrow mb-6">03 — Experience</p>
          <h2 className="font-display max-w-2xl text-[var(--text-display-lg)] font-normal leading-[1.05]">
            From the first coffee to the final conversation.
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="flex gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden">
          {moments.map((moment, i) => (
            <div
              key={moment.label}
              className="flex w-[62vw] shrink-0 flex-col gap-4 sm:w-[30vw] lg:w-[17vw]"
              style={{ marginTop: i % 2 === 1 ? "1.75rem" : 0 }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <PlaceholderImage label={moment.placeholder} className="h-full w-full" />
              </div>
              <div className="flex items-baseline justify-between border-t border-[var(--color-line)] pt-3">
                <span className="font-display text-base italic text-[var(--color-stone)]">{moment.label}</span>
                <span className="text-xs tabular-nums text-[var(--color-ink-45)]">{moment.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
