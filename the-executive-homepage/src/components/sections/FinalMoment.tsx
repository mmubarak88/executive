import { Reveal } from "@/components/motion/Reveal";

export function FinalMoment() {
  return (
    <section
      id="departure"
      className="relative flex min-h-[70vh] flex-col items-center justify-center bg-[var(--color-deep)] px-[var(--gutter)] py-28 text-center text-white sm:min-h-[80vh]"
    >
      <Reveal>
        <p className="font-display text-[var(--text-display-lg)] font-normal italic leading-[1.15] text-[var(--color-deep-ivory)]">
          Some places give you a desk.
          <br />
          Others change what happens around it.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-16 flex flex-col items-center gap-3">
          <span className="font-display text-2xl tracking-[0.08em] text-white sm:text-3xl">
            THE EXECUTIVE
          </span>
          <span className="eyebrow !text-white/45">New Cairo</span>
        </div>
      </Reveal>
    </section>
  );
}
