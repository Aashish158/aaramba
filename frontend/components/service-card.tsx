import Link from "next/link";
import type { Service } from "@/lib/courier";
import { ServiceGlyph, ArrowRightIcon } from "./icons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col items-center rounded-3xl border border-hairline bg-app px-5 pb-6 pt-7 text-center shadow-[0_14px_34px_-18px_rgba(33,24,20,0.14)] transition duration-300 hover:-translate-y-1.5 hover:border-[#E99F35]/50 hover:shadow-[0_24px_48px_-16px_rgba(233,159,53,0.25)]">
      <span className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-2xl bg-gradient-to-br from-[#FFD15C] via-[#FBB601] to-[#E5972A] text-[#020304] shadow-[0_12px_24px_-10px_rgba(233,151,42,0.6)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <ServiceGlyph name={service.icon} size={32} />
      </span>
      <h3 className="mt-5 text-[0.98rem] font-extrabold tracking-tight">{service.title}</h3>
      <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted">{service.desc}</p>
      <Link
        href="/#services"
        aria-label={`Learn more about ${service.title}`}
        className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#E99F35]/35 px-3.5 py-1.5 text-[0.76rem] font-bold text-[#B87400] transition group-hover:border-[#E99F35] group-hover:bg-[#E99F35] group-hover:text-white dark:text-accent dark:group-hover:text-[#020304]"
      >
        Learn More <ArrowRightIcon size={13} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
