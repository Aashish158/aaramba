import Link from "next/link";
import { COVERAGE_FEATURES } from "@/lib/courier";
import { NepalMap } from "./nepal-map";
import { ArrowRightIcon, CheckIcon } from "./icons";

export function CoverageSection() {
  return (
    <section id="coverage" aria-labelledby="coverage-title" className="wrap scroll-mt-24 py-12">
      <div className="grid items-center gap-8 rounded-3xl border border-hairline bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,17rem)_1fr_minmax(0,16rem)] lg:gap-10 lg:p-10">
        <div>
          <p className="inline-block rounded-full bg-[#FBB601]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#B87400] dark:text-accent">Nationwide Coverage</p>
          <h2 id="coverage-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
            Delivering Across<br className="hidden lg:block" /> Every Corner of Nepal
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            With a strong network of branches and delivery partners, we ensure your parcels reach safely anywhere you need.
          </p>
          <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#E99F35] px-5 py-2.5 text-sm font-bold text-[#B87400] transition hover:bg-[#E99F35] hover:text-white dark:border-accent dark:text-accent dark:hover:bg-accent dark:hover:text-[#020304]">
            View Our Branches <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <NepalMap className="h-auto w-full" />

        <ul className="space-y-3.5 lg:border-l lg:border-hairline lg:pl-8">
          {COVERAGE_FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-3 text-sm font-medium">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FBB601] to-[#E5972A] text-[#020304] shadow-[0_4px_10px_-3px_rgba(233,151,42,0.5)]"><CheckIcon size={13} strokeWidth={3} /></span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
