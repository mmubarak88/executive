import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/data/testimonials";

export function SocialProof() {
  const testimonial = testimonials[0];

  return (
    <section id="testimony" className="relative bg-[var(--color-ivory)] py-[var(--section-py)]">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow mb-10 sm:mb-14">08 — Testimony</p>
        </Reveal>

        <div className="mx-auto max-w-3xl">
          <Reveal delay={0.06}>
            <span className="mb-8 block h-px w-14 bg-[var(--color-brass)]" />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="font-display text-[var(--text-display-md)] font-normal italic leading-[1.25] text-[var(--color-ink)]">
              {testimonial.quote.replace(/^\[.*?\]\s*/, "")}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-col gap-0.5">
              <span className="text-sm font-semibold tracking-wide">{testimonial.name}</span>
              <span className="text-sm text-[var(--color-ink-70)]">{testimonial.role}</span>
              {testimonial.isPlaceholder && (
                <span className="mt-3 text-xs text-[var(--color-ink-45)]">
                  Placeholder quote — pending the Chairman&apos;s confirmed wording.
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
