import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { services } from "@/data/services";

export function BeyondTheDesk() {
  return (
    <section id="beyond" className="relative bg-[var(--color-ivory)] py-[var(--section-py)]">
      <div className="container-editorial grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow mb-6">05 — Beyond The Desk</p>
            <h2 className="font-display text-[var(--text-display-lg)] font-normal leading-[1.05]">
              Your office is only the beginning.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mt-10 hidden aspect-[4/5] w-full max-w-sm overflow-hidden lg:block">
              <PlaceholderImage label="Concierge desk, reception assisting a guest" className="h-full w-full" />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-[var(--color-line)]">
            {services.map((service, i) => (
              <Reveal key={service.name} delay={0.04 * i}>
                <li className="group border-b border-[var(--color-line)] py-6 sm:py-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <h3 className="font-display text-2xl font-normal transition-colors duration-300 group-hover:text-[var(--color-stone)] sm:text-[1.85rem]">
                      {service.name}
                    </h3>
                    <p className="max-w-sm text-sm text-[var(--color-ink-70)] sm:text-right">
                      {service.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
