import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function Community() {
  return (
    <section id="community" className="relative overflow-hidden bg-[var(--color-deep)] py-[var(--section-py)] text-white">
      <div className="absolute inset-0 opacity-70">
        <PlaceholderImage
          label="Lounge in soft evening light, two executives mid-conversation over coffee"
          tone="deep"
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-deep)] via-[var(--color-deep)]/70 to-transparent" />

      <div className="container-editorial relative z-10">
        <Reveal>
          <p className="eyebrow mb-8 !text-white/50">06 — Community</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display max-w-2xl text-[var(--text-display-xl)] font-normal leading-[1.05]">
            The right room changes the conversation.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-md text-[var(--text-body-lg)] leading-relaxed text-white/70">
            We don&apos;t engineer networking. We build the rooms, the pace and the hospitality
            that make the right introduction happen on its own.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
