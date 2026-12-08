import { Reveal } from "@lacspace/ui";
import { SERVICES } from "@/lib/courier";
import { ServiceCard } from "./service-card";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="wrap scroll-mt-24 pb-12 pt-16 sm:pt-20">
      <div className="text-center">
        <p className="inline-block rounded-full bg-[#FBB601]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#B87400] dark:text-accent">Our Services</p>
        <h2 id="services-title" className="mt-3 text-2xl font-extrabold tracking-tight sm:text-[2rem]">Reliable Solutions for Every Delivery Need</h2>
      </div>
      <ul className="mt-10 flex flex-wrap justify-center gap-5">
        {SERVICES.map((s, i) => (
          <li key={s.id} className="w-full min-[520px]:w-[calc(50%-0.65rem)] md:w-[calc(33.333%-0.85rem)] lg:w-[calc(20%-1rem)]">
            <Reveal delay={i * 0.06} className="h-full"><ServiceCard service={s} /></Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
