"use client";

import { useActionState, useId } from "react";
import { honeypotProps, timestampValue } from "@lacspace/form";
import { submitNewsletter, type SubscribeState } from "@/app/actions";

/** Compact footer signup — reuses the existing @lacspace/form + server action. */
export function FooterNewsletter() {
  const id = useId();
  const [state, action, pending] = useActionState<SubscribeState, FormData>(submitNewsletter, null);
  const err = state && !state.ok ? (state.errors.email ?? state.errors._form) : undefined;

  if (state?.ok) {
    return <p role="status" className="rounded-md bg-white/10 p-3 text-sm text-white">Thanks — you&rsquo;re subscribed!</p>;
  }
  return (
    <form action={action} noValidate className="space-y-2">
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} name="email" type="email" autoComplete="email" placeholder="Enter your email" aria-invalid={Boolean(err)} className="h-10 w-full rounded-md border border-white/15 bg-white px-3 text-sm text-[#111827] outline-none placeholder:text-[#6B7280]" />
      <input {...honeypotProps("website")} />
      <input type="hidden" name="_ts" defaultValue={timestampValue()} />
      <button disabled={pending} className="h-10 w-full rounded-md bg-accent text-sm font-extrabold text-[#020304] transition hover:brightness-105 disabled:opacity-60">
        {pending ? "Subscribing…" : "Subscribe"}
      </button>
      {err ? <p role="alert" className="text-xs text-red-300">{err}</p> : null}
    </form>
  );
}
