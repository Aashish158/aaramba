"use client";

import { useId, useState } from "react";
import { v } from "@lacspace/validate";
import { PackageSearchIcon, SendIcon } from "./icons";

// Validated with @lacspace/validate — same schema layer the forms use.
const trackingSchema = v
  .string()
  .trim()
  .min(6, "Tracking numbers have at least 6 characters")
  .regex(/^[A-Za-z0-9-]+$/, "Use letters, numbers and dashes only");

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "ok"; value: string };

export function ShipmentTracker() {
  const inputId = useId();
  const msgId = useId();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = trackingSchema.safeParse(value);
    if (!r.success) {
      setStatus({ kind: "error", message: "Enter a valid tracking number — " + (r.error.issues?.[0]?.message ?? "check the format") + "." });
      return;
    }
    setStatus({ kind: "ok", value: String(r.data).toUpperCase() });
  }

  return (
    <section id="track" aria-labelledby="track-title" className="wrap relative z-20 -mt-14 scroll-mt-24 sm:-mt-16">
      <div className="rounded-3xl border border-[#E99F35]/20 bg-app p-5 shadow-[0_24px_60px_-15px_rgba(233,159,53,0.18)] sm:p-7 lg:px-9 lg:py-7">
        <form onSubmit={onSubmit} noValidate className="grid items-center gap-5 lg:grid-cols-[minmax(0,26rem)_1fr_auto] lg:gap-8">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#FBB601] to-[#E5972A] text-[#020304] shadow-[0_10px_22px_-8px_rgba(233,151,42,0.55)]">
              <PackageSearchIcon size={28} />
            </span>
            <div>
              <h2 id="track-title" className="text-lg font-extrabold tracking-tight sm:text-[1.18rem]">Track your shipment</h2>
              <p className="mt-1 text-sm leading-snug text-muted">Enter your tracking number to get real-time updates on your parcel.</p>
            </div>
          </div>

          <div>
            <label htmlFor={inputId} className="sr-only">Tracking number</label>
            <input
              id={inputId}
              name="tracking"
              type="text"
              inputMode="text"
              autoComplete="off"
              placeholder="Enter Tracking Number"
              value={value}
              onChange={(e) => { setValue(e.target.value); if (status.kind !== "idle") setStatus({ kind: "idle" }); }}
              aria-invalid={status.kind === "error"}
              aria-describedby={msgId}
              className="h-12 w-full rounded-full border border-hairline bg-surface px-5 text-sm outline-none transition placeholder:text-faint focus:border-[#E99F35] focus:bg-app aria-[invalid=true]:border-red-500"
            />
          </div>

          <button type="submit" className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FBB601] to-[#E5972A] px-8 text-sm font-bold text-[#020304] shadow-[0_10px_24px_-8px_rgba(233,151,42,0.55)] transition hover:-translate-y-0.5 hover:brightness-105 lg:min-w-48">
            <SendIcon size={17} /> Track now
          </button>
        </form>

        {/* Live region: announces validation errors / lookup result to assistive tech. */}
        <p id={msgId} role="status" aria-live="polite" className={"mt-3 text-sm " + (status.kind === "idle" ? "sr-only" : status.kind === "error" ? "text-red-500" : "text-muted")}>
          {status.kind === "error" ? status.message : null}
          {status.kind === "ok" ? <>Tracking number <strong className="text-fg">{status.value}</strong> looks valid. Live tracking is not connected to the courier system yet — please check back soon or call us.</> : null}
        </p>
      </div>
    </section>
  );
}
