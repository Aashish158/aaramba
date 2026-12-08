import Link from "next/link";
import { NEWS } from "@/lib/courier";
import { NewsCard } from "./news-card";
import { ArrowRightIcon } from "./icons";

export function NewsSection() {
  return (
    <section id="news" aria-labelledby="news-title" className="wrap scroll-mt-24 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="news-title" className="inline-block rounded-full bg-[#FBB601]/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#B87400] dark:text-accent">Latest News &amp; Insights</h2>
        <Link href="/updates" className="group inline-flex items-center gap-2 rounded-full border border-[#E99F35]/50 px-4 py-2 text-xs font-bold text-[#B87400] transition hover:border-[#E99F35] hover:bg-[#E99F35] hover:text-white dark:border-accent/60 dark:text-accent dark:hover:bg-accent dark:hover:text-[#020304]">
          View All News <ArrowRightIcon size={13} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {NEWS.map((n) => <li key={n.slug}><NewsCard item={n} /></li>)}
      </ul>
    </section>
  );
}
