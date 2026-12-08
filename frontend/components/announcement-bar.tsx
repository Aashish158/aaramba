"use client";

import { Fragment } from "react";
import { useAnnouncement } from "@/lib/store";
import { useIsMounted } from "@lacspace/hooks";
import { contact, SOCIALS } from "@/lib/courier";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, SocialIcon } from "./icons";

/**
 * The yellow top information bar (address · hours · phones · email · socials).
 * Reuses the existing announcement store + hook so the dismiss behaviour and
 * hydration-safe mounting are unchanged. Secondary items (hours, email)
 * collapse on smaller screens instead of overflowing; address + phone always remain.
 */
export function AnnouncementBar() {
  const dismissed = useAnnouncement((s) => s.dismissed);
  const dismiss = useAnnouncement((s) => s.dismiss);
  const mounted = useIsMounted();

  // Persisted state is client-only — wait for mount to avoid a hydration flash.
  if (!mounted() || dismissed) return null;

  return (
    <div className="announcement-bar">
      <div className="wrap relative flex min-h-8 items-center justify-between gap-4 pr-10 text-[0.7rem] font-medium sm:text-[0.72rem]">
        <ul className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-0.5 py-1 lg:gap-x-6">
          <li className="announcement-item">
            <PinIcon size={14} />
            <span>{contact.address}</span>
          </li>

          <li className="announcement-item hidden xl:inline-flex">
            <ClockIcon size={14} />
            <span>{contact.hours}</span>
          </li>

          <li className="announcement-item">
            <PhoneIcon size={14} />
            <span>
              {contact.phones.map((phone, i) => (
                <Fragment key={phone}>
                  {i > 0 && " / "}
                  <a href={`tel:+977${phone}`} className="announcement-link">
                    {phone}
                  </a>
                </Fragment>
              ))}
            </span>
          </li>

          <li className="hidden md:block">
            <a href={`mailto:${contact.email}`} className="announcement-item announcement-link">
              <MailIcon size={14} />
              <span>{contact.email}</span>
            </a>
          </li>
        </ul>

        <ul className="hidden items-center gap-3 sm:flex" aria-label="Social media">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="announcement-link inline-flex"
              >
                <SocialIcon name={s.icon} size={15} />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={dismiss}
          className="announcement-close"
        >
          ×
        </button>
      </div>
    </div>
  );
}