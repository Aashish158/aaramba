import Link from "next/link";
import { contact, FOOTER_SERVICES, NAV_LINKS, SOCIALS } from "@/lib/courier";
import { FooterNewsletter } from "./footer-newsletter";
import { Logo } from "./logo";
import { GlobeIcon, MailIcon, PhoneIcon, PinIcon, SocialIcon } from "./icons";

const heading = "text-xs font-extrabold uppercase tracking-[0.14em] text-accent";
const linkCls = "text-[0.82rem] text-white/75 transition hover:text-accent";

export function SiteFooter() {
  return (
    <footer className="mt-12 bg-ink text-white">
      <div className="wrap grid gap-10 pb-8 pt-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.3fr_1.1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[16rem] text-[0.8rem] leading-relaxed text-white/70">
            Delivering with Speed, Precision &amp; Care. Your trusted delivery partner in Nepal and around the world.
          </p>
          <ul className="mt-5 flex gap-2.5" aria-label="Social media">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-white/80 transition hover:border-accent hover:text-accent">
                  <SocialIcon name={s.icon} size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick Links</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Our services">
          <h2 className={heading}>Our Services</h2>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_SERVICES.map((s) => <li key={s}><Link href="/#services" className={linkCls}>{s}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact Us</h2>
          <ul className="mt-4 space-y-3 text-[0.82rem] text-white/75">
            <li className="flex gap-2.5"><PinIcon size={16} className="mt-0.5 shrink-0 text-accent" />{contact.address}</li>
            <li className="flex gap-2.5"><PhoneIcon size={16} className="mt-0.5 shrink-0 text-accent" /><a href={`tel:+977${contact.phones[0]}`} className="hover:text-accent">{contact.phones.join(" / ")}</a></li>
            <li className="flex gap-2.5"><MailIcon size={16} className="mt-0.5 shrink-0 text-accent" /><a href={`mailto:${contact.email}`} className="break-all hover:text-accent">{contact.email}</a></li>
            <li className="flex gap-2.5"><GlobeIcon size={16} className="mt-0.5 shrink-0 text-accent" />{contact.website}</li>
          </ul>
        </div>

        <div>
          <h2 className={heading}>Newsletter</h2>
          <p className="mb-3 mt-4 text-[0.8rem] leading-relaxed text-white/70">Subscribe to get updates and special offers.</p>
          <FooterNewsletter />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Aarambha Courier and Transport Services Pvt. Ltd. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/terms" className="hover:text-accent">Terms &amp; Conditions</Link>
            <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
