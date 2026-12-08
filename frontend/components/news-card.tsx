import Link from "next/link";
import type { NewsItem } from "@/lib/courier";
import { NewsArt } from "./news-art";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-hairline bg-app shadow-[0_14px_34px_-18px_rgba(33,24,20,0.12)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E99F35]/45 hover:shadow-[0_24px_48px_-16px_rgba(233,159,53,0.22)]">
      <div className="relative aspect-[400/190] overflow-hidden">
        <NewsArt kind={item.art} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute bottom-2.5 left-3 rounded-full bg-gradient-to-r from-[#FBB601] to-[#E5972A] px-2.5 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-wide text-[#020304] shadow-sm">{item.category}</span>
      </div>
      <div className="p-5">
        <h3 className="text-[0.95rem] font-extrabold leading-snug">
          {/* The whole card is the link target. */}
          <Link href="/updates" className="after:absolute after:inset-0 after:content-['']">{item.title}</Link>
        </h3>
        <p className="mt-2.5 text-xs text-muted">
          <time dateTime={item.date}>{fmt.format(new Date(item.date))}</time> · {item.minutes} min read
        </p>
      </div>
    </article>
  );
}
