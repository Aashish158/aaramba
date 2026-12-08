import { Counter } from "@lacspace/ui";
import { STATS } from "@/lib/courier";
import { BuildingIcon, CubeIcon, HandshakeIcon, PeopleIcon, PinIcon } from "./icons";

const ICONS = { cube: CubeIcon, people: PeopleIcon, pin: PinIcon, building: BuildingIcon, handshake: HandshakeIcon } as const;

export function StatsSection() {
  return (
    <section aria-label="Aarambha Courier in numbers" className="wrap py-6">
      <ul className="relative flex flex-wrap justify-center overflow-hidden rounded-3xl bg-gradient-to-r from-[#E5972A] via-[#F3A833] to-[#FBB601] px-3 py-6 text-[#020304] shadow-[0_20px_48px_-16px_rgba(233,159,53,0.45)] sm:px-5 lg:flex-nowrap lg:py-5">
        {STATS.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.label[0]} className="flex basis-1/2 items-center justify-center gap-3.5 px-3 py-3 md:basis-1/3 lg:basis-0 lg:flex-1 lg:border-l lg:border-black/15 lg:py-1.5 lg:first:border-l-0">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/30 text-[#020304]">
                <Icon size={28} />
              </span>
              <div className="leading-tight">
                <div className="text-xl font-extrabold tabular-nums sm:text-[1.45rem]">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-0.5 text-[0.72rem] font-semibold opacity-80">{s.label[0]}<br />{s.label[1]}</div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
