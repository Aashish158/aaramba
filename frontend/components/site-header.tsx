"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useKeyPress, useLockBodyScroll } from "@lacspace/hooks";
import { useUI } from "@/lib/store";
import { NAV_LINKS, SERVICES } from "@/lib/courier";
import { ThemeToggle } from "./theme-toggle";
import { AnnouncementBar } from "./announcement-bar";
import { Logo } from "./logo";
import { CloseIcon, MenuIcon, ScooterIcon, UserIcon } from "./icons";

const ghostTone =
  "border-hairline text-fg/75 hover:text-fg hover:border-accent/60";

export function SiteHeader() {
  const open = useUI((s) => s.navOpen);
  const toggle = useUI((s) => s.toggleNav);
  const setOpen = useUI((s) => s.setNavOpen);

  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const escPressed = useKeyPress("Escape");

  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname, setOpen]);

  useEffect(() => {
    if (escPressed) {
      setOpen(false);
      setServicesOpen(false);
    }
  }, [escPressed, setOpen]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;

    return pathname === href;
  };

  return (
    <>
      <AnnouncementBar />

      <header
        className={
          "sticky top-0 z-40 border-b border-hairline bg-app/95 text-fg backdrop-blur-md transition-shadow duration-300 " +
          (scrolled
            ? "shadow-[0_10px_30px_-14px_rgb(33_24_20/0.14)]"
            : "")
        }
      >
        <nav
          aria-label="Main"
          className="wrap flex h-14 items-center justify-between gap-4"
        >
          <Logo onDark={false} compact />

          {/* ================= DESKTOP NAVIGATION ================= */}
          <ul className="hidden items-center gap-5 xl:flex 2xl:gap-6">
            {NAV_LINKS.map((link) => {
              /*
               * SERVICES DROPDOWN
               */
              if (link.label === "Services") {
                return (
                  <li
                    key="services"
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setServicesOpen((value) => !value)
                      }
                      className="nav-underline flex items-center gap-1 whitespace-nowrap py-1 text-[0.8rem] font-medium text-fg/80 transition-colors hover:text-fg"
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                    >
                      Services

                      <span
                        className={
                          "text-[10px] transition-transform duration-200 " +
                          (servicesOpen ? "rotate-180" : "")
                        }
                      >
                        ▼
                      </span>
                    </button>

                    {/* ================= DROPDOWN ================= */}
                    {servicesOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 pt-3">
                        <div className="overflow-hidden rounded-2xl border border-hairline bg-app shadow-[var(--shadow-lg)]">
                          <div className="grid grid-cols-[200px_1fr]">
                            {/* SIDE HEADER */}
                            <div className="border-r border-hairline bg-surface p-5">
                              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-[#D98B1A] dark:text-accent">
                                <ScooterIcon size={20} />
                              </div>

                              <h3 className="text-sm font-semibold text-fg">
                                Our Services
                              </h3>

                              <p className="mt-2 text-xs leading-5 text-muted">
                                Complete courier and logistics
                                solutions for your business.
                              </p>

                              <Link
                                href="/#services"
                                onClick={() =>
                                  setServicesOpen(false)
                                }
                                className="mt-4 inline-block text-xs font-semibold text-[#D98B1A] hover:underline dark:text-accent"
                              >
                                View all services →
                              </Link>
                            </div>

                            {/* SERVICE ITEMS */}
                            <div className="grid grid-cols-2 gap-1 p-3">
                              {SERVICES.map((service) => (
                                <Link
                                  key={service.id}
                                  href={`/#${service.id}`}
                                  onClick={() =>
                                    setServicesOpen(false)
                                  }
                                  className="group rounded-xl p-3 transition hover:bg-surface"
                                >
                                  <div className="flex gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-[#D98B1A] dark:text-accent">
                                      {getServiceIcon(
                                        service.id
                                      )}
                                    </div>

                                    <div>
                                      <h4 className="text-sm font-medium text-fg group-hover:text-[#D98B1A] dark:group-hover:text-accent">
                                        {service.title}
                                      </h4>

                                      <p className="mt-1 text-xs leading-5 text-muted">
                                        {service.desc}
                                      </p>
                                    </div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              const active = isActive(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={
                      "nav-underline whitespace-nowrap py-1 text-[0.8rem] font-medium transition-colors " +
                      (active
                        ? "font-semibold text-fg"
                        : "text-fg/75 hover:text-fg")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ================= RIGHT SIDE ================= */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/login"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-hairline px-3.5 py-1.5 text-[0.78rem] font-medium text-fg transition hover:border-accent hover:bg-accent/10 xl:inline-flex"
            >
              <UserIcon size={15} />
              Vendor Login
            </Link>

            <Link
              href="/contact"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#FBB601] to-[#E5972A] px-3.5 py-1.5 text-[0.78rem] font-semibold text-[#020304] shadow-[0_6px_16px_-6px_rgba(233,151,42,0.55)] transition hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
            >
              <ScooterIcon size={15} />
              Book a Pickup
            </Link>

            <ThemeToggle className={ghostTone + " !h-8 !w-8"} />

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={toggle}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-fg/80 transition hover:text-fg xl:hidden"
            >
              {open ? (
                <CloseIcon size={18} />
              ) : (
                <MenuIcon size={18} />
              )}
            </button>
          </div>
        </nav>

        {/* ================= MOBILE MENU ================= */}
        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-app shadow-2xl xl:hidden"
          >
            <ul className="wrap flex flex-col gap-1 py-3">
              {NAV_LINKS.map((link) => {
                /*
                 * MOBILE SERVICES DROPDOWN
                 */
                if (link.label === "Services") {
                  return (
                    <li key="services">
                      <button
                        type="button"
                        onClick={() =>
                          setServicesOpen(
                            (value) => !value
                          )
                        }
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-[0.95rem] font-medium text-fg/85 transition hover:bg-surface hover:text-fg"
                        aria-expanded={servicesOpen}
                      >
                        <span>Services</span>

                        <span
                          className={
                            "text-xs transition-transform " +
                            (servicesOpen
                              ? "rotate-180"
                              : "")
                          }
                        >
                          ▼
                        </span>
                      </button>

                      {servicesOpen && (
                        <div className="mt-1 rounded-xl border border-hairline bg-surface p-2">
                          {SERVICES.map((service) => (
                            <Link
                              key={service.id}
                              href={`/#${service.id}`}
                              onClick={() => {
                                setOpen(false);
                                setServicesOpen(false);
                              }}
                              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-fg/80 transition hover:bg-panel hover:text-fg"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-sm">
                                {getServiceIcon(
                                  service.id
                                )}
                              </span>

                              <span>
                                {service.title}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                }

                const active = isActive(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={
                        active ? "page" : undefined
                      }
                      className={
                        "block rounded-xl px-3 py-3 text-[0.95rem] font-medium transition " +
                        (active
                          ? "bg-accent/15 font-semibold text-fg"
                          : "text-fg/85 hover:bg-surface hover:text-fg")
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}

              <li className="mt-2 grid gap-2 border-t border-hairline pt-4 sm:grid-cols-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline px-4 py-3 text-sm font-medium text-fg"
                >
                  <UserIcon size={16} />
                  Vendor Login
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FBB601] to-[#E5972A] px-4 py-3 text-sm font-semibold text-[#020304]"
                >
                  <ScooterIcon size={17} />
                  Book a Pickup
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
}

/* =========================================================
   SERVICE ICONS
   ========================================================= */

function getServiceIcon(id: string) {
  switch (id) {
    case "domestic":
      return "";

    case "ecommerce":
    case "ecommerce-logistics":
      return "";

    case "pickup":
      return "";

    case "cod":
      return "";

    case "same-day-cod":
    case "same-day-cod-settlement":
      return "";

    case "exchange-return":
      return "↩";

    case "tracking":
    case "shipment-tracking":
      return "";

    case "international":
      return "";

    default:
      return "";
  }
}
