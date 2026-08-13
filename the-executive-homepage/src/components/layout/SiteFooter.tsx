import Link from "next/link";
import { footerNav, primaryNav } from "@/data/navigation";
import { contactDetails } from "@/data/contact";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--color-deep)] px-[var(--gutter)] pb-8 pt-20 text-white sm:pt-24">
      <div className="container-editorial !px-0">
        <div className="grid grid-cols-2 gap-10 border-b border-white/12 pb-16 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <span className="font-display text-xl tracking-[0.06em]">THE EXECUTIVE</span>
            <p className="mt-5 max-w-[22ch] text-sm leading-relaxed text-white/55">
              A place where business happens. New Cairo, Egypt.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 !text-white/40">Spaces</p>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              {footerNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow mb-5 !text-white/40">The Executive</p>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <p className="eyebrow mb-5 !text-white/40">Visit</p>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              <li>{contactDetails.area}, {contactDetails.city}</li>
              <li className="text-white/40">{contactDetails.address}</li>
              <li className="text-white/40">{contactDetails.phone}</li>
              <li className="text-white/40">{contactDetails.email}</li>
              <li>{contactDetails.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {year} The Executive. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white/70">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white/70">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
