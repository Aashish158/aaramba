import Link from "next/link";
import { Reveal } from "@lacspace/ui";
import { DashboardMockup } from "./dashboard-mockup";
import { LoginIcon, UserPlusIcon } from "./icons";

export function VendorPortalSection() {
  return (
    <section aria-labelledby="vendor-title" className="wrap py-8">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white shadow-[0_28px_64px_-20px_rgba(8,13,18,0.45)] sm:px-10 lg:px-12 lg:py-14">
        <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FBB601]/15 blur-3xl"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="inline-block rounded-full bg-[#FBB601]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-accent">Vendor Portal &amp; Logistics Management</p>
            <h2 id="vendor-title" className="mt-4 text-[1.9rem] font-extrabold leading-tight sm:text-4xl">
              Manage Your Shipments<br className="hidden sm:block" /> in One Dashboard
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
              Register as a vendor and manage shipments, COD tracking, reports and more with our advanced logistics system.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBB601] to-[#E5972A] px-6 py-3 text-sm font-bold text-[#020304] shadow-[0_10px_24px_-8px_rgba(251,182,1,0.5)] transition hover:-translate-y-0.5 hover:brightness-105">
                <UserPlusIcon size={17} /> Register as Vendor
              </Link>
              <Link href="/login" className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <LoginIcon size={17} /> Vendor Login
              </Link>
            </div>
          </div>
          <Reveal className="mx-auto w-full max-w-[640px]">
            <DashboardMockup className="h-auto w-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
