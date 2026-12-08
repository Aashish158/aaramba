"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { FAQS } from "@/lib/courier";
import { ArrowRightIcon, PlusIcon } from "./icons";

/** Two-column accordion — one item open at a time, keyboard + screen-reader friendly. */
export function FAQSection() {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  const half = Math.ceil(FAQS.length / 2);
  const columns = [FAQS.slice(0, half).map((f, i) => ({ ...f, i })), FAQS.slice(half).map((f, i) => ({ ...f, i: i + half }))];

  return (
    <section aria-labelledby="faq-title" className="wrap py-12">
      <div className="text-center">
        <p className="inline-block rounded-full bg-[#FBB601]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#B87400] dark:text-accent">Frequently Asked Questions</p>
        <h2 id="faq-title" className="mt-3 text-2xl font-extrabold tracking-tight sm:text-[2rem]">Have Questions? We&rsquo;ve Got Answers.</h2>
      </div>

      <div className="mt-8 grid items-start gap-x-6 gap-y-3 md:grid-cols-2">
        {columns.map((col, c) => (
          <div key={c} className="space-y-3">
            {col.map(({ q, a, i }) => {
              const isOpen = open === i;
              const btnId = `${base}-q${i}`;
              const panelId = `${base}-a${i}`;
              return (
                <div
                  key={q}
                  className={
                    "rounded-2xl border bg-app shadow-[0_8px_24px_-14px_rgba(33,24,20,0.1)] transition-colors " +
                    (isOpen ? "border-[#E99F35]/60" : "border-hairline")
                  }
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[0.88rem] font-bold"
                    >
                      {q}
                      <span
                        className={
                          "grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors " +
                          (isOpen ? "bg-[#E99F35] text-white dark:bg-accent dark:text-[#020304]" : "bg-surface text-fg")
                        }
                      >
                        <PlusIcon size={15} className={"transition-transform duration-300 " + (isOpen ? "rotate-45" : "")} />
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={btnId} className={"grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none " + (isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-[0.84rem] leading-relaxed text-muted">{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-7 text-center">
        <Link href="/faq" className="group inline-flex items-center gap-2 rounded-full border-2 border-[#E99F35]/60 px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-[#B87400] transition hover:border-[#E99F35] hover:bg-[#E99F35] hover:text-white dark:border-accent/60 dark:text-accent dark:hover:bg-accent dark:hover:text-[#020304]">
          View all FAQs <ArrowRightIcon size={13} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
