import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function Hero() {
  return (
    <section id="arrival" className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-[var(--color-deep)] text-white">
      <div className="absolute inset-0">
        <PlaceholderImage
          label="Lobby at dusk, a figure crossing toward the lift, warm interior light against blue exterior glass"
          tone="deep"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep)] via-[var(--color-deep)]/25 to-[var(--color-deep)]/55" />
      </div>

      <div className="container-editorial relative z-10 flex w-full flex-col gap-10 pb-16 pt-40 sm:pb-20 md:pb-24">
        <p className="eyebrow !text-white/55">New Cairo, Egypt</p>

        <h1 className="font-display max-w-4xl text-[var(--text-hero)] font-normal leading-[0.98] tracking-[-0.01em]">
          A place where
          <br />
          business happens.
        </h1>

        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm tracking-wide text-white/70">
            {["Work", "Meet", "Connect", "Belong"].map((word, i, arr) => (
              <li key={word} className="flex items-center gap-4">
                {word}
                {i < arr.length - 1 && <span className="h-1 w-1 rounded-full bg-white/40" />}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-8">
            <Button href="#philosophy" variant="primary" className="bg-[var(--color-ivory)] text-[var(--color-ink)] hover:bg-white">
              Discover The Executive
            </Button>
            <Button href="/book" variant="ghost-light">
              Book Your Spot
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="h-10 w-px bg-white/30" />
      </div>
    </section>
  );
}
