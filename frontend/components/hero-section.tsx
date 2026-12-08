import Link from "next/link";
import { CourierScene } from "./courier-scene";
import { ArrowRightIcon, ScooterIcon } from "./icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-app pb-24 pt-10 sm:pb-28 lg:min-h-[600px] lg:pb-32 lg:pt-14">
      {/* Right-side organic wavy golden-amber backdrop matching the 3D delivery template */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] lg:block"
      >
        <svg
          viewBox="0 0 900 720"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="hero-wave-amber" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F4B049" />
              <stop offset="55%" stopColor="#E99F35" />
              <stop offset="100%" stopColor="#DF9026" />
            </linearGradient>
            <radialGradient id="hero-wave-glow" cx="62%" cy="56%" r="48%">
              <stop offset="0%" stopColor="#FFD27A" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E99F35" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M360,0 C295,68 185,115 168,208 C154,288 212,340 165,424 C126,494 12,510 4,588 C-4,660 88,700 185,720 L900,720 L900,0 Z"
            fill="url(#hero-wave-amber)"
          />
          <path
            d="M360,0 C295,68 185,115 168,208 C154,288 212,340 165,424 C126,494 12,510 4,588 C-4,660 88,700 185,720 L900,720 L900,0 Z"
            fill="url(#hero-wave-glow)"
          />
        </svg>
      </div>

      {/* Mobile / tablet curved warm amber backdrop behind the illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] rounded-t-[3.5rem] bg-gradient-to-br from-[#F4B049] via-[#E99F35] to-[#DF9026] lg:hidden"
      />

      <div className="wrap relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,29rem)_1fr] lg:gap-4">
        {/* Left column — Crisp typography matching the template layout & existing content */}
        <div className="relative z-10 max-w-md py-2 lg:py-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E99F35]/30 bg-[#FBB601]/15 px-3.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#B87400] dark:text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E99F35]" aria-hidden="true" />
            Fast. Secure. Reliable.
          </p>

          <h1 className="mt-5 text-[clamp(2.85rem,6.4vw,4.5rem)] leading-[1.03] tracking-tight">
            <span className="block font-extrabold text-[#EC9E2B] dark:text-accent">
              We deliver
            </span>
            <span className="block font-medium text-[#52565C] dark:text-white/90">
              Trust
            </span>
          </h1>

          <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-muted">
            Aarambha Courier delivers your parcels safely and on time across Nepal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#E99F35] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#D98B1A] transition duration-300 hover:bg-[#E99F35] hover:text-white hover:shadow-[0_10px_24px_-8px_rgba(233,159,53,0.6)] dark:border-accent dark:text-accent dark:hover:bg-accent dark:hover:text-[#020304]"
            >
              <ScooterIcon size={19} />
              Book a Pickup
              <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Template signature 4-dot visual rhythm */}
          <div className="mt-9 flex items-center gap-2.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E99F35]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E99F35]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E99F35]/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E99F35]/20" />
          </div>
        </div>

        {/* Right column — GSAP-animated 3D Bus & Storefront Illustration */}
        <div className="relative mx-auto w-full max-w-[680px] lg:-mr-6 lg:max-w-none">
          <CourierScene className="h-auto w-full select-none drop-shadow-[0_18px_36px_rgba(122,68,0,0.12)]" />
        </div>
      </div>
    </section>
  );
}
